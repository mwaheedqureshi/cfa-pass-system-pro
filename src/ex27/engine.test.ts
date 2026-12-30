import { describe, it, expect } from 'vitest';
import {
  blank,
  groups,
  lookup,
  restore,
  shuffle,
  simulation,
  weights,
  start,
  stats,
  submit,
  tick,
  topics,
  unique,
  validate,
  type Item,
} from './engine';
export const fixture = (n: number): Item => ({
  id: 'demo' + n,
  topic: topics[n % 10],
  document: 'Demo',
  year: 2027,
  provider: 'Test',
  number: n,
  page: 1,
  stem: 'Synthetic item ' + n,
  options: ['Red', 'Blue', 'Gold'],
  key: 1,
  status: 'Verified',
  explanation: 'Synthetic rationale',
});
describe('local exam bank', () => {
  it('respects session groups, unique IDs and integer weight bounds', () => {
    const list = validate({
      version: 1,
      questions: Array.from({ length: 1100 }, (_, i) => fixture(i + 1)),
    });
    const plan = simulation([...list, ...list]);
    for (let i = 0; i < 5; i++) {
      const exam = plan.generate();
      expect(new Set(exam.map((q) => q.id)).size).toBe(180);
      topics.forEach((topic, j) => {
        const n = exam.filter((q) => q.topic === topic).length;
        expect((n * 100) / 180).toBeGreaterThanOrEqual(weights[j][0]);
        expect((n * 100) / 180).toBeLessThanOrEqual(weights[j][1]);
        expect(
          exam
            .slice(j < 5 ? 90 : 0, j < 5 ? 180 : 90)
            .some((q) => q.topic === topic),
        ).toBe(false);
      });
    }
    expect(() =>
      simulation(list.filter((q) => q.topic !== topics[1])).generate(),
    ).toThrow(topics[1]);
  });
  it('requires source images and explicit corrections and groups repeated scans', () => {
    const url = 'data:image/webp;base64,AAAA';
    const q: Item = {
      ...fixture(5),
      mode: 'image',
      group: 'same',
      exhibits: [url, url],
      solutions: [url],
      publisherKey: null,
      explanation: undefined,
    };
    expect(
      unique(validate({ version: 1, questions: [q, { ...q, id: 'second' }] })),
    ).toHaveLength(1);
    for (const patch of [
      { exhibits: [] },
      { solutions: ['invalid'] },
      { publisherKey: 2 },
    ])
      expect(() =>
        validate({ version: 1, questions: [{ ...q, ...patch }] }),
      ).toThrow();
    expect(
      validate({
        version: 1,
        questions: [
          {
            ...q,
            mode: 'hybrid',
            publisherKey: 2,
            correction: 'Independent review',
          },
        ],
      }),
    ).toHaveLength(1);
  });
  const items = [fixture(1), fixture(2)];
  const bank = lookup(items);
  it('validates every supported topic', () =>
    expect(
      validate({ version: 1, questions: topics.map((_, i) => fixture(i + 1)) })
        .length,
    ).toBe(10));
  it.each([
    { key: -1 },
    { options: ['a', 'a', 'c'] },
    { stem: '' },
    { status: 'Pending' },
    { exhibit: 'https://example.com' },
    { topic: 'None' },
    { page: 0 },
    { discrepancy: true },
    { number: 0 },
    { minutes: -3 },
  ])('rejects malformed or unsafe rows %o', (patch) =>
    expect(() =>
      validate({ version: 1, questions: [{ ...items[0], ...patch } as Item] }),
    ).toThrow(),
  );
  it('rejects duplicate IDs', () =>
    expect(() =>
      validate({ version: 1, questions: [items[0], items[0]] }),
    ).toThrow());
  it('deduplicates reordered choices while retaining original membership', () => {
    const set = [
      ...items,
      { ...items[0], id: 'copy', options: ['Gold', 'Blue', 'Red'] },
    ];
    expect(unique(set)).toEqual(items);
    expect(shuffle(set)).toHaveLength(3);
  });
  it('counts down only while running and caps overtime', () => {
    const r = start(items, 'custom', false, true, 100);
    expect(tick(r, 1100).left).toBe(179000);
    expect(tick({ ...r, since: 0 }, 120000).left).toBe(180000);
    expect(tick(r, 300000).entries[0].ms).toBe(180000);
  });
  it('scores omissions separately and groups weak topics first', () => {
    const r = start(items, 'custom', false, false, 100);
    r.entries[0].pick = 1;
    const result = submit(r, bank, 1100);
    expect(stats(result.entries)).toEqual({
      correct: 1,
      total: 2,
      missing: 1,
      wrong: 0,
      ms: 1000,
      score: 50,
    });
    expect(groups(result.entries, (e) => bank.get(e.id)!.topic)[0].label).toBe(
      topics[2],
    );
  });
  it('holds a simulation between sessions without revealing results', () => {
    const list = Array.from({ length: 180 }, (_, i) => fixture(i + 1));
    const r = start(list, 'simulation', false, true, 1, true);
    const next = submit(r, lookup(list), 8100001);
    expect(next).toMatchObject({ index: 90, since: 0, left: 8100000 });
    expect(next.end).toBeUndefined();
    expect(next.entries[90].checked).toBeUndefined();
    expect(submit(next, lookup(list), 8200001).end).toBe(8200001);
  });
  it('uses supplied session durations', () =>
    expect(
      start(
        items.map((q, i) => ({ ...q, session: String(i), minutes: 4 })),
        'book',
        false,
        true,
        1,
      ).left,
    ).toBe(480000));
  it('preserves bookmarks and active attempts across unchanged imports', () => {
    const p = {
      ...blank(),
      marks: ['demo1'],
      active: start(items, 'Study', true, false, 100),
    };
    expect(restore(JSON.parse(JSON.stringify(p)), lookup(items))).toEqual(p);
    expect(() => restore(p, new Map())).toThrow();
  });
});
