import { validate, type Item } from './engine';
import type { Sync } from './db';
export const local = import.meta.env.DEV && !import.meta.env.TEST;
export const source = local
  ? '/__exam_local'
  : import.meta.env.VITE_EXAM_PROVIDER || '';
export function endpoint(url: string, dev = false) {
  if (import.meta.env.DEV && dev && url === '/__exam_local') return url;
  const target = new URL(url);
  if (
    target.protocol !== 'https:' ||
    target.username ||
    target.password ||
    target.search ||
    target.hash
  )
    throw Error('Use an HTTPS provider without embedded credentials.');
  return target.href;
}
export function mergeable(rows: Item[], ids: string[], sameSource: boolean) {
  const existing = new Set(ids);
  return rows.filter((q) => sameSource || !existing.has(q.id));
}
export async function synchronize(
  url: string,
  dev: boolean,
  current: Sync | undefined,
  ids: string[],
  commit: (rows: Item[], sync: Sync) => Promise<void>,
  stage: (s: string) => void,
) {
  const target = endpoint(url, dev);
  const request = async (method: string) => {
    const response = await fetch(target, {
      method,
      headers: { 'X-Exam-Client': '1' },
      credentials: dev ? 'omit' : 'include',
      redirect: 'error',
      cache: 'no-store',
      signal: AbortSignal.timeout(30000),
    });
    if ([401, 403].includes(response.status))
      throw Error(
        'Authentication required. Sign in through your private provider and synchronize again.',
      );
    if (!response.ok)
      throw Error(
        dev ? 'No local question bank detected.' : 'Data source unavailable.',
      );
    const revision = Number(response.headers.get('X-Bank-Revision'));
    if (!Number.isSafeInteger(revision) || revision <= 0)
      throw Error('Invalid bank revision.');
    return { response, revision };
  };
  const { revision } = await request('HEAD');
  if (current?.source === target && current.revision >= revision)
    return 'Ready · Cached bank is current or newer.';
  stage('Synchronizing');
  const result = await request('GET');
  if (result.revision !== revision)
    throw Error('Bank changed during download. Retry synchronization.');
  const rows = validate(await result.response.json());
  const incoming = new Set(rows.map((q) => q.id));
  const accepted = mergeable(
    rows,
    ids,
    current?.source === target && ids.every((id) => incoming.has(id)),
  );
  const headers = result.response.headers;
  const count = Number(headers.get('X-Bank-Quarantined') ?? NaN);
  const quarantined =
    Number(headers.get('X-Bank-Verified')) === rows.length &&
    Number.isSafeInteger(count) &&
    count >= 0
      ? count
      : undefined;
  await commit(accepted, {
    source: target,
    revision,
    time: Date.now(),
    quarantined,
  });
  return 'Ready · Synchronized ' + accepted.length + ' questions.';
}
