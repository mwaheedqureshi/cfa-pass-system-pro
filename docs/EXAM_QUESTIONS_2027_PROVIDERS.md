# Exam question sources

Open Exam Questions 2027 from the dashboard. The centre checks this origin's IndexedDB database before contacting a provider. The same browser profile and origin are needed to reuse progress. After a successful load, a provider outage leaves cached practice available as long as the application itself can open. There is no offline installer.

## Local development

Run `npm run dev` and use the exact loopback URL printed by Vite. Leave the verified v1 JSON at `.local-research/ex27/bank.json`. Development mode checks the file modification time and downloads changed content in a worker. Keep file timestamps increasing and avoid replacing the source with an older release. Only the fixed development endpoint accepts same-origin browser requests from loopback with the exam header. Local processes on the same machine must be trusted. Keep the development server private. Preview and production builds omit this server.

## Private HTTPS integration

The default Pages deployment has no private API or sign-in service. An operator can set the public build variable `VITE_EXAM_PROVIDER` to an absolute HTTPS endpoint before building. In GitHub Settings, open Secrets and variables, then Actions and Variables. Create a repository variable named VITE_EXAM_PROVIDER with the endpoint URL. The deploy-pages workflow reads it during the build. Run Deploy to GitHub Pages again. Sign in at the provider, open the centre, then check Settings and Diagnostics. Validate HEAD and GET using an authorized test profile and verify the denied case separately. Never put tokens, passwords or query parameters in the URL. No private backend is provisioned by this project.

Implement the following contract on a server you control.

1. Authenticate the learner through a separate sign-in flow. Use a short-lived, revocable Secure HttpOnly session cookie. Prefer a same-site deployment. Cross-site deployments need SameSite=None and may be blocked by browser privacy settings.
2. Authorize the signed-in user for the bank on every HEAD and GET. Return 401 or 403 on failure. Prevent redirects, shared caching and public downloads. Send Cache-Control private, no-store. Use an isolated browser profile per learner because the local cache persists after sign-out.
3. For cross-origin requests, allow only the trusted application origin with credentials. Handle OPTIONS for GET, HEAD and X-Exam-Client. Expose X-Bank-Revision to the browser. The client header identifies the request type and conveys no authorization.
4. Send a positive, strictly increasing safe integer in X-Bank-Revision on HEAD and GET. Return the complete v1 bank as JSON on GET. Use a new revision for every change. Clients reject changed revisions during transfer, validate verified items before committing and skip unchanged or older revisions.
5. Test authorized and unauthorized requests with synthetic content before connecting restricted material. Keep each endpoint tied to one authorized library.

## Merge and fallback

Same-source updates can refresh existing IDs when the snapshot covers the cached library. Unversioned file imports, partial snapshots and source switches preserve existing IDs and add new ones. Never reuse an ID for a different question. No sync removes progress. Settings shows the source, revision, approximate origin-wide storage and last successful transfer. Synchronize checks again. Removing a library also clears exam progress after confirmation. A connected provider can repopulate it on the next visit.

With no stored bank, 20 original starter drills are available in the lazy exam module. They are labeled separately from partner material and remain accessible in saved attempts when referenced by learner history. They are excluded from connected library counts. The starter set alone cannot supply a full simulation. Use Settings for a one-time private import or progress backup. Progress exports omit question data.
