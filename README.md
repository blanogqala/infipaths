# InfiPaths V3 — frontend demo

See [V3 release notes and deployment instructions](docs/V3_RELEASE.md) for the current changes, testing limitations and production dependencies. The following documentation describes the original prototype and may contain legacy labels.

# InfiPaths V2 — React frontend

A revision of V1 using the uploaded monochrome Explorer prototype as the learner navigation blueprint. React + TypeScript + Vite + React Router + Lucide + CSS. No backend is implemented.

## Start

```sh
npm install
npm run dev
```

Open the Vite URL (usually http://localhost:5173). For production build: `npm run build`.

## Demo walkthrough

1. Landing → Explore InfiPaths → `/login`. Select Learner, School or Admin. Click **Preview [role] portal · no credentials** to inspect each. The login form is a simulation; passwords are not saved or verified. Do not enter real personal details. This prototype has one local learner profile and one sample school roster per browser, not a multi-user database.
2. To test registration, use a fresh browser profile or private window. Select Create a learner account, enter fictional details, complete discovery. The profile is stored locally; later visits to the learner workspace skip discovery. Edit the questionnaire intentionally via the profile page. Sign out in the header to switch roles.
3. Grade 9: choose high school + Grade 9; dashboard shows a subject-choice prompt. My Future → Subject planner / Roadmap. Select a career and use “Set as my goal & view roadmap”. Subject prompts are illustrative and not official requirements. No live AI, eligibility calculation or transcript analysis.
4. Partner with us → enter fictional school enquiry → submit. Sign in to Admin preview → approve → Prepare school access. This creates a local school reference and staff contact, not actual credentials. School preview is a separate sample roster; it is not yet scoped to each approved school. The school portal can create demo learner invitations, view engagement, estimate package price, release learners and manage local announcements.
5. Four learner tabs: AI Mentor, My Future, My Journey, Opportunities. Logo / Dashboard link returns home, profile and bell are in the header. Floating dock above on desktop, below on mobile.

## Three levels

- Level 1 Explorer: Grades 8–12, with current grade as a separate attribute.
- Level 2 Specialist: University / university of technology / college / TVET.
- Level 3 Innovator: Graduates and independent adults.

Existing V1 stage values are mapped to Level 1 in the provider. Old progress keys remain in browser storage but V2 uses new grade-specific milestone keys to avoid treating different grade goals as equivalent. No migration of old milestone completion to new tasks has been assumed.

## Structure

See `docs/PROJECT_STRUCTURE.md`, `docs/PAGE_MAP.md`, `docs/PRODUCTION_ROADMAP.md` and `docs/RESEARCH_AND_SAFETY.md`.

## Validation and limitations

40 TS/TSX files passed syntax parsing with the installed TypeScript parser. A small isolated test checks grade-specific roadmap and stage mappings. Full dependency installation, type-checking, Vite build and interactive browser testing are unverified: dependencies were missing and the offline npm cache did not contain them. This is not a deployable authentication implementation. All route guards and data use browser storage and can be modified by the browser user. No real account isolation, email, school-specific data, document parsing, billing, AI, or POPIA consent workflow is connected. The artwork in `public/images` is generated and optimized as WebP. The code—not any visual mockup—is authoritative for the three levels.
