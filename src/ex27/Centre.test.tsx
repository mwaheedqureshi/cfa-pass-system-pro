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
  click('Submit answer');
  expect(screen.getByText('Color rationale')).toBeVisible();
});
it('blocks oversize exams and hides answers until submission, then retries misses', async () => {
  vi.spyOn(window, 'confirm').mockReturnValue(true);
  render(<Centre />);
  await screen.findByText('Exam Questions 2027');
  expect(screen.getByText('Start custom exam')).toBeDisabled();
  fireEvent.change(screen.getByRole('spinbutton'), { target: { value: 2 } });
  click('Start custom exam');
  click('A. Red');
  expect(screen.queryByText('Color rationale')).toBeNull();
  click('Pause');
  click('Resume examination');
  click('Submit attempt');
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
  await screen.findByText(/Original starter practice/);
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
  fireEvent.click(screen.getAllByText('Start Practice')[1]);
  click('A. Red');
  click('Submit answer');
  click('Submit attempt');
  click('Back to centre');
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
