import { useEffect, useState } from 'react';
import { load } from './db';
import { local, source } from './provider';
import { starter } from './starter';

export function premium(q: { provider: string; id: string }) {
  return (
    q.provider === 'Premium Practice Pack' && !q.id.startsWith('open-drill-')
  );
}
export function eligible(items: typeof starter) {
  const real = items.filter((q) => !q.id.startsWith('open-drill-'));
  return real.length ? real : starter;
}
export function useLibrary() {
  const [state, set] = useState<Awaited<ReturnType<typeof load>>>();
  const [phase, stage] = useState('Initializing');
  const [retry, refresh] = useState(0);
  const [usage, measure] = useState<number>();
  useEffect(() => {
    let current = true;
    let worker: Worker | undefined;
    async function init() {
      stage('Checking local storage');
      let cached: Awaited<ReturnType<typeof load>> | undefined;
      try {
        cached = await load();
        if (!current) return;
        let message = cached.items.length
          ? 'Ready · Browser cache'
          : 'Private examination bank is not connected.';
        if (source) {
          stage('Checking configured data source');
          const snapshot = cached;
          message = await new Promise<string>((resolve, reject) => {
            worker = new Worker(new URL('./sync.worker.ts', import.meta.url), {
              type: 'module',
            });
            worker.onmessage = ({ data }) => {
              if (data.stage) stage(data.stage);
              else if (data.error) reject(Error(data.error));
              else resolve(data.result);
            };
            worker.onerror = () => reject(Error('Synchronization failed.'));
            worker.postMessage({
              url: source,
              dev: local,
              current: snapshot.sync,
              ids: snapshot.items.map((q) => q.id),
            });
          });
          cached = await load();
        }
        if (current) stage(message);
      } catch (e) {
        if (current)
          stage(
            (cached?.items.length ? 'Offline with cached data · ' : '') +
              String(e),
          );
      } finally {
        worker?.terminate();
        if (current && cached) set(cached);
      }
    }
    void init();
    return () => {
      current = false;
      worker?.terminate();
    };
  }, [retry]);
  const items = state?.items;
  useEffect(() => {
    if (items)
      void navigator.storage
        ?.estimate?.()
        .then((v) => measure(v.usage))
        .catch(() => measure(undefined));
  }, [items]);
  return {
    state,
    set,
    phase,
    usage,
    synchronize: () => {
      set(undefined);
      refresh((n) => n + 1);
    },
  };
}
