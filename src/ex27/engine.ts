export const topics = [
  'Ethical and Professional Standards',
  'Quantitative Methods',
  'Economics',
  'Financial Statement Analysis',
  'Corporate Issuers',
  'Equity Investments',
  'Fixed Income',
  'Derivatives',
  'Alternative Investments',
  'Portfolio Management',
];
export type Item = {
  id: string;
  document: string;
  provider: string;
  year: number;
  exam?: string;
  session?: string;
  minutes?: number;
  topic: string;
  module?: string;
  los?: string;
  difficulty?: string;
  number: number;
  page: number;
  answerPage?: number;
  answerDocument?: string;
  stem: string;
  options: string[];
  key: number;
  explanation?: string;
  provenance?: string;
  exhibit?: string;
  solution?: string;
  mode?: 'text' | 'image' | 'hybrid';
  exhibits?: string[];
  solutions?: string[];
  publisherKey?: number | null;
  correction?: string;
  pages?: number[];
  answerPages?: number[];
  status: 'Verified';
  confidence?: number;
  group?: string;
  discrepancy?: boolean;
};
export type Entry = {
  id: string;
  pick?: number;
  rating?: string;
  ms: number;
  checked?: boolean;
  correct?: boolean;
  flag?: boolean;
};
export type Run = {
  id?: string;
  started?: number;
  updated?: number;
  topics?: string[];
  revision?: string;
  status?:
    | 'active'
    | 'paused'
    | 'resumed'
    | 'completed'
    | 'expired'
    | 'abandoned';
  name: string;
  study: boolean;
  entries: Entry[];
  index: number;
  left?: number;
  since: number;
  end?: number;
  split?: boolean;
};
export type RecordBook = {
  version: 1;
  marks: string[];
  flags: string[];
  runs: Run[];
  active?: Run;
  saved?: Run[];
  abandoned?: Run[];
};
export const blank = (): RecordBook => ({
  version: 1,
  marks: [],
  flags: [],
  runs: [],
});
const filled = (v: unknown) => typeof v === 'string' && v.trim().length > 0;
const positive = (v: number) => Number.isInteger(v) && v > 0;
export function validate(data: { version: number; questions: Item[] }) {
  if (
    data?.version !== 1 ||
    !Array.isArray(data.questions) ||
    !data.questions.length
  )
    throw Error('Expected a non-empty v1 question bank');
  const seen = new Set<string>();
  for (const q of data.questions) {
    if (
      !q ||
      ![q.id, q.document, q.provider, q.stem].every(filled) ||
      seen.has(q.id) ||
      !topics.includes(q.topic) ||
      q.status !== 'Verified' ||
      q.discrepancy ||
      ![q.number, q.page, q.year].every(positive) ||
      !Array.isArray(q.options) ||
      q.options.length !== 3 ||
      !q.options.every(filled) ||
      new Set(q.options.map((x) => x.trim())).size !== 3 ||
      ![0, 1, 2].includes(q.key) ||
      [
        q.answerDocument,
        q.module,
        q.session,
        q.exam,
        q.los,
        q.difficulty,
        q.group,
        q.explanation,
        q.provenance,
      ].some((x) => x !== undefined && !filled(x)) ||
      (q.mode !== undefined && !['text', 'image', 'hybrid'].includes(q.mode)) ||
      [q.exhibits, q.solutions].some(
        (a) => a !== undefined && (!Array.isArray(a) || !a.every(filled)),
      ) ||
      [q.pages, q.answerPages].some(
        (a) => a !== undefined && (!Array.isArray(a) || !a.every(positive)),
      ) ||
      (q.mode === 'image' &&
        ((!q.exhibit && !q.exhibits?.length) || !filled(q.group))) ||
      (q.correction !== undefined && !filled(q.correction)) ||
      (q.publisherKey != null &&
        (![0, 1, 2].includes(q.publisherKey) ||
          (q.key !== q.publisherKey && !q.correction))) ||
      [
        q.exhibit,
        q.solution,
        ...(q.exhibits || []),
        ...(q.solutions || []),
      ].some(
        (x) =>
          x !== undefined &&
          (!filled(x) ||
            !/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(x)),
      ) ||
      (q.answerPage !== undefined && !positive(q.answerPage)) ||
      (q.confidence !== undefined &&
        (!Number.isFinite(q.confidence) ||
          q.confidence < 0 ||
          q.confidence > 1)) ||
      (q.minutes !== undefined && !positive(q.minutes))
    )
      throw Error('Invalid, duplicate or unverified question ' + q?.id);
    seen.add(q.id);
  }
  return data.questions;
}
export function lookup(bank: Item[]) {
  return new Map(bank.map((q) => [q.id, q]));
}
export function unique(items: Item[]) {
  const seen = new Set<string>();
  return items.filter((q) => {
    const hash =
      q.mode === 'image'
        ? q.group!
        : JSON.stringify([q.stem, ...[...q.options].sort()])
            .toLowerCase()
            .replace(/\s/g, '');
    if (seen.has(hash) || (q.group && seen.has(q.group))) return false;
    seen.add(hash);
    if (q.group) seen.add(q.group);
    return true;
  });
}
export function shuffle(items: Item[]) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
// CFA Institute Level I, 2027 weights in topics order, split after Corporate Finance.
export const weights = [
  [10, 15],
  [11, 14],
  [6, 9],
  [11, 14],
  [6, 9],
  [11, 14],
  [11, 14],
  [6, 9],
  [6, 9],
  [8, 12],
];
export function simulation(pool: Item[]) {
  const distinct = unique(pool);
  const buckets = topics.map((topic) =>
    distinct.filter((q) => q.topic === topic),
  );
  const counts = weights.map(([low]) => Math.ceil((low * 180) / 100));
  const limits = weights.map(([, high], i) =>
    Math.min(buckets[i].length, Math.floor((high * 180) / 100)),
  );
  const deficits = topics.flatMap((name, i) =>
    counts[i] > limits[i]
      ? [name + ' needs ' + counts[i] + ' (available ' + limits[i] + ')']
      : [],
  );
  const sessions = [
    [0, 1, 2, 3, 4],
    [5, 6, 7, 8, 9],
  ];
  for (const [index, session] of sessions.entries()) {
    const capacity = session.reduce((sum, i) => sum + limits[i], 0);
    if (capacity < 90)
      deficits.push(
        'Session ' +
          (index + 1) +
          ' can supply only ' +
          capacity +
          ' of 90 within topic limits',
      );
  }
  return {
    deficits,
    generate() {
      if (deficits.length) throw Error(deficits.join('. '));
      const allocation = counts.slice();
      return sessions.flatMap((session) => {
        let left = 90 - session.reduce((sum, i) => sum + allocation[i], 0);
        while (left-- > 0) {
          const eligible = session.filter((i) => allocation[i] < limits[i]);
          allocation[eligible[Math.floor(Math.random() * eligible.length)]]++;
        }
        return shuffle(
          session.flatMap((i) => shuffle(buckets[i]).slice(0, allocation[i])),
        );
      });
    },
  };
}
export function start(
  items: Item[],
  name: string,
  study: boolean,
  timed: boolean,
  now: number,
  split = false,
): Run {
  const minutes = new Map<string, number>();
  for (const q of items) minutes.set(q.session || '', q.minutes || 0);
  const duration = split
    ? 135
    : [...minutes.values()].reduce((a, b) => a + b, 0) || items.length * 1.5;
  return {
    name,
    id: crypto.randomUUID(),
    started: now,
    updated: now,
    status: 'active',
    topics: [...new Set(items.map((q) => q.topic))],
    study,
    index: 0,
    since: now,
    entries: items.map((q) => ({ id: q.id, ms: 0 })),
    left: timed ? duration * 60000 : undefined,
    split,
  };
}
export function tick(r: Run, now: number): Run {
  const delta = r.since
    ? Math.max(0, Math.min(now - r.since, r.left ?? Infinity))
    : 0;
  const entries = r.entries.slice();
  entries[r.index] = { ...entries[r.index], ms: entries[r.index].ms + delta };
  return {
    ...r,
    entries,
    since: r.since ? now : 0,
    updated: now,
    left: r.left === undefined ? undefined : r.left - delta,
  };
}
export function submit(run: Run, bank: Map<string, Item>, now: number): Run {
  const r = tick(run, now);
  const next = r.split && r.index < 90;
  const entries = r.entries.map((e, i) =>
    next && i >= 90
      ? e
      : {
          ...e,
          checked: true,
          correct: e.pick !== undefined && e.pick === bank.get(e.id)?.key,
        },
  );
  return next
    ? {
        ...r,
        entries,
        index: 90,
        status: 'paused',
        since: 0,
        left: r.left === undefined ? undefined : 8100000,
      }
    : {
        ...r,
        entries,
        end: now,
        since: 0,
        status: r.left === 0 ? 'expired' : 'completed',
      };
}
export function stats(entries: Entry[]) {
  const total = entries.length,
    correct = entries.filter((e) => e.correct).length,
    missing = entries.filter((e) => e.pick === undefined).length;
  return {
    total,
    correct,
    missing,
    wrong: total - correct - missing,
    score: total ? (100 * correct) / total : 0,
    ms: entries.reduce((a, e) => a + e.ms, 0),
  };
}
export function groups(entries: Entry[], key: (e: Entry) => string) {
  const map = new Map<string, Entry[]>();
  for (const e of entries) {
    const k = key(e);
    if (!map.has(k)) map.set(k, []);
    map.get(k)!.push(e);
  }
  return Array.from(map, ([label, rows]) => ({ label, ...stats(rows) })).sort(
    (a, b) => a.score - b.score,
  );
}
export function restore(p: RecordBook, bank: Map<string, Item>) {
  const ids = (a: string[]) =>
    Array.isArray(a) && a.every((id) => bank.has(id));
  if (
    p?.version !== 1 ||
    !ids(p.marks) ||
    !ids(p.flags) ||
    !Array.isArray(p.runs) ||
    !Array.isArray(p.saved ?? []) ||
    !Array.isArray(p.abandoned ?? []) ||
    [
      ...p.runs,
      ...(p.saved ?? []),
      ...(p.abandoned ?? []),
      ...(p.active ? [p.active] : []),
    ].some(
      (r) =>
        !filled(r.name) ||
        !Array.isArray(r.entries) ||
        !Number.isInteger(r.index) ||
        !r.entries[r.index] ||
        typeof r.study !== 'boolean' ||
        (r.split && r.entries.length !== 180) ||
        (r.left !== undefined && (!Number.isFinite(r.left) || r.left < 0)) ||
        (r.end !== undefined && !positive(r.end)) ||
        !Number.isFinite(r.since) ||
        r.entries.some(
          (e) =>
            !bank.has(e.id) ||
            !Number.isFinite(e.ms) ||
            (e.pick !== undefined && ![0, 1, 2].includes(e.pick)) ||
            (e.rating !== undefined && !filled(e.rating)),
        ),
    )
  )
    throw Error(
      'Invalid progress or missing bank. Import matching questions first.',
    );
  return p;
}
