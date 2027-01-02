import { blank, type Item, type RecordBook } from './engine';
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
export async function load() {
  const [items, p, sync] = await Promise.all([
    read<(Item & { order: number })[]>('items'),
    read<RecordBook>('progress', 'local'),
    read<Sync | undefined>('progress', 'sync'),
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
    items: items.sort((a, b) => a.order - b.order),
    p: p || blank(),
  };
}
