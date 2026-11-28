# YFIT medication categories — local preparation

**Superseding LIVE release status, November 28:** owner authorized web/Android publication at 10:33 EST and reported SQL success at 10:37:50. Production API zero-row category schema/cache verification passed at 15:38:03 UTC. Build 110 source/release commit `69bce0882b86a554a3a04df24174de43785dc91b` was normally pushed to GitHub main; both existing Vercel integrations succeeded. Independent live verification at 15:42:23 UTC passed both hosts' version/HTML/JS and exact 4,671,644-byte archive SHA-256/CRC/root110/native-relative paths/no-store headers. Sequential food search passed before/after with 25 results each. QA passed 161 distinct units and native/web builds passed. See `../../ANDROID_BUILD_110_2026-11-28.md` and `build110-live-verification.json`. No held Go source is included. Actual phone runtime/owner production save/physical print remain untested; canonical held branch and local hub blocker remain preserved, not all-main end-work.

**Original local-preparation snapshot below:** prepared November 28, 2026 for Don Campbell before release authorization. Its not-deployed/no-schema-change/Build-109 statements describe that earlier preparation time, not the current release progress. The original downloadable backup remains an unchanged historical snapshot.

## What is implemented

Both catalog and custom add forms offer three square check-style choices: **Medication**, **Supplement/Vitamin**, **Peptide**. Exactly one category is selected per entry; Medication is the initial choice. The native controls are radios, retaining keyboard and screen-reader single-choice behavior.

Edit offers the same choices. An entry created in the wrong category can be moved without recreating it. Saving the category change retains its name, literal dosage, frequency, selected weekdays, route, notes and up to 20 individual ingredient names/strengths. Category does not select a route, calculate a dose, infer ingredient IDs or establish clinical safety.

The current list, daily dose log/adherence, conflict-check table and provider screen/print/PDF show a separate peptide group. All active entries remain eligible for the existing limited catalog conflict check. Unmatched/duplicate ingredients, failed reads and limited-coverage warnings remain; an empty interaction result is not medical clearance. The provider report retains its separate legacy vitamins/supplements table.

Existing entries without a category use the legacy rule: `is_supplement=true` means supplement; false/NULL means medication. A valid explicit category takes precedence. New saves write `category` and a coherent legacy flag (`true` only for supplement).

Dose logs are not deleted, rebuilt or modified by a category change. Historical category grouping follows the current joined entry category, not a frozen category-at-dose-time snapshot. Changing category therefore re-groups historical display; it does not change saved dose history or reconstruct past schedules.

## Isolation and save status

Source is in the canonical app repository's separate local worktree `/home/ubuntu/yfit-app-peptide`, branch `feature/medication-peptide-2026-11-28`, based directly on production main `20cae3de9b8d9160618299a1f81fa2b79021258a`. It does not contain the held Go-analytics repair. The original canonical checkout and all preexisting unsaved notes were preserved. No branch switch, main merge, commit, push or deployment was performed. This is a downloadable local backup, **not a verified GitHub save**.

The canonical app Master and safe current hub header point here. Hub historical credential material was not accessed or included. Admin S3 origin, admin/video source, Go tracking, reporting automation and paused daily posting remain unchanged.

## Verification

- `node --test scripts/tests/medication-*.test.mjs`: **104 passed, 0 failed**.
- `node scripts/tests/medication-form-print-assertions.mjs`: **11 assertion groups passed**.
- Focused ESLint on the six changed medication components, new picker and two shared services: **passed**.
- Direct `vite build --mode capacitor --outDir <separate nonrelease folder>`: **passed**, without the version-bumping npm prebuild lifecycle. Build output was not published or packaged as a phone update.
- Styled actual-component add/edit screenshots captured from fictional data in an isolated browser; three choices, native keyboard navigation, preserved dosage and Monday/Thursday selected days passed. No external or write requests sent; server stopped.
- PGlite applies the category SQL twice, preserves existing false/true/NULL flags, dosages, 20 ingredients, weekdays and taken logs, validates allowed values and rejects incompatible preexisting column types.
- Rendered tests save/read back both custom and catalog peptides, move a 20-ingredient entry through all three categories, preserve weekly selections, invalidate stale conflict results and reject failed writes without reporting success.
- Peptide-only daily/history/conflict/provider cases and ordinary/oversized PDF pagination are covered.
- The 12 new category labels occur once per canonical medication section in all eight locales.
- Build 109 version/manifest SHA256 checks pass. Scheduling/ingredient algorithms, dependency files, deployment config and release manifests remain unchanged.

Evidence files here include `test-results.log`, `print-assertions.log`, `build.log`, `preview-audit.json`, `category-add-preview.png`, `category-edit-preview.png` and the saved source/capture scripts. Logs contain fictional test errors used for failure-path assertions; they do not indicate failed test suites.

The nonrelease Vite compile retains its existing large-chunk warning. Isolated preview bundling also reports unrelated duplicate translation keys already present in the base resources; none of the 12 newly added category keys is duplicated within its medication locale section. These unrelated warnings were not expanded into additional repairs. Existing jsPDF standard-font Unicode limitations, provider/list console-only load-error handling and cross-device missing-log concurrency behavior remain outside this category change. Native Android runtime, a real production save and physical print output were not tested.

## Required before release

1. Review/approve the isolated medication-only source and safe GitHub save/release plan. Do **not** merge the held Go branch merely to deploy this feature.
2. Apply `database/add_medication_category.sql` to the existing correct YFIT Supabase project after owner approval; confirm the new column and schema cache. The SQL is additive, nullable, no default/backfill, no RLS changes or record/log writes. It has only been tested offline.
3. Verify the new category write/read with appropriate authorized test data and preserve existing entries. The new client requires the category column; without it a save fails explicitly rather than silently losing peptide selection.
4. Release only medication changes to the current web app and a separately approved phone live update. Build 109 itself cannot distinguish peptide from medication. Until old clients update, they will display peptides as medications and cannot change category correctly. New clients use explicit category even if an old client alters only its boolean flag.
5. Do not drop the category column to roll back a UI release; that would discard future category choices. Keep schema additive and preserve data.

No deployment or database-application approval is inferred from the feature request. Do not publish the temporary preview or expose customer data for testing.
