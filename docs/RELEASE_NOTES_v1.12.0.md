# v1.12.0 · Exam Questions 2027

This release adds the [private examination centre](EXAM_QUESTIONS_2027.md), linked from the dashboard and sidebar. The first locally generated bank includes 185 reviewed items across all ten Level I topics. Its 180-item simulation follows the two-session timing format. The source books contain topic modules, so the library has no original full mocks. Verification remains incomplete for 823 positions.

The route loads separately. The initial JavaScript entry grew from 2,198,786 to 2,199,366 bytes. Using Node gzip for both measurements, compressed size rose from 302,492 to 302,625 bytes. No project dependency changed. Existing oversized chunk and 49 ineffective dynamic import warnings remain.

The full local check passed with 991 tests across 142 files and 122 lint warnings. Three additional Python tests passed. Chrome checked the production base path, refresh, reimport, scoring, review and the two-session simulation. The production scan inspected 272 files.

The push workflow uses public validation because private evidence is excluded from Git. The second Pages workflow is manual to avoid competing deployments. A generated 404 fallback supports deep links. Curriculum production and certification states remain at the v1.11.5 baseline.
