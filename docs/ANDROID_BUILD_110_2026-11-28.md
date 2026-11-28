# YFIT medication categories and Android live-update Build 110

**Date:** November 28, 2026

**Status:** published through the existing GitHub/Vercel pipeline and independently verified on both public hosts at **15:42:23 UTC**. Source/release commit: `69bce0882b86a554a3a04df24174de43785dc91b`. Actual installed-phone execution and owner-controlled production save/reload remain unverified.

## Authorization and isolated scope

Don requested three check-style category choices when adding: **Medication**, **Supplement/Vitamin**, **Peptide**, and explicitly requested switching categories in Edit at 10:25 EST. At 10:33 EST he authorized completing the process and making the changes live, including the existing Android update path. At 10:37:50 EST he reported **“Success — no rows returned”** after running the exact tested additive category SQL in the existing YFIT production SQL Editor.

The release uses the canonical `yfitai/yfit-app` repository, the existing GitHub-to-Vercel pipeline and existing Android update URLs. To avoid deploying the held Go-tracking repair, implementation and packaging use `/home/ubuntu/yfit-app-peptide`, branch `feature/medication-peptide-2026-11-28`, based directly on production main `20cae3de9b8d9160618299a1f81fa2b79021258a`. The canonical held branch and earlier unsaved notes are preserved. No held Go functional source, admin/video change, new Vercel project, deployment configuration change, new APK/AAB, workflow dispatch, account reset, reinstall or app-data clearing is included. Daily posting remains paused; weekly reporting and analytics remain unchanged.

## Feature and data preservation

Catalog add, custom add and Edit have three square check-style native radio controls, selecting exactly one category per entry. Existing entries with no explicit category remain supplements only when the old flag is true; false/NULL entries remain medications. A valid explicit category takes precedence. New writes set category and a coherent legacy flag, true only for supplement.

Category switching edits the existing entry, preserving its name, literal dose, route, notes, frequency, selected weekdays and up to 20 ingredient names/strengths. The list, daily logging/adherence, all-active conflict table and provider screen/print/PDF have separate peptide groups. Legacy vitamins/supplements remain in provider reports. Category is organizational, not route or dose advice; limited checker results are not clinical clearance.

The migration is nullable/additive text with an allowed-values check, no default, no backfill, no patient/dose-log updates or deletes, and no RLS changes. Independent Python SDK schema/cache verification at **15:38:03 UTC** successfully selected `id,category,is_supplement,scheduled_weekdays,combination_ingredients` with limit zero: no patient rows read, no assistant data writes. This confirms the field is exposed through the production API; the owner, not the assistant, applied the SQL.

Saved dose logs are not rewritten by category changes. Historical display grouping follows the current joined category, not an immutable category-at-dose-time snapshot. Old Build 109 clients will display peptides as medications and cannot properly reclassify them until updated.

## Artifact and release path

- Build number: **110**, advanced once from 109 by the unchanged existing packaging script.
- Bundle ID: `build-110`.
- Archive size: **4,671,644 bytes**.
- SHA-256: `fbc69f5c8ff85d4607da1d7c7f57dc9e31abea8ff52fcec3d34c1d683f959ad2`.
- Update URLs: `https://yfit-deploy.vercel.app/updates/bundle.json` and `https://yfit-deploy.vercel.app/updates/bundle.zip`.
- CRC, root Build 110 metadata, relative native asset paths, executing HTML marker, manifest size/hash and no embedded old ZIPs passed.
- Recognizable private credential patterns were not found in 58 archive text files. Embedded Supabase JWTs were decoded and confirmed public `anon` role only; values were not printed or saved in receipts. Tailwind `mask-*` class-name substrings were excluded using token boundaries, not ignored credential matches.

Normal packaging is `bash scripts/create-update-bundle.sh`. A source-only correction to this already-authorized release must use `--rebuild-current 110`, not advance again. Vercel retains `CI=false npm run build:web`; that path does not bump the phone number. Existing no-store manifest/archive headers and update implementation remain unchanged. Do not drop the category column for an app rollback: retain saved choices and dose history.

## Verification

Independent offline review found no medication implementation blocker. **142 Node tests plus 19 assertion checks/groups passed (161 distinct passing units)**: 104 medication tests, 38 updater/service/banner/packaging tests, 11 form/list/print/PDF assertion groups and eight auth-entry checks. Zero final failures, skips or cancellations. Focused medication ESLint and diff whitespace checks passed. Both actual Build 110 native packaging and direct production web compilation passed, with existing unrelated translation/large-chunk warnings retained.

Packaging test environment caveat: colored nested numeric Node output caused an initial existing fixture failure; the unchanged 38-test suite passed under `NO_COLOR=1 FORCE_COLOR=0`, and direct packaging tests passed 3/3. This is not a metadata mismatch waiver.

Fictional actual-component tests cover all 20 literal ingredient strengths, category edits across all three types, selected weekdays, schema idempotence/data preservation, peptide logging/stats/history, comparison warnings and multipage provider PDF. Styled local add/edit and keyboard previews sent zero external/non-GET requests; their server was stopped. No live patient save, installed-phone runtime or physical print was tested. Existing jsPDF Unicode, console-only provider/list load errors, missing-dose concurrency and native auth limitations remain outside this change.

The unchanged live food endpoint returned HTTP 200 with **25 apple results** sequentially before deployment at 15:38:31 UTC and again with **25 results after deployment** during final 15:42:23 UTC verification. The checks were not run in parallel.

## Live publication verification

Normal fast-forward push advanced existing GitHub main from `20cae3de9b8d9160618299a1f81fa2b79021258a` to source/release commit `69bce0882b86a554a3a04df24174de43785dc91b`. The isolated release worktree was clean and its HEAD matched the direct GitHub main read. Both preexisting Vercel integrations reported success: `yfit-app` at 15:41:55 UTC and `yfit-deploy` at 15:42:00 UTC. No new project/configuration/workflow was created.

At **15:42:23 UTC**, both `https://app.yfitai.com` and `https://yfit-deploy.vercel.app` returned HTTP 200 for version metadata, root HTML, JavaScript, manifest and ZIP. Version and executing HTML identify **110**; served `/assets/index-CjCF8lh1.js` has JavaScript MIME and compiled peptide/supplement category labels. Both independently downloaded archives were **4,671,644 bytes**, matched the exact expected SHA-256 above, passed CRC/root metadata checks and contained native-relative assets with no embedded old ZIPs. Both mutable manifest/archive endpoints serve `no-cache, no-store, must-revalidate`; ZIP MIME is `application/zip`.

Sanitized live evidence is `evidence/2026-11-28-medication-peptide/build110-live-verification.json`, with schema, predeployment food, archive and independent QA receipts alongside it. These GET-only checks executed no browser JavaScript and wrote no customer records. `actual_phone_tested: false` and `live_patient_save_tested: false` are explicit. A later documentation-only commit may advance main; it must not bump or change Build 110 assets.

The canonical `/home/ubuntu/yfit-app-full` checkout intentionally remains on the preserved held Go branch, with its local Build 109 files unchanged. This isolated medication release is not an all-repositories-clean/end-work certification. Admin S3 origin, paused daily posting, held Go work and local hub credential blocker remain untouched.

## Owner check after publication

Open the existing YFIT Android app online, wait for the update banner, tap it once and let the update finish. Reopen if needed and check **Build 110**. In Medications, Add and Edit should offer **Medication / Supplement-Vitamin / Peptide**. To fix an entry's category, open Edit, choose the correct category and Save; do not recreate the entry. Check that existing dose, ingredients and weekdays remain correct. If the badge or controls stay old, send a screenshot identifying installed Android versus browser/PWA. Do not reinstall or clear app data as a guessed recovery step.
