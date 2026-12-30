import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import Centre from './Centre';
import { blank, topics } from './engine';
import { save } from './db';
vi.mock('./db', () => ({
  load: async () => ({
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
  }),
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
