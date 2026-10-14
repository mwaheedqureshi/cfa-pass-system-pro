# Fixed Income assessment plan

LM1 chapter exam implemented at v1.11.1: 12 unique official-target questions, six per LOS, 18 minutes timed or untimed, local pause/resume/reload and outcome/confidence review. LM2 adds a 12-question exam drawing nine LOS1 and three LOS2 official items, 18 minutes or untimed, with confidence, pause/resume/reload, corrupt-state rejection and review. LM3 adds12official questions,4per LOS,18minutes or untimed, with the same persistence/confidence/review behavior. LM4 adds 12 official questions, LOS 3/6/3, 18 minutes or untimed, retaining persistence, scoring, explanations, confidence and review. LM5 adds12official questions, six per LOS,18minutes or untimed, retaining the same persistence and review engine. LM6+ chapter and comprehensive assessments remain planning-only. Official-target questions are original questions aligned to official LOS, never copied official questions.

| Module | Ordered LOS official-question allocation | Calculation estimate | Chapter exam draw | Comprehensive draw |
|---|---|---:|---:|---:|
| FI-LM1 | 16 / 16 | 0% | 12 | 6 |
| FI-LM2 | 30 / 10 | 50% | 12 | 6 |
| FI-LM3 | 12 / 12 / 12 | 0% | 12 | 6 |
| FI-LM4 | 10 / 20 / 10 | 35% | 12 | 6 |
| FI-LM5 | 15 / 15 | 0% | 12 | 6 |
| FI-LM6 | 24 / 16 / 8 | 70% | 12 | 6 |
| FI-LM7 | 12 / 36 | 65% | 12 | 6 |
| FI-LM8 | 15 / 30 | 75% | 12 | 6 |
| FI-LM9 | 16 / 24 / 8 | 75% | 12 | 6 |
| FI-LM10 | 14 / 14 / 20 | 75% | 12 | 6 |
| FI-LM11 | 36 / 12 | 75% | 12 | 6 |
| FI-LM12 | 14 / 20 / 14 | 80% | 12 | 6 |
| FI-LM13 | 12 / 18 / 12 / 6 | 60% | 16 | 6 |
| FI-LM14 | 18 / 9 / 18 | 40% | 12 | 6 |
| FI-LM15 | 32 | 0% | 12 | 6 |
| FI-LM16 | 14 / 20 / 14 | 55% | 12 | 6 |
| FI-LM17 | 18 / 17 | 0% | 12 | 6 |
| FI-LM18 | 7 / 14 / 14 / 13 | 20% | 16 | 6 |
| FI-LM19 | 12 / 12 / 17 / 11 | 50% | 16 | 6 |

Each chapter exam draws official questions covering every LOS (at least two per LOS), with surplus slots weighted by the allocation above. Supplementary practice is opt-in and never fills missing official coverage. Calculation percentages are module estimates; remaining items test concepts, scenarios, interpretation and graph/table reading. Chapter items are drawn from module banks, not extra production counts.

Target difficulty: 25% easy, 50% medium, 25% hard, rounded by largest remainder; keep difficult items source-aligned rather than extending scope. Three options, one defensible answer, reproducible inputs/rounding, explanation for the correct answer and every distractor. Bank answer-position counts differ by at most one separately for official and supplementary groups; draw-level balancing must not override LOS coverage. Shuffle choices and their explanations together, then audit the resulting answer key.

Comprehensive design: 114 official questions, six from each of 19 modules, 171 minutes at 90 seconds per question. Six slots allow all four-LOS modules to receive at least one question per LOS; remaining slots follow module weights. Report per-module and per-LOS counts, accuracy and guess/unsure/confident breakdowns, never treat a small sample as certification. A 38/38/38 answer-position blueprint and 29/57/28 difficulty blueprint are proposed when pool constraints permit. No claim that these weights are CFA exam weights.

Reuse `selectBalancedAssessment`, `assessmentScore`, `confidenceBreakdown`, QuestionCard, AnswerExplanation and ConfidenceSelector. Existing selector balances modules but does not guarantee LOS/difficulty/answer quotas; add a separately authorized typed Fixed Income blueprint and tests at aggregate certification. `moduleBreakdown` needs Fixed Income resolution then; do not change its frozen-topic behavior now. Follow Equity persistence shape (IDs, index, answers, remaining seconds, paused) with a separate versioned key `cfa-pass-fixed-income-assessment-v1`; validate IDs and state on reload, preserve selected-answer/confidence state during pause, freeze timer while paused, and reject stale/missing banks without losing unrelated storage.

Required future tests: all 19 modules/51 LOS covered, deterministic seed, no duplicate IDs, official filter, shortage handling, exact blueprint totals, choice/explanation pairing, confidence scoring, pause/resume/reload, corrupt storage and absent IDs, timeout/completion, no cross-topic storage mutation. Progress counts only produced and content-verified modules; mapping alone remains zero completed lessons.


LM3 selection/integration regression:16 tests (7 selector, 9 component). No supplementary questions enter chapter draws. Existing LM1 six/six and LM2 nine/three behavior is unchanged. Fixed Income comprehensive assessment remains unimplemented.


LM4 selection/integration: eight selector tests and nine chapter component tests; no supplementary items in draws, full saved draws enforce 3/6/3, timer and paused selections persist, corrupt state is rejected without clearing other storage. All previous chapter behavior remains unchanged. Bank difficulty 10/20/10 official, 3/5/2 supplementary; separately balanced A/B/C positions. Fixed Income comprehensive assessment remains unimplemented.

LM5 bank allocation15/15 official and4/4 supplementary; difficulty8/15/7 and2/4/2; A/B/C10/10/10 and3/3/2. Chapter selector and component test exact6/6 allocation, duplicates, missing coverage, invalid random streams, timed/untimed modes, scoring/confidence, pause/reload, selected answers and corrupt storage. Prior chapter tests retained.
