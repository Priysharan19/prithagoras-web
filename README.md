# Prithagoras

**Independent Australian HSC mathematics resources and a private practice workspace.**

[Live website](https://priysharan19.github.io/prithagoras-web/) · [Exam Desk](https://priysharan19.github.io/prithagoras-web/desk.html) · [Publishing studio](https://priysharan19.github.io/prithagoras-web/studio.html)

Prithagoras is a separate Australian education project, **not** Pri Learning (the India-focused learning app). It is not affiliated with NESA or any NSW school.

## The product

- **Public resource library:** actual published papers, solutions and notes pulled from `resources.json`; live search, type filters and saved bookmarks. The current library item is an external paper; it is not represented as a first-party question bank.
- **Original practice set:** 24 selective, first-party Mathematics Advanced questions across 12 topic-note groupings, with annotated worked solutions and self-review. Learners can start a short topic session, move through its finite question sequence at their own pace, and resume their saved position after reload. Responses and session position stay on-device; nothing is checked, scored, or treated as mastery. The set does not generate unlimited questions and is not a complete course or an NESA-endorsed resource.
- **Keyboard command search:** `/` or `Cmd/Ctrl+K` searches resources and navigates to pages. Arrow keys and Enter work inside the command dialog.
- **Resource detail links:** `?resource=<id>` opens a shareable detail view with the source document and an Exam Desk link for examinations.
- **Exam Desk:** `desk.html?resource=<id>` reads exact exam configuration from the catalogue. Separate reading/working timers, pause/resume, question navigator, completed/flagged statuses, private per-question notes, progress tracking and JSON export.
- **Local privacy:** saved papers, notes, session progress and practice answers are stored in the browser on the student's own device. No third-party analytics, student accounts, remote submissions or automated mark assignment.
- **Publishing studio:** `studio.html` validates resource metadata and generates a version-controlled `resources.json` package for an authorised editor to commit. For exams, it includes actual reading/working minutes and question-section boundaries.

All public pages are dependency-free HTML, CSS and JavaScript. Practice question content and timer/session logic are isolated in `practice-core.mjs` and `session-core.mjs` so they can be unit tested.

## Connecting the site to the Prithagoras app (off by default)

`config.js` holds one setting, `window.APP_ORIGIN`. While it is `""` (the shipped value) the site is exactly what it always was: the catalogue is `resources.json`, there is no sign-in link, and the site contacts no other origin.

Set it to the app's https origin (no path, for example `"https://app.example"`) to turn on three things together:

- a **Sign in** link in the header that opens the app;
- the Exam Desk's note that notes stay in this browser until the student chooses to add them to their Prithagoras account, with a link to the app's `/desk/import`;
- the **catalogue from the platform**: the library reads `GET <APP_ORIGIN>/v1/public/resources` (no cookies, no credentials). The platform serves it only when its operator has set `PRI_PUBLIC_CATALOGUE=on` and listed this site's origin in `PRI_PUBLIC_CATALOGUE_ORIGINS`.

`resources.json` stays the fallback: if the platform is unreachable, answers with an error, or sends something that is not the expected shape, the site shows `resources.json` and never an empty library. Platform items that the committed file does not also hold are listed and linked but get no Exam Desk button, because the desk reads its exam configuration from `resources.json`. Publishing through the studio is unchanged.

## Publishing a paper (GitHub permissions required)

1. Open the [publishing studio](https://priysharan19.github.io/prithagoras-web/studio.html). Enter title, year, subject, description, marks and question count. For examinations enter reading and working minutes, and the number of multiple-choice questions (if any).
2. Enter a public HTTPS file link **or** choose a local PDF. Selecting a file does **not** upload it.
3. Generate the publication package. The studio validates the metadata and produces the complete updated `resources.json`.
4. If a PDF was selected, upload it through the repository's [`materials/` folder](https://github.com/Priysharan19/prithagoras-web/upload/main/materials). This is a GitHub operation under your authenticated account, not the public website.
5. Commit the generated JSON in [`resources.json`](https://github.com/Priysharan19/prithagoras-web/edit/main/resources.json). GitHub Pages publishes it when the deployment succeeds.

**Concurrency:** Reload the studio before every new publication. A package generated from an older catalogue might overwrite a newer editor's resource if manually committed without review. Git history allows recovery.

**PDF integrity:** Ensure that the file in `materials/` matches the metadata and has the correct rights and academic review. Publication checks reject missing hosted PDFs.

**No direct authenticated uploads:** This is not yet a one-click online CMS. It deliberately does not ask visitors to paste GitHub personal access tokens into a public site. Future instant publishing requires an authenticated server-side GitHub integration or managed CMS.

## Exam Desk behaviour

The first linked examination is the 2027 HSC Mathematics Advanced 100-mark practice paper: 10 multiple-choice questions and 17 extended-response questions; a 10-minute reading session and 180-minute working session. This metadata represents the paper described in the linked resource; it must be updated if the source document changes.

When a student opens the desk:

- The timer starts only on explicit action. Reading time ending stops at a **Ready to work** state; it does not automatically start working time.
- Running countdowns use a deadline based on the device clock, not `setInterval` increments. Reloading or hiding the browser tab cannot slow the clock.
- Paused countdowns retain remaining time. Starting a new attempt requires explicit Reset confirmation.
- Question statuses (done, flagged, untouched) and notes are saved separately for each resource using a versioned localStorage key.
- Export downloads a local JSON attempt record. It is **not** a grading result.
- Keyboard shortcuts: Left/Right to change questions, D to mark done, F to flag, N to focus notes, ? for help (when not typing).

The Exam Desk does not invent question text or marking data for external examinations. Students open the actual PDF or external paper alongside the workspace.

The separate [Practice set](practice.html) contains 24 selective first-party questions across 12 topic-note groupings, including sequences and series, functions, trigonometric applications, probability, financial mathematics and calculus, with annotated worked solutions and self-review. Each item carries an internal stable id/family id, paraphrased objective, course-version tag, solution routes, answer contract, provenance/rights state, and staged-practice-only admission state. Responses are stored only in local browser storage for self-review; the static site does not check answers or assign marks. The content is not a complete course or NESA-endorsed. Deterministic tests verify the mathematical results independently from the public interaction; they do not certify exam marking or question admission.

## File layout

```text
index.html               Public landing page, command search, library
styles.css               Brand and responsive public site
script.js                Search, bookmarks, resource details
practice.html            Selective original practice with worked-solution review
practice.css             Practice set layout and responsive styles
practice.js              On-device practice, topic-session navigation, and persistence
practice-core.mjs        Original questions, notes, and validated practice/session state
desk.html                Focused examination workspace
desk.css                 Desktop/tablet/mobile workspace UI
desk.js                  Student interaction, timer and local persistence
session-core.mjs         Pure, testable session state machine
studio.html              Editor/publication form
studio.css               Editorial workspace styling
studio.js                Validated publication package generator
resources.json           Published resource source of truth
materials/               PDF files in GitHub
tests/                   Resource, practice and session correctness tests
.github/workflows/       Pull-request and main-branch validation
```

## Local testing

```bash
node --check script.js
node --check desk.js
node --check practice.js
node --check practice-core.mjs
node --check session-core.mjs
node --check studio.js
node --test tests/*.test.mjs
python3 -m http.server 8341 --bind 127.0.0.1
```

Wait for Python to print `Serving HTTP on 127.0.0.1 port 8341`, then open `http://127.0.0.1:8341/` or `http://127.0.0.1:8341/practice.html`. Check the page is being served with `curl --fail http://127.0.0.1:8341/practice.html`. Stop the local server with Ctrl+C when finished. Do not use `file://`; browsers block loading `resources.json` via file URLs.

Desktop and mobile browser testing should cover: command search, saved filters, resource dialog and links, practice topic-session start/filter/navigation/resume after reload, response entry and reload persistence, annotated-solution reveal and self-review, mobile navigation, Exam Desk timer transitions, refresh/reload, per-question note isolation, export and the publication form. Test at 320, 390, 768 and 1440 pixels before a significant design release.

## Boundaries and release policy

- No fabricated resources, fake user counts or false syllabus certification.
- Do not present a school-specific Task 1 paper as an official whole-course HSC trial.
- Do not enable answer grading or HSC method marks without staged content admission, required independent Australian examiner certification, and an authenticated server-authoritative marking backend. Machine-verification tests do not satisfy examiner certification.
- The first external Bored of Studies file may still bear its old Pri Learning attribution. The resource disclaimer makes that provenance explicit until the PDF is updated.
- The project currently relies on GitHub Pages for free **public resources**, not payment or student accounts.
- Add an appropriate authenticated backend, privacy policy and hosting arrangements before introducing paid tutoring subscriptions or personal-data collection.
