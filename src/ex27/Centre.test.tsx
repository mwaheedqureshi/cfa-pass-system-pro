import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import Centre from './Centre';
import { blank, topics } from './engine';
import { load, save } from './db';
vi.mock('./db', () => ({
  load: vi.fn(async () => ({
    p: blank(),
    items: [1, 2].map((n) => ({
      id: 'test' + n,
      topic: topics[n],
      document: 'Original demo',
      year: 2027,
      provider: 'Example',
      number: n,
      page: 1,
      stem: n === 1 ? 'Select a color' : 'Choose a color',
      options: ['Red', 'Blue', 'Gold'],
      key: 1,
      status: 'Verified',
      explanation: 'Color rationale',
    })),
  })),
  read: async () => ({}),
  save: vi.fn(async () => {}),
}));
afterEach(() => {
  cleanup();
  window.history.replaceState(null, '', location.pathname);
  vi.restoreAllMocks();
});
const click = (name: string) =>
  fireEvent.click(screen.getByRole('button', { name }));
it('filters, searches, checks study answers and saves bookmarks', async () => {
  render(<Centre />);
  await screen.findByText('Exam Questions 2027');
  fireEvent.click(screen.getByLabelText('Economics'));
  expect(screen.getByText('1 matches · 1 distinct questions')).toBeVisible();
  fireEvent.change(screen.getByLabelText('Search questions'), {
    target: { value: 'Select' },
  });
  expect(screen.getByText('0 matches · 0 distinct questions')).toBeVisible();
  fireEvent.change(screen.getByLabelText('Search questions'), {
    target: { value: 'Choose' },
  });
  click('Study matches');
  click('Bookmark');
  expect(save).toHaveBeenCalledWith(
    expect.objectContaining({ marks: ['test2'] }),
  );
  click('A. Red');
  click('Check Answer');
  expect(screen.getByText('Color rationale')).toBeVisible();
});
it('blocks oversize exams and hides answers until submission, then retries misses', async () => {
  vi.spyOn(window, 'confirm').mockReturnValue(true);
  render(<Centre />);
  await screen.findByText('Exam Questions 2027');
  expect(screen.getByText('Start custom exam')).toBeDisabled();
  fireEvent.change(screen.getByRole('spinbutton', { name: 'Questions' }), {
    target: { value: 2 },
  });
  click('Start custom exam');
  click('A. Red');
  expect(screen.queryByText('Color rationale')).toBeNull();
  click('Pause and Exit');
  click('Resume Session');
  click('Submit Exam');
  expect(screen.getByText('Color rationale')).toBeVisible();
  click('Practice incorrect & unanswered');
  expect(screen.queryByText('Color rationale')).toBeNull();
});
import { starter } from './starter';
import { endpoint, mergeable, synchronize } from './provider';
it('offers original drills and secondary setup when storage is empty', async () => {
  vi.mocked(load).mockResolvedValueOnce({
    items: [],
    p: blank(),
    sync: undefined,
  });
  render(<Centre />);
  expect(screen.getByRole('status')).toBeVisible();
  await screen.findByText(/Starter only/);
  expect(screen.getAllByRole('progressbar')).toHaveLength(10);
  expect(screen.queryByLabelText('Import question bank')).toBeNull();
  click('Settings');
  expect(screen.getByLabelText('Import question bank')).toBeVisible();
  expect(screen.getAllByText('20', { selector: 'strong' })).toHaveLength(3);
});
it('starts topic practice directly and reviews a missed answer', async () => {
  vi.spyOn(window, 'confirm').mockReturnValue(true);
  render(<Centre />);
  await screen.findByText('Exam Questions 2027');
  fireEvent.click(screen.getAllByText(/^Practice All \(/)[1]);
  click('A. Red');
  click('Check Answer');
  click('Finish Study Session');
  click('← Back to Exam Questions 2027');
  click('Start review');
  expect(screen.getByText('Select a color')).toBeVisible();
});
it('limits discovery to fixed development path or HTTPS', () => {
  expect(endpoint('/__exam_local', true)).toBe('/__exam_local');
  for (const url of [
    'http://example.org',
    'https://user@example.org',
    'https://example.org/?key=test',
    '/other',
    '/__exam_local',
  ])
    expect(() => endpoint(url)).toThrow();
  expect(mergeable(starter, [starter[0].id], false)).toHaveLength(19);
});
it('checks revision before fetching, validates and commits newer data', async () => {
  const url = 'https://example.org/bank';
  const commit = vi.fn(),
    stage = vi.fn();
  const fetcher = vi.fn(
    async () =>
      new Response(JSON.stringify({ version: 1, questions: starter }), {
        headers: { 'X-Bank-Revision': '3' },
      }),
  );
  vi.stubGlobal('fetch', fetcher);
  try {
    for (const revision of [3, 4, 2])
      await synchronize(
        url,
        false,
        { source: url, time: 1, revision },
        [],
        commit,
        stage,
      );
    expect(fetcher).toHaveBeenCalledTimes(4);
    expect(fetcher).toHaveBeenCalledWith(
      url,
      expect.objectContaining({ credentials: 'include', redirect: 'error' }),
    );
    expect(commit).toHaveBeenCalledTimes(1);
    expect(stage).toHaveBeenCalledWith('Synchronizing');
    for (const status of [401, 503]) {
      fetcher.mockResolvedValueOnce(new Response(null, { status }));
      await expect(
        synchronize(url, false, undefined, [], commit, stage),
      ).rejects.toThrow(status === 401 ? /Authentication/ : /unavailable/);
    }
    expect(commit).toHaveBeenCalledTimes(1);
  } finally {
    vi.unstubAllGlobals();
  }
});
import { eligible, premium } from './library';
function sample(n: number) {
  return Array.from({ length: n }, (_, i) => ({
    ...starter[4],
    id: 'synthetic-' + i,
    provider: 'Premium Practice Pack',
    stem: 'Original synthetic case ' + i,
    number: i + 1,
  }));
}
it('isolates starter history and launches every eligible Economics item', async () => {
  const items = [...starter, ...sample(80)];
  expect(eligible(items).filter(premium)).toHaveLength(80);
  vi.mocked(load).mockResolvedValueOnce({
    items: items.map((q, order) => ({ ...q, order })),
    p: blank(),
    sync: undefined,
  });
  render(<Centre />);
  await screen.findByText('Practice All (80)');
  click('Practice All (80)');
  click('Last question');
  expect(screen.getByText('Original synthetic case 79')).toBeVisible();
  expect(screen.getByText(/Question 80 of 80/)).toBeVisible();
});
it('keeps selection, identity and order over jumps and pause on a large bank', async () => {
  const items = sample(1008);
  vi.mocked(load).mockResolvedValueOnce({
    items: items.map((q, order) => ({ ...q, order })),
    p: blank(),
    sync: undefined,
  });
  render(<Centre />);
  await screen.findByText('Practice All (1008)');
  fireEvent.click(screen.getAllByText('Practice 50')[2]);
  const current = () => vi.mocked(save).mock.calls.at(-1)![0]!.active!;
  const initial = current();
  expect(initial.entries).toHaveLength(50);
  click('Next question');
  click('Previous question');
  click('Last question');
  click('First question');
  fireEvent.keyDown(screen.getByLabelText(/Jump to question/), {
    key: 'Enter',
    target: { value: '17' },
  });
  fireEvent.click(screen.getByRole('button', { name: /^A\./ }));
  click('Flag for review');
  click('Pause and Exit');
  expect(current().status).toBe('paused');
  click('Resume Session');
  expect(current().id).toBe(initial.id);
  expect(current().entries.map((e) => e.id)).toEqual(
    initial.entries.map((e) => e.id),
  );
  expect(current().index).toBe(16);
  expect(current().entries[16]).toMatchObject({ pick: 0, flag: true });
  click('← Back to Exam Questions 2027');
  expect(screen.getByText('Resume Session')).toBeVisible();
}, 20000);
it('saves an exam separately while finishing study and restarting', async () => {
  vi.spyOn(window, 'confirm').mockReturnValue(true);
  render(<Centre />);
  await screen.findByText('Exam Questions 2027');
  fireEvent.change(screen.getByRole('spinbutton', { name: 'Questions' }), {
    target: { value: 2 },
  });
  click('Start custom exam');
  click('A. Red');
  click('Pause and Exit');
  const exam = vi.mocked(save).mock.calls.at(-1)![0]!.active!;
  click('Study matches');
  click('Save existing session and start a new one');
  click('Restart Session');
  click('Finish Study Session');
  click('← Back to Exam Questions 2027');
  click('Resume Session');
  const record = vi.mocked(save).mock.calls.at(-1)![0]!;
  expect(record.active?.id).toBe(exam.id);
  expect(record.active?.entries).toEqual(exam.entries);
  expect(record.active?.left).toBe(exam.left);
  expect(record.runs).toHaveLength(1);
  expect(record.runs[0].study).toBe(true);
  expect(record.abandoned?.[0].status).toBe('abandoned');
});
it('loads the full public Economics collection on first visit', async () => {
  vi.mocked(load).mockResolvedValueOnce({
    items: [],
    catalog: {
      revision: 'test',
      rows: sample(80).map((q, i) => ({
        ...q,
        id: 'public-exam-test-' + i,
        provider: 'CFA Pass System · Exam',
      })),
    },
    p: blank(),
    sync: undefined,
  });
  render(<Centre />);
  await screen.findByText('Practice All (82)');
  click('Practice All (82)');
  click('Last question');
  expect(screen.getByText(/Question 82 of 82/)).toBeVisible();
});
