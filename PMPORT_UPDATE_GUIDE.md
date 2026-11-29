# PMPORT update guide

## Run and build

Use Node.js 20.19+ or 22.12+ (Angular 20 requirements).

1. Extract the ZIP.
2. Open a terminal in `pmport-main`.
3. Run `npm ci`.
4. Run `npm start` for local development, or `npm run build` for production.
5. Production browser files are in `dist/portfolio/browser`.

This package preserves the existing Vercel configuration, GitHub deployment workflow, contact API and member integration. Deployment does not happen when you extract the ZIP. Keep any existing environment settings when updating your repository.

## Navigation and existing content

Home is the PMPORT landing page. About PMPORT introduces the platform. Portfolio expands to About Alamgir, All selected work, Course Work, Professional Work, Education and Credentials.

The original `/about`, `/education`, `/portfolio`, `/credentials`, `/media`, `/events`, `/resources`, `/pm-tools`, `/pm-faciliter`, `/contact`, `/login` and member routes remain available.

- Sidebar: `src/app/app.component.ts` and `app.component.html`.
- Original images, YouTube IDs and JSON content remain unchanged.
- Course Work currently displays the data/analysis, systems development and academic portfolio areas. Professional Work displays the project/program/change leadership area. Adjust the area filter if you add a different classification later.

## Rotating Home banner

Edit `public/data/home-slides.json` to add or change slides. Fields: `id`, `label`, `title`, `description`, `image`, `alt`, `path`, `action`, `published`, and optional `layout` (`portrait` puts a square photo on the right). The slides are built into the page, so changes appear after the next deploy.

Slides follow the order in the file. Set `published` to false to hide a slide. Use a valid image in `public/` and an existing internal route. The banner rotates every 7 seconds and pauses on hover, focus and hidden tabs. Arrows, dots, pause/play and mobile swiping are supported. Reduced-motion visitors start with rotation paused.

## Facebook and LinkedIn posts (Events page)

Edit `public/data/social-posts.json`. Each item needs `id` (unique, no spaces), `platform` (`linkedin` or `facebook`), `title`, `url` and `priority` (lower shows first). Optional: `description`, `date`, `published` (false hides it), `height` (embed height in pixels) and `embedUrl`.

- **LinkedIn post:** on the post, open the **…** menu → **Copy link to post**, and paste it as `url`. If a post doesn't display, use **…** → **Embed this post** and paste the whole embed code (or its `src` address) as `embedUrl`.
- **Facebook post or video:** open the post's date/time link and paste the address as `url`. The post must be **Public**.
- **Facebook or LinkedIn event:** paste the event link as `url`. Events can't be embedded, so they show as a card with an "Open on Facebook/LinkedIn" button.

The section appears under the event cards. It moves to the next post every 30 seconds, pauses while the pointer or keyboard focus is on a post, and stops rotating once a visitor picks a post.

## Search and sharing (SEO)

Every public page's Google title, description and LinkedIn/Facebook preview image are set in `src/app/core/seo/seo-pages.json`. Preview images are 1200×630 JPGs in `public/og/`. When you add a new page, add one entry to that file: the build (`scripts/seo-pages.mjs`) then creates the page's search-friendly HTML and adds it to `sitemap.xml` automatically. The sitemap's `lastmod` date comes from the entry's optional `updated` field (YYYY-MM-DD), or `published` if there is no `updated`. When you make a real change to a page, set `updated` to that day's date. Pages with neither date are listed without one.

## Knowledge Lake

Existing books and articles are still loaded from `public/data/resources.json`. The featured Canada article is at `/resources/future-project-management-canada`. Its full text and reference links are in `src/app/pages/article/article.component.ts`. The exact selected illustration is `public/future-project-management-canada.webp`.

## Project artifacts

Artifacts Lab (the /pm-tools page) includes 22 templates: the original Gantt, RACI, RAID, stakeholder register, WBS and EVM tools, plus charter, business case, scope, milestones, communications, budget, change requests, status, actions, decisions, backlog, user stories, traceability, lessons learned, closure and benefits tracking.

Visitors can edit, add, reorder and delete rows; add and remove columns; save per tool in browser storage; download/import editable JSON; and export real `.xlsx` workbooks or PDF reports. Save before switching tools. Leaving a page with unsaved changes requests confirmation. Browser data is local to the device; there is no account synchronization for these tools.

Template definitions are in `src/app/pages/pm-tools/pm-tools.component.ts`. Example data is illustrative.

## Diagram Studio

Route: `/pm-tools/diagram-studio`.

- Templates: blank, context, DFD overview, DFD decomposition, process, swimlane process, WBS, organization chart and stakeholder map.
- Add shapes and text, drag and snap to grid, edit label/colour/size/position, duplicate/delete, connect nodes, edit/delete connectors, undo/redo and zoom.
- Save/open one current diagram on the device or keep multiple editable JSON files.
- Export PNG, JPG or PDF. Export omits grid and selection outlines and includes the full canvas.
- Drawing notation is a starting point; there is no automatic DFD balancing or semantic validation.
- DFD naming varies between courses: adjust labels to your instructor's convention.

## PERT / CPM

Route: `/pm-tools/pert-cpm`.

Use unique activity IDs and comma-separated predecessor IDs. Choose CPM fixed durations or PERT three-point estimates. The calculator checks duplicate/missing IDs, invalid estimates and circular dependencies; computes forward/backward passes, ES/EF/LS/LF, total float, project duration and critical paths; and generates an activity-on-node network.

Assumptions: finish-to-start, zero lag, unlimited resources, consistent time units, time starts at zero, no working-day calendar. Multiple critical paths are supported; the display lists up to 200 paths. PERT uses expected durations and reports per-activity variance; it does not calculate a full probabilistic completion-date distribution.

Network exports: PNG/JPG/PDF. Calculation exports: XLSX/PDF. Editable schedules: JSON and browser save/open.

## Verification

The production build compiles the Angular templates and TypeScript. Independent schedule checks cover branching, multiple critical paths, disconnected endpoints, zero duration, PERT variance and error cases. Browser checks also passed for carousel controls, artifact save/reload, custom fields, all public routes, mobile navigation and page width. Exported PNG/JPG/PDF/XLSX files were opened and checked for valid content. No page runtime errors were observed in these checks. Run `npm run test:schedule`; the checks are in `tests/schedule.test.cjs`.

All 18 original public assets and data files, including pictures, portfolio repository URLs and YouTube IDs, were checked byte-for-byte against the uploaded ZIP. The credential component was also checked unchanged.

The event display recovers a title from a nonstandard title key in the original events JSON without changing that file. Draft example event cards are excluded from the Home feature area.

## DataLab (/pm-datalab)

- Pages live in `src/app/pages/datalab/`. All five modules use one fictional dataset in `datalab-data.ts`. The same data is also in `public/datalab/*.csv` and in the practice workbook `public/datalab/pm-datalab-practice.xlsx`. If you change the data, update all three.
- Exercises:
  - SQL: `sql-lab-data.ts`
  - Excel: `excel-lab-data.ts`
  - DAX: `dax-data.ts`
  - Python: `python-lab-data.ts`
- Each exercise has a model solution. A learner's answer counts as correct when it gives the same result as the model solution.
- The SQL lab (sql.js) and the Python lab (Pyodide) load from cdn.jsdelivr.net when a visitor uses them.
- The Excel lab uses its own formula engine (`excel-engine.ts`), so nothing extra is downloaded.
- Progress is saved in the visitor's browser only (localStorage).

## Calculators (/pm-calculators) and Glossary (/pm-glossary)

- **Calculators:** each one is its own component in `src/app/pages/calculators/`. All the maths is in `calc-math.ts`. To add a calculator:
  - add it to `CALCULATORS` in `calc-shared.ts`;
  - add a route in `app.routes.ts`;
  - add an entry in `seo-pages.json`;
  - add a line in `articleSources` in `scripts/seo-pages.mjs`.
- **Glossary:** every term is in `src/app/pages/glossary/glossary-data.json` (term, slug, category, definition, example, related slugs).
  - Each term automatically gets its own page at `/pm-glossary/<slug>`, its own search title and description, structured data, and a sitemap entry. No other changes are needed.
  - Keep `related` pointing at slugs that exist.

## Playground (/pm-playground)
- Model (all the maths): `src/app/pages/playground/playground-model.ts`. Change effect sizes there (onboarding `RAMP`, meeting/WIP/testing factors, defect fix cost, overtime fatigue).
- Challenges: the `CHALLENGES` array in the same file. Each has starting `params`, a `goal` text and a `check()` rule. After changing a challenge, make sure it fails with its starting settings and passes with the fix described in its `hint`.
- Page and charts: `src/app/pages/playground/playground.component.ts`.
- Search-engine text for the page: `customHtml['pm-playground']` in `scripts/seo-pages.mjs`; title and description in `src/app/core/seo/seo-pages.json`.
- Shareable links: `?challenge=<id>` or the settings as query parameters (see `toQuery`/`fromQuery`).
- Playgrounds 2–5 (Kanban flow, risk and reserve, change adoption, technical debt) live in `src/app/pages/playground/sims/` (one file each; shared types in `sim-engine.ts`). Each file holds the model, its controls (`setup`, `levers`, `disturbances`), charts, challenges and principle cards. `sim-panel.component.ts` draws any of them, so a new playground is one new file plus one entry in `sims` in `playground.component.ts`.
- After changing a model or a challenge, check that each challenge fails with its starting settings and passes with the fix in its hint (runs use a fixed seed, so results are repeatable).

## Module names (October 2026)
- Module names no longer start with "PM": Artifacts Lab, Faciliter, JOBS Prep, Media, Events & Gallery, Knowledge Lake, LearningLink, DataLab, Playground, Calculators, Glossary. PM HandAid is now **NotePad**.
- Web addresses did not change (for example NotePad is still /pm-handaid), so links and Google indexing keep working. Search-engine titles keep descriptive words such as "Project Management" in `src/app/core/seo/seo-pages.json`.

## Exam Faciliter: certifications and exam simulators (/pm-faciliter)

- **Navigation:** "Exam Faciliter" is a parent item in the sidebar with children PMP, CAPM, ECBA, CBAP and ITIL 5 Foundation (`navigation` in `src/app/app.component.ts`). The Exam Faciliter page lists the certifications; each card opens that certification's own simulator page, with a smaller link to its exam guide. Training modules and the practice bank sit below under "More practice".

- **Certifications:** PMP, CAPM, ECBA, CBAP and ITIL 5 Foundation. Each has an overview page (`/pm-faciliter/<id>`, ITIL is `/pm-faciliter/itil-foundation`) and an exam simulator (`/pm-faciliter/<id>-exam-simulator`). Overview text (facts, outline, eligibility, study plan, FAQ) lives in `src/app/pages/pm-faciliter/certifications.json`.
- **One simulator for all:** `src/app/pages/pmp-exam/` holds the shared engine (`exam-engine.ts`), the shared page (`exam-simulator.base.ts`, `pmp-exam.component.html/.css`) and one small component per certification. Everything that differs (timing, breaks, sections, domains and weights, tasks, page text, rating cut-offs) is in `programs/<cert>-program.ts`.
- **Question banks:** `banks/<cert>/` (CAPM, ECBA, CBAP, ITIL) use the compact format in `banks/authoring.ts`: `[task, stem, options, answer, explanation, reference, approach?]`. Write the correct option first; the simulator shuffles options. Matching items use `[task, stem, [[left, choiceIndex]...], choices, explanation, reference]`. CBAP case studies use `caseQs` with `[domain, item]` pairs and case ids that are unique across exams (for example `CB3-A`). PMP questions stay in `questions/`.
- **Counts:** CAPM 5 × 150, ECBA 5 × 50, CBAP 5 × 120 (3 cases × 4 questions per exam), ITIL 5 × 40. Keep per-domain counts close to the weights in the program file.
- **Adding a question or exam:** add items to the right domain array, keep question ids stable (they are generated from position, so add new items at the end of a domain array to avoid renumbering saved attempts), and add a new exam to `banks/<cert>/index.ts`.
- **Writing good items:** make wrong options plausible and about the same length as the correct one, so the longest option is not a giveaway. All questions are original; do not copy or credit other prep sites.
- **Saved attempts:** each certification stores progress in the browser under its own key prefix (`store` in the program file). Attempts that refer to removed question ids are ignored.

## Site navigation (October 2026)

- The sidebar is grouped by what visitors want to do: **Exam Prep, Learn, Practice, Tools, Career**, then **About PMPORT** and **About Alamgir** at the bottom. All groups start collapsed; the group of the current page is shown in white.
- Groups, labels and order live in one file: `src/app/core/navigation.ts`. Menu labels use plain words ("Articles", "Videos", "Templates & diagrams"); page headings keep the PMPORT brand names (Knowledge Lake, DataLab, Artifacts Lab) in their small eyebrow line.
- The "you are here" trail above each page (Home › group › page) is built from the same file, so a new page only needs a menu entry (or to sit under an existing menu address) to get a correct trail.
- The Home page "Start here" cards (four goals) are in `goals` in `src/app/pages/home/home.component.ts`.
- Addresses did not change, so Google indexing is unaffected.

## Chart Lab (/pm-playground/chart-lab)

- Twelve charts with demo project data, sliders, "Try a scenario" presets, a live data story (headline, three points, "So what?") and a four-part guide (what it is, when to use it, how to read it, common mistakes).
- Everything lives in `src/app/pages/playground/chart-lab/`: `chart-lab-model.ts` holds each chart's text, sliders and presets (`CHARTS`) and one builder function per chart that turns slider values into SVG shapes and the story. `chart-lab.component.ts` draws whatever shapes a builder returns.
- To add a chart: add an entry to `CHARTS`, write a builder that returns `{shapes, legend, caption, story}`, and add it to the `build()` switch. Shape colours are CSS classes (`s1`–`s6`, `ln1`, `dot1` and so on) defined in the component styles.
- A chart can be linked directly with `?chart=<id>`, for example `/pm-playground/chart-lab?chart=burndown`.

## Artifacts Lab by role and delivery approach

- Three pages share one component: **/pm-tools** (project managers), **/pm-tools/ba** (business analysts) and **/pm-tools/teams** (delivery teams and developers). The route's `role` data picks the page.
- `src/app/pages/pm-tools/artifact-catalog.ts` holds the page text, the categories on each page (which templates, in which order), the delivery approaches each template suits (`TOOL_APPROACHES`: predictive, agile, kanban, hybrid) and the newer templates (`NEW_TOOLS`). The original 22 templates are still in `pm-tools.component.ts`.
- To add a template: add it with `tpl()` in `NEW_TOOLS`, put its id in a category on the right role page, tag its approaches, and (optionally) give it a board preview in `BOARDS`. Then update the crawler list `ARTIFACT_LISTS` in `scripts/seo-pages.mjs`.
- Saved work is stored per template id in the browser, so moving a template to a different page keeps visitors' saved data.

## Daily practice (/daily-practice)

- Page: `src/app/pages/daily-practice/daily-practice.component.ts`. Five questions a day plus a glossary term of the day.
- Questions come from the exam simulator banks (stand-alone, single-answer questions only; no case studies or exhibits). New questions added to a bank appear automatically.
- Tracks: Mixed (2 PM, 2 BA, 1 ITIL), Project management (PMP + CAPM), Business analysis (ECBA + CBAP), IT service management (ITIL). To change the mix, edit `PLAN` in the component.
- Everyone gets the same set on the same day (chosen from the visitor's local date). The streak and answers are saved in the browser (`pmport-daily-practice-v1`).
- Analytics events: `daily_practice_start`, `daily_practice_complete` (track, score, streak). Mark `daily_practice_complete` as a Key event in GA4.

## Learning journeys, points, streak and badges (/journeys, /my-progress)

- Journeys live in `src/app/pages/journeys/journeys-data.json` (also read by `scripts/seo-pages.mjs` for search text). Each step: `kind` (learn, try, prove, use), `title`, `text`, `path`, `xp`, and `done` = how it ticks itself:
  - `{"event":"visit","match":"/pm-glossary/kanban"}` when the page is opened
  - `{"event":"article_complete","match":"<article slug>"}` when the reader reaches the end
  - `{"event":"tool_use","match":"/pm-calculators/..."}` when the tool is used
  - `{"event":"simulator_complete","match":"\"exam\":\"PMP\",\"mode\":\"full\""}` when an exam set is finished
  - `{"event":"daily_practice_complete"}` when daily practice is finished
  Visitors can also tick any step with "I've done this". For a new journey, also add `journeys/<id>` to `seo-pages.json`.
- Points, levels, streak (with up to 2 streak freezes, one earned per 7-day streak) and 14 badges are in `src/app/core/progress/progress.service.ts`. Points come from the same events sent to Google Analytics, so new tools that send `tool_use` earn points automatically.
- Everything is saved in the visitor's browser (`pmport-progress-v1`); no account is needed. The points chip in the top bar appears after the first points are earned.

## Risk management module: PMI-RMP (November 2026)

- **Pages:** overview and study plan at `/pm-faciliter/rmp`, simulator at `/pm-faciliter/rmp-exam-simulator`. Sidebar: Exam Prep → "PMI-RMP (risk management)".
- **Overview text** (facts, five domains, eligibility, six-week plan, key formulas in the FAQ) is the `rmp` entry in `src/app/pages/pm-faciliter/certifications.json`.
- **Simulator settings** (115 questions, 15 unscored pretest, 150 minutes, domain weights 22/23/23/13/19, tasks, disclaimer) are in `src/app/pages/pmp-exam/programs/rmp-program.ts`.
- **Questions:** `src/app/pages/pmp-exam/banks/rmp/exam1.ts`–`exam5.ts`, 115 each (planning 25, identification 27, analysis 26, response 15, monitoring 22). Same compact format as the other banks. To add another exam, copy a file, change the id prefix (`R6S`, `R6I`, ...) and add it to `banks/rmp/index.ts`.
- **Legal:** every question and explanation is original PMPORT content. Nothing is copied from PMI's standards, the PMBOK® Guide or real exam items, no PMI logos are used, and both pages carry a non-affiliation notice.
- **Search pages:** `seo-pages.json` has both pages; sample questions are generated with `npm run seo:samples`. Hero image: `public/rmp-exam-simulator.webp`.

## Change management: CCMP simulator and study guide (November 2026)

- **Pages:** `/pm-faciliter/ccmp` (overview), `/pm-faciliter/ccmp-exam-simulator` (two full mocks) and `/resources/change-management-study-guide` (ACMP process groups, Prosci's ADKAR®, Kotter, Lewin, Bridges, 6-week plan). Menu links sit under **Exam Prep**.
- **Simulator:** program in `src/app/pages/pmp-exam/programs/ccmp-program.ts`; questions in `banks/ccmp/` (exam 1 and 2, each split into `a` = foundations/evaluate/formulate and `b` = develop/execute/complete). 2 × 150 questions, 3 hours, weights foundations 10, evaluate 20, formulate 20, develop 15, execute 25, complete 10. These are PMPORT study weights, not ACMP's official figures. To add a third exam, copy `exam2*.ts`, use the prefix `M3`, add it to `banks/ccmp/index.ts`, and change `mocks` in `certifications.json` and the counts in the text.
- **Overview text:** the `ccmp` entry in `certifications.json` (`mocks` sets the "Two full-length mock exams" wording; other certifications default to "Five").
- **Legal:** all questions and explanations are original. Models are described in PMPORT's own words and credited (ADKAR® to Prosci, the 8 steps to Kotter Inc., transition to William Bridges). Keep the trademark and non-affiliation notes on the overview, simulator and guide. Do not use ACMP or Prosci logos.
- After changing the bank, run `npm run seo:samples` to refresh the sample questions shown to search engines.

## Power BI module: PL-300 (November 2026)

- **Pages:** overview and study plan at `/pm-faciliter/pl300`, simulator at `/pm-faciliter/pl300-exam-simulator`. Sidebar: Exam Prep → "Power BI (PL-300)". The DAX lab (`/pm-datalab/power-bi-dax`) links to the simulator as its next step.
- **Overview text** (facts, four skill areas, six-week plan, FAQ) is the `pl300` entry in `src/app/pages/pm-faciliter/certifications.json` (`mocks: "Twenty"`).
- **Simulator settings** (50 questions, 100 minutes, four skill areas weighted 25 each, skills list, Microsoft disclaimer) are in `src/app/pages/pmp-exam/programs/pl300-program.ts`.
- **Questions:** 1,000 in `src/app/pages/pmp-exam/banks/pl300/`, 250 per skill area: `prepare1–5.ts`, `model1–5.ts`, `visualize1–5.ts`, `manage1–5.ts` (45 each) and `cases1–4.ts` (20 case studies × 5 questions). `index.ts` deals them into 20 mocks of 45 independent questions plus one case study each. Items use compact tuples, explained at the top of `authoring.ts`: a plain tuple is single choice (an array answer makes it multiple answer), `'Y'` is a Yes/No series, `'O'` ordering, `'B'` drop-down code blanks, `'H'` hotspot, `'X'` exhibit question and `'M'` matching. Exhibits (model diagrams and tables) are in `src/app/pages/pmp-exam/exam-graphics-pl300.ts`.
- **New question types** (`order`, `yesno`, `blanks`, plus `code` on any question) are handled in `exam-types.ts`, `exam-engine.ts`, `exam-simulator.base.ts` and the shared `pmp-exam.component.html`, so any other exam can use them. Practice mode has a **Show answer** button that reveals the answer and explanation on request.
- **Legal:** every question and explanation is original PMPORT content written to Microsoft's public skills measured, not copied from Microsoft exams or dump sites. No Microsoft logos are used; both pages carry the Microsoft trademark and non-affiliation note.
- **Search pages:** `seo-pages.json` has both pages and `page-faq.json` has the simulator FAQ. Run `npm run seo:samples` after changing the bank. Hero image: `public/pl300-exam-simulator.webp`.

## Career section: jobs, salary guide and career paths (November 2026)

- **Pages:** `/career` (hub), `/career/pm-ba-jobs` (job board), `/career/salary-guide` and `/career/paths`. Sidebar: Career → Career hub, PM & BA jobs, Salary guide, Career paths, Interview prep, Events & gallery. All Career pages share the tab bar in `src/app/pages/career/career-nav.component.ts`.
- **Jobs:** edit `src/app/pages/career/jobs.json`. Each job needs `title`, `company`, `location`, `mode` (Remote, Hybrid or On-site), `type`, `track` (`pm`, `program`, `pmo` or `ba`), `pay` (copied as posted, with currency, or empty), `experience`, `posted`, `checked` and `apply`.
  - `apply` must be the employer's own posting (their careers site, or their Workday, Greenhouse, Lever or Ashby page). Do not link to LinkedIn, Indeed, job aggregators or recruiters.
  - `checked` is the date someone confirmed the posting was still open. A job disappears 30 days after that date (`FRESH_DAYS` in `career-data.ts`). To keep a job listed, re-open its link and update `checked`; remove jobs that have closed. Search pages are built at deploy time, so redeploy after refreshing.
- **Salaries:** `src/app/pages/career/salaries.json` holds Job Bank hourly wages (low, median, high) for each role and province, with the NOC code, data period and source page. Job Bank updates wages about once a year (usually November): re-copy each row from the role's `source` page and change `retrieved`. Yearly figures are hourly × 1,950 hours. Update the numbers quoted in the `career/salary-guide` entry of `page-faq.json` too.
- **Career paths:** `src/app/pages/career/career-paths.json` (three tracks; each step has the role, what it does, skills, a certification link, practice links and the `salary` role id to show).
