# YFIT medication-category release QA

**Reviewed:** November 28, 2026, 15:34–15:37 UTC. **Workspace:** `/home/ubuntu/yfit-app-peptide`. **Base/HEAD during review:** `20cae3de9b8d9160618299a1f81fa2b79021258a`, branch `feature/medication-peptide-2026-11-28`.

## Verdict

**No medication implementation release blocker found in this offline review.** Web and phone release are already authorized; no further owner approval is required for this scope. Production schema readiness is a prerequisite to publication and must be established by the parent release task: this reviewer did not access a live database or verify its schema/cache. New saves explicitly include `category`, so publication without that column would fail saves rather than silently discard peptide choices.

The working tree changed concurrently: initial release metadata was Build 109; by 15:35 UTC, `public/version.json`, `public/updates/bundle.json` and the archive were modified to Build 110. This reviewer did **not** build, bump, package the real app, publish, or verify those concurrent artifacts. Do not run another ordinary bump solely because this report originally observed 109.

## Scope and data-safety findings

The initial application diff contains medication-category UI, shared categorization, medication logging statistics, provider grouping/printing/PDF and eight-locale labels, plus medication tests and one additive SQL migration. Go/analytics files remain identical to production base: `src/App.jsx`, `src/pages/GoPage.tsx`, `src/pages/LandingPage.tsx`, consent/boundary components and `src/lib/publicAnalytics.js`. The held Go repair is not included. Updater implementation, package/build configuration, Vercel configuration and Android workflow remain unchanged from base.

- `src/lib/medicationCategory.js` is shared by list, log/adherence, checker and provider report. A valid explicit category wins over the old flag; absent/NULL/invalid category falls back to **supplement only for `is_supplement === true`**, otherwise medication. New catalog/custom saves and edits write a coherent flag: true only for supplement, false for medication/peptide. Grouping is nonmutating and places each medication row once.
- Catalog and custom add paths, and edit, keep one parent row with up to 20 explicit ingredient names/literal strengths. Fixtures verify all 20 strengths survive category edits across medication, supplement and peptide; parent directions, frequency, selected weekdays and route remain intact. No dose conversion, ingredient inference, or category-dependent dosing is introduced. Existing weekly validation still requires days before saving a legacy unspecified weekly entry.
- List/log/checker/provider groups include peptides without hiding legacy NULL medication rows. Provider report retains the separate legacy `user_supplements` join. Screen/print and multipage in-memory PDF retain peptide details and 20 ingredients; ordinary groups stay together and oversized groups paginate safely.
- Interaction comparisons still consider all active categories and unsaved proposals through read-only catalog checks. Coverage/unresolved warnings remain; an empty result is not clinical clearance. Category changes invalidate the add form's previous comparison result.
- **No new hidden record writes, delete/rebuild path, bulk updates, history rewrite, storage clearing, RLS/permission changes or backfill were introduced.** Category persistence uses existing user add/edit handlers, scoped by the existing user/row filters. The existing log loader can insert only missing eligible current-day dose records on log load; this is preexisting logging behavior, not a pure read. Existing explicit dose toggles, discontinuation, safety-alert acknowledgement and provider add/delete actions are unchanged. Provider deletion is still a confirmed user action; it was not introduced by this feature.
- Category SQL is nullable/additive, no default, idempotent in fictional PGlite tests and type-guarded; it leaves old flags, 20 ingredients, weekdays and taken logs unchanged. The CHECK is `NOT VALID` (new writes constrained without validating historical rows). Never drop the column for an app rollback, because that would discard saved category choices.

## Exact offline results

| Suite | Passed | Failed | Skipped/cancelled |
|---|---:|---:|---:|
| Medication category/UI, ingredients, log service, migrations, schedule, existing UI, peptide log and provider/checker regressions | 104 | 0 | 0 |
| Updater core | 18 | 0 | 0 |
| Native update service | 5 | 0 | 0 |
| Version banner/checker | 12 | 0 | 0 |
| Fictional bundle packaging | 3 | 0 | 0 |
| Form/list/provider-print/PDF assertion groups | 11 | 0 | 0 |
| Auth-entry assertion checks | 8 | 0 | 0 |

**Final distinct total: 142 Node tests + 19 assertion checks/groups = 161 passing units.** Repeated diagnostic runs are not counted again. `bash -n scripts/create-update-bundle.sh` and scoped `git diff --check` also passed.

The first default `node --test` updater run was **37/38**, with only packaging's happy-path metadata guard failing. It reproduces under this terminal's colored Node-test child context: numeric `console.log` output captured by the shell contains ANSI escapes, causing `EXPECTED_BUILD` to become NaN although fictional source/built metadata both equal 109. No medication code or source change is involved. The **unmodified** four-file updater suite passed **38/38** with `NO_COLOR=1 FORCE_COLOR=0`; direct `node scripts/tests/update-bundle-packaging.test.mjs` passed **3/3**. This is an existing packaging/tool-environment caveat: use noncolored numeric output/environment for the parent's release command; do not mask a real metadata mismatch.

Commands used for the final checks:

```bash
NO_COLOR=1 FORCE_COLOR=0 node --test \
  scripts/tests/live-update-core.test.mjs \
  scripts/tests/live-update-service.test.mjs \
  scripts/tests/version-checker.test.mjs \
  scripts/tests/update-bundle-packaging.test.mjs

node --test \
  scripts/tests/medication-category.test.mjs \
  scripts/tests/medication-category-ui.test.mjs \
  scripts/tests/medication-ingredients.test.mjs \
  scripts/tests/medication-log-service.test.mjs \
  scripts/tests/medication-migrations.test.mjs \
  scripts/tests/medication-schedule.test.mjs \
  scripts/tests/medication-ui.test.mjs \
  scripts/tests/medication-peptide-log.test.mjs \
  scripts/tests/medication-peptide-report.test.mjs
node scripts/tests/medication-form-print-assertions.mjs
node scripts/test-auth-entry.mjs
```

Existing `node_modules` and `/home/ubuntu/.manus/yfit-medication/test-deps` were used. Test-local esbuild fixtures/cache and disposable `/tmp` packaging projects are not app/release builds; packaging tests substitute fictional npm output and never bump the repository's release. PGlite uses fictional in-memory records. Expected fictional failure-path console messages and React `act` deprecation warnings did not fail suites. No dependencies were installed.

## Release tooling and remaining caveats

Read `scripts/create-update-bundle.sh`, `docs/ANDROID_BUILD_109_2026-11-13.md`, `.github/workflows/android-build.yml`, and updater tests. The normal bundle script bumps once through `npm run build -- --mode capacitor`; `--rebuild-current NUMBER` requires matching current metadata and does not increment. It requires native-relative assets, validates compiled/source metadata, creates a fresh ZIP, excludes old updates/ZIPs/maps, validates CRC/root/unsafe paths and emits unique build ID plus SHA-256. The web build bypasses phone metadata bump. The AAB workflow is **manual-only**, bumps through its native build, then deliberately removes `dist/*` before Capacitor sync to use remote-host loading; it is not the live-update publication path and was not invoked.

Existing limitations remain: installed-phone/native ZIP execution and actual save/reload/physical print behavior are unverified here; older Build 108's broken local updater cannot be forced to update by archive publication alone, while the legacy-origin remote bootstrap depends on the installed configuration. A loaded Build badge is HTML evidence, not proof of native ZIP installation. Build 109/older clients display peptides as medications; older boolean-only edits cannot properly change explicit categories. Historical adherence groups follow the current joined medication category rather than an immutable category-at-dose snapshot, while persisted dose rows/denominators remain unchanged. Overall adherence retains the preexisting per-day average semantics. Catalog safety coverage, native Google callback/session transfer, jsPDF standard-font Unicode limitations, console-only provider/list load-error handling and cross-device missing-log concurrency remain outside this feature.

This was local/offline QA only: no network, browser, credentials, customer records, live database, live food-search tests, Git commit/push, deployment, native tooling or real release build was performed by this reviewer. The only intentional report artifact is this file.
