# Muda Bhakti Ngabean — Development Guidelines

## Project Stack
- HTML5
- CSS3
- Vanilla JavaScript
- No React or Next.js for Phase 1.

## Design Direction
- Modern youth community website.
- Warm, friendly, professional and distinctive.
- Primary colors: #C63D2F, #E25E3E.
- Supporting colors: #FF9B50, #FFBB5C, #FFFFFF.
- Never use blue or green.

## Anti AI-Slop Rules
- Avoid generic AI-generated landing page patterns.
- Avoid repetitive card grids.
- Avoid excessive gradients and glassmorphism.
- Avoid unnecessary animations.
- Use intentional typography and spacing.
- Create distinctive layouts for each section.
- Prioritize visual hierarchy and composition.
- Do not invent organizational content.
- Use authentic imagery supplied by the project owner.

## Coding Rules
- Follow the existing project structure.
- Keep HTML, CSS and JavaScript modular.
- Avoid duplicated code.
- Use reusable styles and CSS variables.
- Ensure responsive design.
- Test interactions and browser compatibility.
- Do not introduce unnecessary dependencies.

## Workflow
1. Analyze the PRD.
2. Inspect the existing project.
3. Plan the design system.
4. Build the homepage.
5. Test responsive layouts.
6. Review and refine visual quality.
7. Only declare completion after testing.

## Repository Architecture
- Existing Phase 1 static website remains at repository root.
- Keep `index.html`, `pages/`, `assets/`, `css/`, `js/`, `.vscode/`, and root `package.json` unchanged unless explicitly approved.
- Phase 2 Next.js work belongs in `next-app/` with independent dependencies and configuration.
- `PRD-2.md` is the primary reference for Phase 2.
- Do not modify Netlify, DNS, or production deployment configuration without approval.
- Do not implement Phase 3 organization management features.
