import { topics, validate, blank, type Item, type RecordBook } from './engine';
let connection: Promise<IDBDatabase> | undefined;
function open() {
  return (connection ??= new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open('exam-questions-2027', 1);
    request.onupgradeneeded = () => {
      for (const name of ['items', 'images', 'progress'])
        request.result.createObjectStore(name);
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  }));
}
export async function read<T>(store: string, key?: IDBValidKey): Promise<T> {
  const db = await open();
  return new Promise((resolve, reject) => {
    const table = db.transaction(store).objectStore(store);
    const req = key ? table.get(key) : table.getAll();
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
export type Sync = {
  source: string;
  revision: number;
  time: number;
  quarantined?: number;
};
export async function save(
  progress: RecordBook | undefined,
  items?: Item[],
  remove = false,
  sync?: Sync,
) {
  const db = await open();
  return new Promise<void>((resolve, reject) => {
    const tx = db.transaction(
      items || remove ? ['items', 'images', 'progress'] : ['progress'],
      'readwrite',
    );
    tx.oncomplete = () => resolve();
    tx.onabort = () => reject(tx.error);
    if (remove) {
      tx.objectStore('progress').clear();
      tx.objectStore('items').clear();
      tx.objectStore('images').clear();
    }
    function merge(current?: Sync) {
      if (
        sync &&
        current?.source === sync.source &&
        current.revision >= sync.revision
      )
        return;
      if (sync) tx.objectStore('progress').put(sync, 'sync');
      for (const [order, { exhibit, solution, exhibits, solutions, ...q }] of (
        items || []
      ).entries()) {
        tx.objectStore('items').put({ ...q, order }, q.id);
        tx.objectStore('images').put({ exhibit, exhibits }, q.id);
        tx.objectStore('images').put({ solution, solutions }, ['answer', q.id]);
      }
      if (progress) tx.objectStore('progress').put(progress, 'local');
    }
    if (sync) {
      const req = tx.objectStore('progress').get('sync');
      req.onsuccess = () => merge(req.result);
    } else merge();
  });
}
export type Catalog = { revision: string; rows: Item[]; warning?: string };
let inFlight: Promise<Catalog> | undefined;
async function catalog(): Promise<Catalog> {
  const prior = await read<Catalog | undefined>('progress', 'public-v1');
  const get = async (file: string) => {
    const response = await fetch(
      import.meta.env.BASE_URL + 'exam-data/' + file,
      {
        cache: file === 'index.json' ? 'no-cache' : 'default',
        credentials: 'omit',
        signal: AbortSignal.timeout(15000),
      },
    );
    if (!response.ok) throw Error('Missing public data');
    return response.json();
  };
  try {
    const { revision, parts } = (await get('index.json')) as {
      revision: string;
      parts: { file: string; count: number }[];
    };
    if (!/^[a-f0-9]{16}$/.test(revision) || parts.length !== topics.length)
      throw Error('Invalid public catalog');
    if (prior?.revision === revision) return prior;
    const rows = validate({
      version: 1,
      questions: (
        await Promise.all(
          parts.map(async ({ file, count }, i) => {
            if (!/^[a-z0-9-]+\.json$/.test(file))
              throw Error('Invalid filename');
            const part = (await get(file)) as Item[];
            if (part.length !== count || !count)
              throw Error('Incomplete topic');
            return part.map((q) => {
              if (!q.id.startsWith('public-'))
                throw Error('Unexpected public ID');
              return {
                ...q,
                topic: topics[i],
                page: 1,
                year: 2027,
                provenance: 'Application-authored',
                status: 'Verified' as const,
              };
            });
          }),
        )
      ).flat(),
    });
    const result = { revision, rows };
    const db = await open();
    try {
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction('progress', 'readwrite');
        tx.oncomplete = () => resolve();
        tx.onabort = () => reject(tx.error);
        tx.objectStore('progress').put(result, 'public-v1');
      });
    } catch {
      return {
        ...result,
        warning: 'Public practice loaded without a persistent cache.',
      };
    }
    return result;
  } catch {
    if (prior)
      return {
        ...prior,
        warning: 'Offline · Using the last saved public edition.',
      };
    return {
      rows: [],
      revision: 'unavailable',
      warning: 'Public downloads failed. Retry in Settings.',
    };
  }
}
export async function load(): Promise<{
  items: (Item & { order: number })[];
  p: RecordBook;
  sync: Sync | undefined;
  catalog?: Catalog;
}> {
  const [items, p, sync, edition] = await Promise.all([
    read<(Item & { order: number })[]>('items'),
    read<RecordBook>('progress', 'local'),
    read<Sync | undefined>('progress', 'sync'),
    (inFlight ??= catalog().finally(() => {
      inFlight = undefined;
    })),
  ]);
  if (p) {
    for (const run of [
      ...p.runs,
      ...(p.saved ?? []),
      ...(p.active ? [p.active] : []),
    ]) {
      run.id ??= crypto.randomUUID();
      run.status ??= run.end ? 'completed' : run.since ? 'active' : 'paused';
      run.revision ??= 'Legacy v1';
    }
  }
  return {
    sync,
    catalog: edition,
    items: items.sort((a, b) => a.order - b.order),
    p: p || blank(),
  };
}
