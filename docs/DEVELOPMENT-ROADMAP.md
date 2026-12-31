# Development Roadmap
Frontend (A) must be approved before backend (B).

| Phase | Objective and tasks | Depends on | Deliverable | Risk | Done when |
|---|---|---|---|---|---|
|A0 Baseline|Fix F-07; screenshot static site at all widths; commit baseline|—|Installable repo, baseline images|Baseline drifts|`npm ci` works on Linux and Windows|
|A1 Foundations|Tokens, base type (F-01), fonts, styles split, `(public)` layout (F-03), folders|A0|Shell on all routes|Preflight side effects|Headings match; shell everywhere|
|A2 Navigation and hero|F-02, F-11, waves, crops|A1|Header, hero|Crop on small screens|Visual gate passes|
|A3 Homepage sections|Section by section: F-04, F-08–F-10, F-13|A2|Faithful homepage|Silent content loss|Checklist clean, all widths|
|A4 Public pages|News, agenda, gallery with filters and 45 photos (F-12)|A3|All routes|No static original for some|Owner approval|
|A5 Interaction and a11y|Lightbox (F-14), keyboard, reveal, metadata, 404 (F-15)|A4|Polished UI|Regressions|AA checks pass|
|A6 Frontend QA|Full `QA-AND-TESTING.md`|A5|Report|—|**Owner signs off**|
|B1 Integration prep|Data interfaces, safe admin shell (F-05, F-06)|A6|Adapters|Type drift|No behaviour change publicly|
|B2 Supabase|Create project, revised migration, RLS tests, admin account|B1, owner credentials|Working database|RLS mistakes|Security tests pass|
|B3 CMS|Auth, then news → events → gallery → media → video → settings|B2|Dashboard|Upload failures|Publish works without deploy|
|C1 Integration|Seed, switch adapters|B3|Dynamic site|Seed mismatch|Counts and visuals match|
|C2 Production|Env, staging, redirects (`/pages/galeri.html` → `/galeri`), cutover, backup, rollback|C1, Q1, Q3, Q4|Live site|SEO and link breakage|Smoke test passes; static kept for rollback|
