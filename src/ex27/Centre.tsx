import { useEffect, useState } from 'react';
import {
  blank,
  groups,
  lookup,
  restore,
  shuffle,
  simulation,
  start,
  stats,
  submit,
  tick,
  topics,
  unique,
  validate,
  type Entry,
  type Item,
  type Run,
  type RecordBook,
} from './engine';
import { load, read, save } from './db';
import './centre.css';
import {
  Settings,
  BookOpen,
  Timer,
  SlidersHorizontal,
  RotateCcw,
  Scale,
  Calculator,
  Globe,
  ClipboardList,
  Building2,
  ChartLine,
  Landmark,
  GitBranch,
  Layers,
  Briefcase,
} from 'lucide-react';
import { useLibrary, eligible, premium } from './library';
import { local, source, mergeable } from './provider';
import { starter } from './starter';

const timestamp = () => Date.now();
const clock = (ms: number) =>
  [
    Math.floor(ms / 3600000),
    Math.floor(ms / 60000) % 60,
    Math.floor(ms / 1000) % 60,
  ]
    .map((n) => String(n).padStart(2, '0'))
    .join(':');
const toggle = (a: string[], s: string) =>
  a.includes(s) ? a.filter((x) => x !== s) : [...a, s];
const title = (q: Item) => [q.provider, q.document, q.exam].join(' · ');
const date = (r: Run) => new Date(r.end!).toLocaleString();
const pct = (v: number) => v.toFixed(1) + '%';
function Analysis({ rows, bank }: { rows: Entry[]; bank: Map<string, Item> }) {
  const byTopic = groups(rows, (e) => bank.get(e.id)!.topic);
  const s = stats(rows);
  if (!rows.length) return null;
  return (
    <section className="card space-y-3">
      <h2>
        {s.correct}/{s.total} · {pct(s.score)}
      </h2>
      <p>
        {s.correct} correct · {s.wrong} incorrect · {s.missing} unanswered ·{' '}
        {clock(s.ms)} total · {clock(s.ms / s.total)} per question
      </p>
      <p>
        Weakest · {byTopic[0].label} Strongest · {byTopic.at(-1)?.label}
      </p>
      {Object.entries({
        Topic: byTopic,
        Provider: groups(rows, (e) => bank.get(e.id)!.provider),
        Confidence: groups(rows, (e) => e.rating || 'Unrated'),
      }).map(([name, list]) => (
        <div key={name}>
          <h3>{name}</h3>
          {list.map((g) => (
            <div
              key={g.label}
              className="flex flex-wrap justify-between gap-2 py-1"
            >
              <span>{g.label}</span>
              <span>
                {g.correct}/{g.total} · {pct(g.score)} · {clock(g.ms)}
              </span>
              <progress className="w-full" value={g.correct} max={g.total} />
            </div>
          ))}
        </div>
      ))}
    </section>
  );
}
function Scan({ id, reveal }: { id: string; reveal: boolean }) {
  const [images, set] = useState<Partial<Item>>({});
  useEffect(() => {
    let current = true;
    Promise.all([
      read<Item>('images', id),
      reveal ? read<Item>('images', ['answer', id]) : undefined,
    ]).then(([x, a]) => {
      if (current) set({ ...x, ...a });
    });
    return () => {
      current = false;
    };
  }, [id, reveal]);
  return (
    <>
      {[images.exhibit, ...(images.exhibits || [])].map(
        (src, i) =>
          src && (
            <Zoom
              key={'q' + i}
              src={src}
              alt="Original question and exhibits"
            />
          ),
      )}
      {reveal &&
        [images.solution, ...(images.solutions || [])].map(
          (src, i) =>
            src && (
              <Zoom
                key={'a' + i}
                src={src}
                alt="Original answer and explanation"
              />
            ),
        )}
    </>
  );
}
function Zoom({ src, alt }: { src: string; alt: string }) {
  const [large, resize] = useState(false);
  return (
    <div className="overflow-auto rounded-lg bg-white">
      <button
        type="button"
        aria-label={large ? 'Fit scan' : 'Enlarge scan'}
        onClick={() => resize(!large)}
        style={{
          display: 'block',
          margin: 0,
          padding: 0,
          cursor: large ? 'zoom-out' : 'zoom-in',
          width: large ? 'max-content' : '100%',
        }}
      >
        <img
          src={src}
          alt={alt}
          style={{ width: large ? 'auto' : '100%', maxWidth: 'none' }}
        />
      </button>
    </div>
  );
}
function download(p: RecordBook) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(p)], { type: 'application/json' }),
  );
  a.download = 'exam-progress.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
export default function Centre() {
  const { state, set, phase, usage, synchronize } = useLibrary();
  const [settings, configure] = useState(location.hash === '#settings');
  const [message, tell] = useState('');
  const [selected, show] = useState<Run>();
  const [position, go] = useState(0);
  const [filters, filter] = useState<Record<string, string[]>>({});
  const [search, find] = useState('');
  const [count, size] = useState(10);
  const [timed, time] = useState(true);
  const [random, mix] = useState(false);
  const [page, turn] = useState(0);
  const [historyLimit, more] = useState(20);
  const [now, update] = useState(Date.now);

  const [pending, request] = useState<Run>();
  const [custom, amount] = useState<Record<string, number>>({});
  function navigate(view: string, replace = false) {
    window.history[replace ? 'replaceState' : 'pushState'](
      window.history.state,
      '',
      '#' + view,
    );
    document.documentElement.scrollTop = 0;
  }
  useEffect(() => {
    if (!state) return;
    const { p } = state;
    function pop() {
      const view = location.hash.slice(1);
      const current = p.active;
      const target = [current, ...(p.saved || [])].find(
        (x) => x && view === 'session-' + x.id,
      );
      configure(view === 'settings');
      request(undefined);
      go(0);
      show(p.runs.find((x) => x.id && view === 'results-' + x.id));
      if (target === current && current?.since) return;
      if (current?.since || target) {
        const now = timestamp();
        const remaining = [...(current ? [current] : []), ...(p.saved || [])]
          .filter((x) => x !== target)
          .map((x) =>
            x.since
              ? { ...tick(x, now), since: 0, status: 'paused' as const }
              : x,
          );
        const active = target
          ? { ...target, since: now, status: 'resumed' as const }
          : remaining.shift();
        const next = { ...p, active, saved: remaining };
        set((old) => old && { ...old, p: next });
        void save(next).catch(() => tell('Unable to save navigation.'));
        update(now);
      }
    }
    window.addEventListener('popstate', pop);
    return () => window.removeEventListener('popstate', pop);
  }, [state, set]);
  const active = state?.p.active;
  useEffect(() => {
    if (!active?.since) return;
    const timer = setInterval(() => update(timestamp()), 500);
    return () => clearInterval(timer);
  }, [active?.since]);
  function persist(p: RecordBook) {
    set((old) => old && { ...old, p });
    save(p).catch((e) => tell('Progress could not be saved. ' + e));
  }
  useEffect(() => {
    if (
      state &&
      active?.since &&
      active.left !== undefined &&
      now >= active.since + active.left
    ) {
      const result = submit(active, lookup([...starter, ...state.items]), now);
      const p = result.end
        ? { ...state.p, active: undefined, runs: [result, ...state.p.runs] }
        : { ...state.p, active: result };
      void save(p)
        .then(() => {
          set({ ...state, p });
          if (result.end) {
            go(0);
            show(result);
            navigate('results-' + result.id, true);
          }
        })
        .catch((e) => tell(String(e)));
    }
  }, [active, state, now, set]);
  if (!state)
    return (
      <section className="card space-y-4">
        <p role="status">{phase}</p>
        {phase.includes('Error') ? (
          <button onClick={synchronize}>Retry storage</button>
        ) : (
          <div className="h-28 animate-pulse rounded-xl bg-slate-200" />
        )}
      </section>
    );
  const { p } = state;
  const review =
    selected ||
    (!active?.since && !pending && location.hash.startsWith('#results-')
      ? p.runs.find((x) => '#results-' + x.id === location.hash)
      : undefined);
  const items = eligible(state.items);
  const starterOnly = items === starter;
  const statusText = !source
    ? starterOnly
      ? 'No private provider configured'
      : 'Browser cache · No remote provider configured'
    : phase;
  const bank = lookup([...starter, ...state.items]);
  async function upload(file: File, progress: boolean) {
    try {
      const data = JSON.parse(await file.text());
      if (progress) {
        const next = restore(data, lookup([...starter, ...items]));
        if (!confirm('Replace examination progress with this backup?')) return;
        await save(next);
        tell('Restored examination progress.');
      } else {
        const questions = validate(data);
        const additions = mergeable(
          questions,
          state?.items.map((q) => q.id) || [],
          false,
        );
        const added = additions.length;
        if (
          !confirm(
            questions.length +
              ' verified questions validated. Add ' +
              added +
              ' and retain ' +
              (questions.length - added) +
              ' existing IDs?',
          )
        )
          return;
        await save(undefined, additions);
        tell('Imported ' + questions.length + ' questions on this device.');
      }
      set(await load());
    } catch (e) {
      tell(String(e));
    }
  }
  const revision = String(
    state.sync?.revision ??
      (state.items.length ? 'v1 local import' : 'Starter v1'),
  );
  const paused = [
    ...(active && !active.since ? [active] : []),
    ...(p.saved || []),
  ];
  function launch(next: Run, abandon = false) {
    const now = timestamp();
    const saved = paused.filter(
      (x) => x !== next && (!abandon || x !== paused[0]),
    );
    persist({
      ...p,
      saved,
      abandoned: abandon
        ? [
            { ...paused[0], status: 'abandoned', updated: now },
            ...(p.abandoned || []),
          ]
        : p.abandoned,
      active: {
        ...next,
        id: next.id || crypto.randomUUID(),
        since: now,
        updated: now,
        status: next.since ? 'active' : 'resumed',
      },
    });
    show(undefined);
    tell('');
    update(now);
    request(undefined);
    configure(false);
    navigate('session-' + next.id);
  }
  function begin(
    list: Item[],
    name: string,
    study = false,
    split = false,
    forceTimed = false,
  ) {
    if (!list.length) return;
    const next = {
      ...start(
        name === 'Custom exam'
          ? list.map((q) => ({ ...q, minutes: undefined }))
          : list,
        name,
        study,
        !study && (timed || forceTimed),
        timestamp(),
        split,
      ),
      revision,
    };
    if (paused.length) {
      request(next);
      show(undefined);
      return;
    }
    launch(next);
  }
  function dashboard() {
    if (active?.since)
      persist({
        ...p,
        active: { ...tick(active, timestamp()), since: 0, status: 'paused' },
      });
    show(undefined);
    request(undefined);
    configure(false);
    navigate('dashboard');
  }
  if (pending && paused.length)
    return (
      <section className="card ex27 space-y-3">
        <h2>Continue {paused[0].name}?</h2>
        <p>
          Your saved session has {paused[0].entries.length} questions. You can
          also start {pending.name}.
        </p>
        <button onClick={() => launch(paused[0])}>
          Resume existing session
        </button>
        <button onClick={() => launch(pending)}>
          Save existing session and start a new one
        </button>
        <button
          onClick={() => {
            if (confirm('Abandon the saved session and start a new one?'))
              launch(pending, true);
          }}
        >
          Abandon existing session
        </button>
        <button onClick={dashboard}>Back to Exam Questions 2027</button>
      </section>
    );
  const r = review || (active?.since ? active : undefined);
  const notice = message ? <p role="status">{message}</p> : null;
  if (r) {
    const index = review ? position : r.index;
    const e = r.entries[index],
      q = bank.get(e.id)!;
    const reveal = !!review || !!(r.study && e.checked);
    const live = tick(r, now);
    const offset = r.split && !review && index >= 90 ? 90 : 0;
    const rows =
      r.split && !review ? r.entries.slice(offset, offset + 90) : r.entries;
    const missed = r.entries
      .filter((x) => !x.correct)
      .map((x) => bank.get(x.id)!);
    function change(patch: Partial<Entry>, target = index, paused = false) {
      if (!active || review) return;
      const t = tick(active, timestamp());
      if (t.left === 0) {
        update(timestamp());
        return;
      }
      t.entries[index] = { ...t.entries[index], ...patch };
      persist({
        ...p,
        active: { ...t, index: target, since: paused ? 0 : timestamp() },
      });
    }
    function finish() {
      if (
        !active ||
        !confirm(
          'Submit this ' +
            (active.split && index < 90
              ? 'session'
              : active.study
                ? 'study session'
                : 'exam') +
            ' including unanswered questions?',
        )
      )
        return;
      const done = submit(active, bank, timestamp());
      if (!done.end) {
        persist({ ...p, active: done });
        navigate('dashboard', true);
        return;
      }
      persist({ ...p, active: undefined, runs: [done, ...p.runs] });
      show(done);
      navigate('results-' + done.id, true);
      go(0);
    }
    const jump = (n: number) => {
      if (review) go(n);
      else change({}, n);
      document.documentElement.scrollTop = 0;
    };
    return (
      <div className="ex27 space-y-4">
        {notice}
        <div className="card space-y-3">
          <p className="eyebrow">
            {review ? 'Results & review' : r.study ? 'Study' : 'Examination'}{' '}
            {r.split && !review && ' · Session ' + (offset ? 2 : 1)}
          </p>
          <h2>{r.name}</h2>
          <button onClick={dashboard}>← Back to Exam Questions 2027</button>
          <p className="text-sm">
            {r.entries.filter((x) => x.pick !== undefined).length} answered ·{' '}
            {r.entries.filter((x) => x.pick === undefined).length} remaining ·{' '}
            {r.entries.length} total · {r.status}
          </p>
          {review ? (
            <>
              {!!missed.length && (
                <button
                  onClick={() => begin(missed, 'Retry missed questions', true)}
                >
                  Practice incorrect & unanswered
                </button>
              )}
            </>
          ) : (
            <>
              <strong>
                {live.left === undefined
                  ? 'Untimed'
                  : clock(live.left) + ' remaining'}
              </strong>
              <button onClick={dashboard}>Pause and Exit</button>
              <button
                onClick={() => {
                  if (
                    !confirm(
                      'Restart this session in the same order and clear its answers?',
                    )
                  )
                    return;
                  const now = timestamp();
                  const reset = start(
                    r.entries.map((x) => bank.get(x.id)!),
                    r.name,
                    r.study,
                    r.left !== undefined,
                    now,
                    r.split,
                  );
                  persist({
                    ...p,
                    active: { ...reset, revision: r.revision },
                    abandoned: [
                      { ...tick(r, now), status: 'abandoned', since: 0 },
                      ...(p.abandoned || []),
                    ],
                  });
                  update(now);
                  navigate('session-' + reset.id, true);
                }}
              >
                Restart Session
              </button>
              <button onClick={finish}>
                {r.study
                  ? 'Finish Study Session'
                  : r.split && !offset
                    ? 'Submit Session 1'
                    : 'Submit Exam'}
              </button>
              {!r.study && (
                <p className="text-sm">
                  Selections save automatically. Change them until submission.
                </p>
              )}
            </>
          )}
        </div>
        {review && <Analysis rows={r.entries} bank={bank} />}
        <section className="card space-y-4">
          <p className="eyebrow">
            Question {index - offset + 1} of {rows.length} ·{' '}
            {rows.filter((x) => x.pick !== undefined).length} answered
          </p>
          <p>
            {q.provider} · {q.topic} · {q.module} · {q.document} p.{' '}
            {q.pages?.join(', ') || q.page} · #{q.number}
          </p>
          <p className="whitespace-pre-line text-lg font-semibold">
            {q.mode === 'image'
              ? 'Image question · Search by metadata only. Select a scan to enlarge.'
              : q.stem}
          </p>
          <Scan key={q.id} id={q.id} reveal={reveal} />
          {q.options.map((x, i) => (
            <button
              key={i}
              className={
                'block w-full text-left' +
                (reveal && q.key === i ? ' ring-2 ring-emerald-500' : '')
              }
              aria-pressed={e.pick === i}
              disabled={reveal}
              onClick={() => change({ pick: i })}
            >
              {'ABC'[i]}. {q.mode === 'image' ? '' : x}
              {reveal && q.key === i ? ' ✓ Correct' : ''}
              {e.pick === i ? ' · Selected' : ''}
            </button>
          ))}
          <div>
            <button
              aria-pressed={p.marks.includes(q.id)}
              onClick={() => persist({ ...p, marks: toggle(p.marks, q.id) })}
            >
              Bookmark
            </button>
            <button
              aria-pressed={p.flags.includes(q.id)}
              onClick={() => persist({ ...p, flags: toggle(p.flags, q.id) })}
            >
              Flag content
            </button>
            {!review && (
              <button
                aria-pressed={!!e.flag}
                onClick={() => change({ flag: !e.flag })}
              >
                Flag for review
              </button>
            )}
            <label>
              Confidence{' '}
              <select
                disabled={reveal}
                value={e.rating || ''}
                onChange={(ev) =>
                  change({ rating: ev.target.value || undefined })
                }
              >
                <option value="">Unrated</option>
                {['Low', 'Medium', 'High'].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
          </div>
          {reveal ? (
            <aside className="callout-info rounded-xl p-4">
              <h3>
                {e.pick === undefined
                  ? 'Unanswered'
                  : e.correct
                    ? 'Correct'
                    : 'Incorrect'}{' '}
                · Answer {'ABC'[q.key]} · {clock(e.ms)}
              </h3>
              <p>
                {q.answerDocument || q.provenance || q.provider}{' '}
                {q.answerPage &&
                  'p. ' + (q.answerPages?.join(', ') || q.answerPage)}
              </p>
              {q.correction && (
                <p>
                  Independent review · Printed answer{' '}
                  {q.publisherKey == null
                    ? 'unavailable'
                    : 'ABC'[q.publisherKey]}
                  . {q.correction}
                </p>
              )}
              <p className="whitespace-pre-line">
                {q.explanation || 'No text explanation available.'}
              </p>
            </aside>
          ) : (
            r.study && (
              <button
                className="primary"
                disabled={e.pick === undefined}
                onClick={() =>
                  change({ checked: true, correct: e.pick === q.key })
                }
              >
                Check Answer
              </button>
            )
          )}
          <div>
            <button disabled={index === offset} onClick={() => jump(index - 1)}>
              Previous question
            </button>
            <button
              disabled={index === offset + rows.length - 1}
              onClick={() => jump(index + 1)}
            >
              Next question
            </button>
          </div>
          <div>
            <p className="text-sm">
              ○ Unanswered · ● Answered · ⚑ Flagged{' '}
              {review || r.study ? ' · ✓ Correct · × Incorrect' : ''}
            </p>
            <button onClick={() => jump(offset)}>First question</button>
            <button onClick={() => jump(offset + rows.length - 1)}>
              Last question
            </button>
            {
              <label>
                Jump to question (Enter){' '}
                <input
                  type="number"
                  min={1}
                  max={rows.length}
                  defaultValue={index - offset + 1}
                  key={index}
                  onKeyDown={(event) => {
                    const target = event.currentTarget.valueAsNumber;
                    if (
                      event.key === 'Enter' &&
                      Number.isInteger(target) &&
                      target >= 1 &&
                      target <= rows.length
                    )
                      jump(offset + target - 1);
                  }}
                />
              </label>
            }
            <div className="max-h-56 overflow-auto grid grid-cols-4 sm:grid-cols-8 lg:grid-cols-10">
              {rows
                .slice(
                  Math.floor((index - offset) / 100) * 100,
                  Math.floor((index - offset) / 100) * 100 + 100,
                )
                .map((x, local) => {
                  const i = local + Math.floor((index - offset) / 100) * 100;
                  return (
                    <button
                      key={i}
                      aria-pressed={i + offset === index}
                      aria-current={i + offset === index ? 'step' : undefined}
                      onClick={() => jump(i + offset)}
                    >
                      {i + 1}
                      {x.flag ? ' ⚑' : ''}
                      {(review || (r.study && x.checked)) &&
                      x.pick !== undefined
                        ? x.correct
                          ? ' ✓'
                          : ' ×'
                        : x.pick === undefined
                          ? ' ○'
                          : ' ●'}
                    </button>
                  );
                })}
            </div>
          </div>
        </section>
      </div>
    );
  }
  const usable = new Set(items.map((q) => q.id));
  const attempts = p.runs
    .flatMap((x) => x.entries)
    .filter((e) => usable.has(e.id));
  const answered = attempts.filter((x) => x.pick !== undefined);
  const last = new Map([...answered].reverse().map((e) => [e.id, e]));
  const exams = p.runs.filter(
    (x) => !x.study && x.entries.every((e) => usable.has(e.id)),
  );
  const scores = exams.map((x) => stats(x.entries).score);
  const fields = {
    document: [],
    mode: [],
    topic: topics,
    module: [],
    provider: [],
    exam: [],
    difficulty: [],
    status: [],
    history: [
      'Attempted',
      'Unattempted',
      'Correct',
      'Incorrect',
      'Bookmarked',
      'Flagged',
    ],
  };
  const matching = items.filter((q) => {
    const prev = last.get(q.id);
    const history = [
      prev ? 'Attempted' : 'Unattempted',
      prev ? (prev.correct ? 'Correct' : 'Incorrect') : '',
      p.marks.includes(q.id) ? 'Bookmarked' : '',
      p.flags.includes(q.id) ? 'Flagged' : '',
    ];
    return (
      Object.entries(filters).every(
        ([key, v]) =>
          !v.length ||
          v.some((x) =>
            key === 'history'
              ? history.includes(x)
              : q[key as keyof Item] === x,
          ),
      ) &&
      [
        q.stem,
        ...q.options,
        q.module,
        q.document,
        q.topic,
        q.provider,
        q.mode,
        q.number,
      ]
        .join(' ')
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  });
  const pool = unique(matching);
  const plan = simulation(pool);
  const full = simulation(items);
  const mistakes = items.filter((q) => last.get(q.id)?.correct === false);
  const mocks = new Set(items.filter((q) => q.exam).map(title)).size;
  const summary = {
    Available: items.length,
    Verified: items.length,
    Completed: exams.length,
    Attempted: last.size,
    Remaining: items.length - last.size,
    Accuracy: answered.length ? pct(stats(answered).score) : '—',
    'Average exam': scores.length
      ? pct(scores.reduce((a, b) => a + b) / scores.length)
      : '—',
    'Best exam': scores.length ? pct(Math.max(...scores)) : '—',
    'Study time': clock(stats(attempts).ms),
    'Weakest topic':
      groups(attempts, (e) => bank.get(e.id)!.topic)[0]?.label || '—',
  };
  return (
    <div className="ex27 space-y-5">
      <header className="hero">
        <div className="flex flex-wrap justify-between gap-3">
          <div>
            <p className="eyebrow">LEVEL I · EXAM PREPARATION</p>
            <h1>Exam Questions 2027</h1>
            <p>Practice, test and prepare for your CFA Level I examination.</p>
          </div>
          <button
            className="self-start flex gap-2 items-center"
            aria-expanded={settings}
            onClick={() => {
              configure(!settings);
              navigate(settings ? 'dashboard' : 'settings');
            }}
          >
            <Settings size={16} />
            Settings
          </button>
        </div>
      </header>
      {notice}
      {paused.map((run, i) => (
        <section className="card" key={run.id || i}>
          <h2>{run.name} · Paused</h2>
          <p>
            {run.entries.filter((x) => x.pick !== undefined).length} of{' '}
            {run.entries.length} answered · Question {run.index + 1} · Last
            activity{' '}
            {run.updated ? new Date(run.updated).toLocaleString() : 'Unknown'} ·{' '}
            {run.left == null ? 'Untimed' : clock(run.left) + ' left'}
          </p>
          <button className="primary" onClick={() => launch(run)}>
            Resume Session
          </button>
          <button
            onClick={() => {
              if (confirm('Abandon this session?'))
                persist({
                  ...p,
                  active: active === run ? undefined : active,
                  saved: p.saved?.filter((x) => x !== run),
                  abandoned: [
                    { ...run, status: 'abandoned', updated: timestamp() },
                    ...(p.abandoned || []),
                  ],
                });
            }}
          >
            Abandon session
          </button>
        </section>
      ))}
      <div className="card" role="note">
        <strong>
          {starterOnly
            ? 'Starter only · ' + items.length + ' starter questions'
            : items.filter(premium).length +
              ' Premium Practice Pack · ' +
              items.filter((x) => !premium(x)).length +
              ' other authorized questions'}
        </strong>
        {!items.some(premium) && (
          <>
            {' '}
            <p>
              Private examination bank is not connected.{' '}
              {source
                ? 'Check your source or import your verified bank.'
                : 'This browser needs a one-time import to access your private questions.'}
            </p>
            <button
              onClick={() => {
                configure(true);
                navigate('settings');
              }}
            >
              Set up private bank
            </button>
          </>
        )}
        {phase.includes('Error') && <p>{phase}</p>}
      </div>
      {settings && (
        <section className="card space-y-3">
          <h2>Examination settings</h2>
          <details>
            <summary>Diagnostics</summary>
            <p>
              Source ·{' '}
              {starterOnly
                ? 'Starter drills'
                : source
                  ? local
                    ? 'Local provider'
                    : 'HTTPS provider'
                  : 'IndexedDB'}{' '}
              · {statusText}
            </p>
            <p>
              Private bank · {items.some(premium) ? 'Available' : 'Unavailable'}{' '}
              · Revision {revision}
            </p>
            <p>
              Loaded {items.length} · Verified {items.length} · Premium{' '}
              {items.filter(premium).length} · Starter{' '}
              {starterOnly ? items.length : 0} · IndexedDB {state.items.length}{' '}
              · Quarantined{' '}
              {state.sync?.quarantined ?? 'unknown (no matching metadata)'}
            </p>
            <p>
              Curriculum practice is separate. Starter drills are
              application-authored.
            </p>
            {topics.map((t) => (
              <p key={t}>
                {t} · {items.filter((q) => q.topic === t).length}
              </p>
            ))}
            {paused.length ? (
              paused.map((run) => (
                <p key={run.id}>
                  Session {run.id} · {run.entries.length} questions ·{' '}
                  {run.revision}
                </p>
              ))
            ) : (
              <p>No current session</p>
            )}
            <p>
              Last initialization error ·{' '}
              {phase.includes('Error') ? phase : 'None'}
            </p>
          </details>
          <p>
            {source
              ? local
                ? 'Local provider'
                : 'Private HTTPS provider'
              : 'Browser storage'}{' '}
            ·{' '}
            {state.items.length
              ? phase.replace(
                  'Private examination bank is not connected.',
                  'Local import',
                )
              : phase}
          </p>
          <p>
            Bank format v1 · Revision {state.sync?.revision || 'unversioned'} ·
            Last sync{' '}
            {state.sync ? new Date(state.sync.time).toLocaleString() : 'Never'}{' '}
            · Site storage{' '}
            {usage === undefined
              ? 'unavailable'
              : (usage / 1048576).toFixed(1) + ' MiB'}
          </p>
          <button
            onClick={() => {
              tell('');
              synchronize();
            }}
          >
            Synchronize question bank
          </button>
          <div className="grid gap-3 md:grid-cols-2">
            {['Import question bank', 'Restore progress'].map((name, i) => (
              <label key={name}>
                {name}
                <input
                  type="file"
                  accept=".json"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) void upload(f, !!i);
                    e.target.value = '';
                  }}
                />
              </label>
            ))}
          </div>
          <button onClick={() => download(p)}>Export progress</button>
          <button
            disabled={!state.items.length && !p.runs.length}
            onClick={async () => {
              if (
                confirm(
                  'Remove all imported questions and exam progress? Export progress first to keep a backup.',
                )
              ) {
                await save(blank(), [], true);
                set(await load());
                filter({});
                find('');
                turn(0);
                tell('Library removed.');
              }
            }}
          >
            Remove question bank
          </button>
        </section>
      )}
      <div className="card flex flex-wrap gap-x-8 gap-y-3">
        {Object.entries(summary)
          .filter(
            ([k]) =>
              p.runs.length ||
              ['Available', 'Verified', 'Attempted', 'Remaining'].includes(k),
          )
          .map(([k, v]) => (
            <div key={k}>
              <p className="text-sm opacity-80">{k}</p>
              <strong className="text-lg">{v}</strong>
            </div>
          ))}
      </div>
      <div className="exam-actions grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <article className="card">
          <BookOpen className="text-blue-500" />
          <h2>Question Bank</h2>
          <p>{items.length} verified · Browse by topic, source or progress.</p>
          <button
            className="primary"
            onClick={() => begin(unique(items), 'Question bank', true)}
          >
            Start practice
          </button>
          <a className="block underline" href="#exam-builder">
            Browse & filter
          </a>
        </article>
        <article className="card">
          <Timer className="text-teal-500" />
          <h2>Full Mock Exam</h2>
          <p>
            Generated simulation · 2 × 90 questions · 135 min each when timed
          </p>
          <button
            className="primary"
            disabled={!!full.deficits.length}
            onClick={() =>
              begin(
                full.generate(),
                'Application-generated Level I simulation',
                false,
                true,
              )
            }
          >
            Start full mock
          </button>
          {full.deficits.length > 0 && (
            <details>
              <summary>More questions required</summary>
              {full.deficits.join('. ')}
            </details>
          )}
        </article>
        <article className="card">
          <SlidersHorizontal className="text-violet-500" />
          <h2>Custom Exam</h2>
          <p>Choose topics, length and question history.</p>
          <a href="#exam-builder" className="block underline my-3">
            Build an exam →
          </a>
          <label>
            <input
              type="checkbox"
              checked={timed}
              onChange={() => time(!timed)}
            />{' '}
            Time all exams
          </label>
        </article>
        <article className="card">
          <RotateCcw className="text-amber-500" />
          <h2>Review Mistakes</h2>
          <p>
            {mistakes.length} incorrect ·{' '}
            {answered.length
              ? pct(stats(answered).score) + ' overall accuracy'
              : 'No attempts yet'}
          </p>
          <p className="text-sm">
            {[...new Set(mistakes.map((q) => q.topic))].join(', ')}
          </p>
          <button
            disabled={!mistakes.length}
            onClick={() => begin(mistakes, 'Review mistakes', true)}
          >
            Start review
          </button>
        </article>
      </div>
      <h2>Practice by Topic</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {topics.map((topic, i) => {
          const list = items.filter((q) => q.topic === topic);
          const done = list.flatMap((q) => last.get(q.id) || []);
          const wrong = list.filter((q) => last.get(q.id)?.correct === false);
          const marked = list.filter((q) => p.marks.includes(q.id));
          const limit = custom[topic] ?? Math.min(10, list.length);
          const Icon = [
            Scale,
            Calculator,
            Globe,
            ClipboardList,
            Building2,
            ChartLine,
            Landmark,
            GitBranch,
            Layers,
            Briefcase,
          ][i];
          return (
            <article className="card space-y-3" key={topic}>
              <h3 className="flex items-center gap-3 font-semibold">
                <Icon
                  size={22}
                  style={{
                    color: [
                      '#0d9488',
                      '#2563eb',
                      '#9333ea',
                      '#d97706',
                      '#0891b2',
                    ][i % 5],
                  }}
                />
                {topic}
              </h3>
              <p className="text-sm">
                {list.length} verified · {done.length} attempted ·{' '}
                {list.length - done.length} remaining ·{' '}
                {done.length ? pct(stats(done).score) : '—'} accuracy
              </p>
              <p className="text-sm">
                {list.filter(premium).length} Premium ·{' '}
                {
                  list.filter(
                    (x) => !premium(x) && !x.id.startsWith('open-drill-'),
                  ).length
                }{' '}
                other ·{' '}
                {list.filter((x) => x.id.startsWith('open-drill-')).length}{' '}
                starter
              </p>
              <p className="text-sm">
                {wrong.length} incorrect · {marked.length} bookmarked
              </p>
              <progress
                className="w-full"
                aria-label={topic + ' completion'}
                value={done.length}
                max={list.length || 1}
              />
              <div>
                <button
                  className="primary"
                  disabled={!list.length}
                  onClick={() => begin(list, topic, true)}
                >
                  Practice All ({list.length})
                </button>
                <button
                  disabled={!list.length}
                  onClick={() =>
                    begin(
                      shuffle(unique(list)),
                      topic + ' exam',
                      false,
                      false,
                      true,
                    )
                  }
                >
                  Timed Topic Exam
                </button>
                {paused
                  .filter(
                    (x) => x.topics?.length === 1 && x.topics[0] === topic,
                  )
                  .map((x) => (
                    <button key={x.id} onClick={() => launch(x)}>
                      Resume {x.name} · {x.entries.length}
                    </button>
                  ))}
              </div>
              <details>
                <summary>Choose practice size or review</summary>
                {[10, 20, 50].map((n) => (
                  <button
                    key={n}
                    disabled={n > list.length}
                    onClick={() =>
                      begin(shuffle(list).slice(0, n), topic, true)
                    }
                  >
                    Practice {n}
                  </button>
                ))}
                <div>
                  <label>
                    Custom count (max {list.length}){' '}
                    <input
                      style={{ width: 80 }}
                      type="number"
                      min={1}
                      max={list.length}
                      value={limit}
                      onChange={(e) =>
                        amount({ ...custom, [topic]: Number(e.target.value) })
                      }
                    />
                  </label>
                  <button
                    disabled={
                      !Number.isInteger(limit) ||
                      limit < 1 ||
                      limit > list.length
                    }
                    onClick={() =>
                      begin(shuffle(list).slice(0, limit), topic, true)
                    }
                  >
                    Practice selected count
                  </button>
                </div>
                {Object.entries({
                  Unattempted: list.filter((q) => !last.has(q.id)),
                  Incorrect: wrong,
                  Bookmarked: marked,
                  Premium: list.filter(premium),
                }).map(([label, subset]) => (
                  <button
                    key={label}
                    disabled={!subset.length}
                    onClick={() => begin(subset, topic + ' · ' + label, true)}
                  >
                    {label} ({subset.length})
                  </button>
                ))}
              </details>{' '}
            </article>
          );
        })}
      </div>
      <section id="exam-builder" className="card space-y-4 scroll-mt-20">
        <h2>Question bank & custom exam</h2>
        <input
          aria-label="Search questions"
          placeholder="Search questions, choices or books"
          value={search}
          onChange={(e) => {
            find(e.target.value);
            turn(0);
          }}
        />
        <div className="flex flex-wrap gap-2">
          {Object.entries(fields).map(([k, defaults]) => {
            const values = defaults.length
              ? defaults
              : [
                  ...new Set(
                    items
                      .map((q) => q[k as keyof Item])
                      .filter(Boolean)
                      .map(String),
                  ),
                ];
            return (
              <details key={k}>
                <summary className="cursor-pointer rounded-lg border p-2 capitalize">
                  {k} ({filters[k]?.length || 'All'})
                </summary>
                {values.length
                  ? values.map((v) => (
                      <label key={v} className="block p-1">
                        <input
                          type="checkbox"
                          checked={filters[k]?.includes(v) || false}
                          onChange={() => {
                            filter({
                              ...filters,
                              [k]: toggle(filters[k] || [], v),
                            });
                            turn(0);
                          }}
                        />{' '}
                        {v}
                      </label>
                    ))
                  : 'Unavailable'}
              </details>
            );
          })}
        </div>
        <p>
          {matching.length} matches · {pool.length} distinct questions
        </p>
        <label>
          <input
            type="checkbox"
            checked={random}
            onChange={() => mix(!random)}
          />{' '}
          Shuffle study
        </label>
        <button
          className="primary"
          disabled={!pool.length}
          onClick={() =>
            begin(random ? shuffle(pool) : matching, 'Question bank', true)
          }
        >
          Study matches
        </button>
        <div>
          <label>
            Questions{' '}
            <input
              style={{ width: 100 }}
              type="number"
              min="1"
              value={count}
              onChange={(e) => size(+e.target.value)}
            />
          </label>
          <label>
            <input
              type="checkbox"
              checked={timed}
              onChange={() => time(!timed)}
            />{' '}
            Timed exams
          </label>
          <button
            disabled={
              !Number.isInteger(count) || count < 1 || count > pool.length
            }
            onClick={() => begin(shuffle(pool).slice(0, count), 'Custom exam')}
          >
            Start custom exam
          </button>
          {count > pool.length && (
            <p>
              Insufficient questions. Reduce the count or broaden your filters.
            </p>
          )}
          <button
            disabled={!!plan.deficits.length}
            onClick={() =>
              begin(
                plan.generate(),
                'Application-generated Level I simulation',
                false,
                true,
              )
            }
          >
            Simulation · 2 × 90 questions · 135 min each when timed
          </button>
          <p>
            Generated from filtered questions using 2027 topic weights.{' '}
            {plan.deficits.join('. ')}
          </p>
        </div>
        <details>
          <summary>Browse matches</summary>
          {matching.slice(page * 10, page * 10 + 10).map((q) => (
            <button
              key={q.id}
              className="block text-left"
              onClick={() => begin([q], 'Single question', true)}
            >
              {q.topic} · {q.stem.slice(0, 105)}
            </button>
          ))}
          <button disabled={!page} onClick={() => turn(page - 1)}>
            Previous page
          </button>
          <button
            disabled={(page + 1) * 10 >= matching.length}
            onClick={() => turn(page + 1)}
          >
            Next page
          </button>
        </details>
      </section>
      <section className="card">
        <h2>Mock examination library</h2>
        {!mocks && (
          <p>
            No full mocks imported. Topic books are available in the question
            bank.
          </p>
        )}
        {[...new Set(items.filter((q) => q.exam).map(title))]
          .sort()
          .map((name) => {
            const list = items.filter((q) => title(q) === name),
              sessions = [...new Set(list.map((q) => q.session))];
            const history = exams.filter((x) => x.name === name);
            return (
              <article className="border-t py-4" key={name}>
                <h3>{name}</h3>
                <p>
                  {list[0].year} · {list.length} verified · {sessions.length}{' '}
                  sessions ·{' '}
                  {(start(list, name, false, true, 1).left || 0) / 60000} min
                </p>
                <p>
                  {history.length} attempts{' '}
                  {history.length > 0 &&
                    ' · Last ' +
                      date(history[0]) +
                      ' · Best ' +
                      pct(
                        Math.max(...history.map((x) => stats(x.entries).score)),
                      )}
                </p>
                <button onClick={() => begin(list, name)}>Start exam</button>
                {sessions.map(
                  (s) =>
                    s && (
                      <button
                        key={s}
                        onClick={() =>
                          begin(
                            list.filter((q) => q.session === s),
                            name + ' · ' + s,
                          )
                        }
                      >
                        {s}
                      </button>
                    ),
                )}
              </article>
            );
          })}
      </section>
      <h2>Performance & history</h2>
      <Analysis rows={attempts} bank={bank} />
      {p.runs.slice(0, historyLimit).map((x, i) => (
        <button
          key={i}
          onClick={() => {
            show(x);
            navigate('results-' + x.id);
            go(0);
          }}
        >
          {x.name} · {date(x)} · {pct(stats(x.entries).score)}
        </button>
      ))}
      {historyLimit < p.runs.length && (
        <button onClick={() => more(historyLimit + 20)}>Older attempts</button>
      )}
    </div>
  );
}
