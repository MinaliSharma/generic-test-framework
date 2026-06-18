# generic-test-framework

A modular, reusable test automation framework supporting UI, API,
functional, load, and responsive testing across multiple projects via
pluggable adapters.

## Design philosophy

This framework has **two ways to run tests, and they are not equal**:

| | Structured run (`run-tests.yml`) | AI-prompt run (`ai-test-runner.yml`) |
|---|---|---|
| Status | **Primary / core path** | Optional convenience layer |
| Input | Dropdowns: app, module, env, test type | Free-text prompt |
| Behavior | Deterministic — same input, same test, every time | Non-deterministic — AI-generated, may vary |
| Dependency | None (no AI, no API cost) | Needs an AI API key |
| Use for | Daily regression, CI, anything teams rely on | Drafting a new test quickly, prototyping |
| Output | Runs an existing, reviewed test | Generates code into `tests/generated/` for **manual review** before it's trusted |

**Why this matters for a framework meant to be used globally:** any team
adopting this should be able to trust it without needing AI at all. The
structured path has zero AI dependency, zero per-run cost, and the same
input always produces the same result — that's what makes a framework
adoptable across teams who may not even want the AI layer. The AI path
is there to make life easier, not to be the foundation.

## Structure

```
generic-test-framework/
  playwright.config.ts          → shared engine settings (core)
  core/
    types.ts                     → contract every project's config must follow
    base.ts                      → shared fixture that injects project config
  tests/
    qsc/
      qsc.config.ts               → QSC adapter
      login.spec.ts                 → QSC test, tagged @UI
    _template/                    → copy this to start a new adapter
      _template.config.ts
      _template.spec.ts
    generated/                    → AI-generated drafts land here (review before trusting)
  scripts/
    generate-test-from-prompt.js  → where the AI generation logic goes
  .github/workflows/
    run-tests.yml                  → PRIMARY: structured, deterministic runs
    ai-test-runner.yml             → OPTIONAL: prompt-based draft generation
```

`core/` never imports anything from `tests/<project>/` — that's what
keeps it generic. Each project only imports from `core/`.

## One-time local setup

```bash
npm install
npx playwright install
```

## Running locally

```bash
npm test                              # everything
npx playwright test tests/qsc --grep @UI   # a specific project + type
npm run report                        # opens the HTML report
```

## Running from GitHub (no local setup needed)

Go to the **Actions** tab in this repo:

- **"Run Tests"** — pick app / module / env / test type from dropdowns. This is what you'll use day to day.
- **"AI Test Runner"** — type a prompt describing a test you want drafted. Review the output in `tests/generated/` before moving it anywhere permanent.

## Adding a new project (adapter)

1. Copy `tests/_template/` to `tests/<your-project-name>/`.
2. Rename the files, fill in your config (must match `ProjectConfig` in `core/types.ts`).
3. Tag your test titles with `@UI`, `@API`, `@Functional`, `@Load`, or `@Responsive`.
4. Add your folder name to the `app` dropdown options in `.github/workflows/run-tests.yml`.
5. Run it — if it works without touching `core/`, that's the proof the framework is actually generic.

## Known limitations / next steps

- The `app` dropdown in `run-tests.yml` is a static list — for now, a new
  adapter folder needs to be added there manually. A future improvement
  is generating that list dynamically.
- `module` is currently informational only (not filtered on) — add
  stricter filtering once a project has multiple modules worth separating.
- AI generation logic in `scripts/generate-test-from-prompt.js` is a stub
  — plug in the actual API call when ready.
