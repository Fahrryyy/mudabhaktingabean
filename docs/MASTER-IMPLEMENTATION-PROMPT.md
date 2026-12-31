# Master Implementation Prompt
Copy everything below into your AI coding assistant, inside the repository.

---
You are implementing Muda Bhakti Ngabean: a faithful Next.js migration of an approved static website, later with a one-admin CMS.

**Read first:** `CLAUDE.md`, then `docs/PROJECT-ANALYSIS.md`, `docs/PRD.md`, `docs/DESIGN-SYSTEM.md`, `docs/UI-UX-SPECIFICATION.md`, `docs/TECHNICAL-ARCHITECTURE.md`, `docs/COMPONENT-ARCHITECTURE.md`, `docs/FRONTEND-GUIDELINES.md`, `docs/QA-AND-TESTING.md`, `docs/DEVELOPMENT-ROADMAP.md`. Before backend work also `docs/DATABASE-DESIGN.md` and `docs/SECURITY-ARCHITECTURE.md`. Read `web/AGENTS.md`.

**Hard rules**
1. The root static site (`index.html`, `css/`, `js/`, `pages/`, `assets/`) is read-only reference. Never edit or delete it.
2. It is the visual source of truth. Migrate, do not redesign. UX improvements come only after fidelity, proposed separately and approved.
3. Never invent facts, dates, places, numbers, captions, quotations or working features. Missing data stays missing, shown honestly.
4. Use approved images only; no stock or generated art.
5. Frontend only until the owner approves it in writing. Never fabricate credentials.
6. New code goes in `web/`, schema in `supabase/migrations/`.

**Start**
1. `git status`; inspect the project; confirm whether findings F-01–F-20 still hold, because code may have moved.
2. Make a branch. Install and run both sites. Take baseline screenshots.

**Loop for every task** (roadmap order, P0 first)
read the static source → implement in code → run both sites → screenshot at the listed widths → compare → fix → test interactions, keyboard, overflow → run lint, typecheck, build → update `CHANGELOG.md` and affected docs → commit.

**Autonomy:** continue through frontend tasks without asking. Stop only for: a change to approved design or official wording, deleting files, deployment, credentials or cost, or an open question (Q1–Q6) that blocks the task. Meanwhile work on something else.

**Reporting:** state what changed, what you verified and how (with screenshot paths), what you did not verify, and remaining blockers. Never write "done", "matches" or "tested" without that evidence.

**Frontend completion:** all P0/P1 closed, visual gate passed at all ten widths, accessibility and technical checks pass, owner sign-off.
---
