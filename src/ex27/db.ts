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
export async function read<T>(store: string, key?: string): Promise<T> {
  const db = await open();
  return new Promise((resolve, reject) => {
    const table = db.transaction(store).objectStore(store);
    const req = key ? table.get(key) : table.getAll();
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
export async function save(
  progress: RecordBook,
  items?: Item[],
  remove = false,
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
      tx.objectStore('items').clear();
      tx.objectStore('images').clear();
    }
    for (const [order, { exhibit, solution, exhibits, solutions, ...q }] of (
      items || []
    ).entries()) {
      tx.objectStore('items').put({ ...q, order }, q.id);
      tx.objectStore('images').put(
        { exhibit, solution, exhibits, solutions },
        q.id,
      );
    }
    tx.objectStore('progress').put(progress, 'local');
  });
}
export async function load() {
  const [items, p] = await Promise.all([
    read<(Item & { order: number })[]>('items'),
    read<RecordBook>('progress', 'local'),
  ]);
  return { items: items.sort((a, b) => a.order - b.order), p: p || blank() };
}
