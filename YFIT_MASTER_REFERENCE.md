# YFIT Master Project Reference

**Last Updated:** November 28, 2026
**Read this at the start of every session before making any changes.**

## Medication / Supplement / Peptide — LIVE Build 110 November 28, 2026

Don requests three check-style single-category choices when adding and, at10:25, confirms the need to switch categories in Edit when an entry was misclassified. Implemented and tested both catalog/custom add and edit, preserving literal dose, up-to20 ingredient strengths, selected weekdays, route/notes and one parent entry. Current list, daily logging/adherence, limited conflict-check table and provider screen/print/PDF include a distinct peptide group; legacy supplements table is retained. Existing true supplement flags stay supplements, false/NULL stays medication unless valid explicit category exists. New writes set category plus coherent legacy boolean. Category is organizational, not dosing/route/safety advice. Saved dose history is not rewritten; historical display grouping follows the current joined category.

**Authorization/schema:** owner10:33 asks to complete the process and make changes live, including existing Android update path. Owner10:37:50 reports SQL Editor “Success — no rows returned” for exact tested `database/add_medication_category.sql`. Independent production SDK zero-row schema/cache query at15:38:03UTC passed with category, legacy flag, weekdays and ingredients; no patient rows read or assistant data writes. SQL is nullable/additive, allowed medication/supplement/peptide, no default/backfill/RLS/data/log rewrite. Earlier schema-unapplied/separate-release-approval-needed notes are superseded.

**Isolation:** separate release worktree `/home/ubuntu/yfit-app-peptide`, branch `feature/medication-peptide-2026-11-28`, based directly on production main20cae3de9b8d9160618299a1f81fa2b79021258a. No held Go source included; canonical held branch/earlier unsaved notes preserved. Read `docs/ANDROID_BUILD_110_2026-11-28.md` and medication evidence README/source/tests. Build110 was advanced ONCE through unchanged native packager:4671644bytes, SHA256fbc69f5c8ff85d4607da1d7c7f57dc9e31abea8ff52fcec3d34c1d683f959ad2. CRC/root110/relative assets/HTML marker/manifest hash+size/noembeddedZIP/private-pattern scan pass. Public anon JWT only. Native and direct production web compiles passed; Vercel existing build:web must not bump again.

**Verification:** independent review104medication+38updater Node tests,11form/print/PDF groups+8auth checks=161distinct passing units,0final failures/skips. Focused lint/diffchecks passed. Updater packaging fixture needs NO_COLOR=1 FORCE_COLOR=0 to avoid inherited ANSI numeric-output bug; unchanged suite/direct packaging passed. Actual styled add/edit/native-keyboard fixture sent0external/nonGET requests, server stopped. Twentyingredient/category/weekdays preservation and idempotent additive SQL/data-history tests pass. Sequential predeployment apple endpoint HTTP200/25results15:38:31UTC. Scheduling/ingredient algorithms, dependency/API/deployment configuration unchanged. Existing warnings/jsPDFUnicode/load-error/concurrency/nativeauth caveats retained; actual production save, installed-phone runtime and physical print untested.

**LIVE publication verified15:42:23UTC:** normal fast-forward GitHub main source/release commit69bce0882b86a554a3a04df24174de43785dc91b, clean isolated releaseHEAD=directGitHubmain. Existing Vercel yfit-app/yfit-deploy statuses successful15:41:55/15:42:00UTC. Both app.yfitai.com and yfit-deploy.vercel.app version/HTMLmarker110 and served `/assets/index-CjCF8lh1.js`/categorylabels passedHTTP200; each manifest/ZIP passed exact4671644bytes/hash/CRC/root110/relativepaths/noembeddedZIP andno-store headers. Sequential postdeploy appleHTTP200/25results. See live receipt in medication evidence. Final documentation-only backup must retain110/no extra bump. Owner should open existing Android app, tap update banner/reopen, checkBuild110 andAdd/Edit3choices; category correction=Edit→choose→Save, no recreation/reinstall/dataclear. Actual installed phone/user-controlled live save still UNVERIFIED. Original local-preparation ZIP remains historical. Canonical checkout stillheldGo/d2ae6fa withlocal109 files, intentional; do not mistake it for deployedmain or mergeGo. This release is not all-main end-work: admin/hub states preserved, safehubheader LOCAL under historical credential blocker/nohistory access/copy/push/rewrite. AdminS3origin/admin/video code, Go/analytics, weekly report and daily-post pause unchanged.

## End-Work Handoff — November 27, 2026, owner request18:38 EST

Owner expects the existing support answer may wait through the weekend and requests canonical end-work: update app Master/hub notes, run the existing script, save the three correct repositories and certify clean localHEAD=GitHubmain. **Next dependency:** support must identify the existing tracker/customer Analytics dashboard for the current GitHub/Vercel app, not the retired Manus marketing site, and clarify the supported weekly-report feed. Current Go visitor/source counts remain unverified; no duplicate tracker/property or temporary-token retry. When owner returns, read the same support thread, verify current-app host/path/date/source measurements, then revisit the held Go-only repair and creative/restart decision. Daily Social Media Automation v2 remains owner-unpublished and exportactive:false; review MondayNovember30 or next return before any owner-approved republish. Weekly report and existing public posts remain unchanged.

Completed today: corrected27.4sec actual-app reviewv2, all11 genuine screenshots restored and GET/hash/dimension verified, credential-free25-node current n8n snapshot/topology/settings backup, six platform-specific spoken/visible review plans and114 offline tests. App feature backup verified at `d2ae6fa33b8c33a17c2c13a5e99821e3b6c2b4e1`, clean before this handoff and equal to direct GitHub feature read. New planner is not installed or a full rendered pipeline; stable male provider binding, measured variants, real compositor integration, safe unique output identities and exact platform-media mapping remain. Instagram's Go-profile CTA is held, TikTok uses a typed-address fallback; reconcile proposed app.yfitai.com/go with saved yfitai.com/go publishing links without silently changing approved values. Current workflow's manual/dry-run routes are not isolated; do not Execute it for testing.

**18:40 read-only all-main preflight:** app and admin are on `fix/go-analytics-2026-11-26`; hub on `docs/reporting-handoff-2026-11-26`. Each localHEAD matches its corresponding remote branch, but **none matches GitHubmain**. Appmain remains `20cae3de9b8d9160618299a1f81fa2b79021258a`; hubmain `366d4ab84e2f` (abbreviated). App/admin trees were clean before adding these notes; hub has preserved local resume/research notes. Existing end-work.sh requiresmain and refuses branch switching, so its all-main certification is blocked. Do not merge held Go source merely to satisfy save checks, bypass the script, force-push, discard local notes or claim complete end-work. The known historical hub credential backup issue remains unresolved and was not reread/copied/pushed. Ask before a safe alternate save/branch plan. This new handoff is local until its backup is independently verified.

No change to deployment targets/runtime, canonical repo structure, retired site, phoneBuild109, production app/admin/video source, analytics, prices/offers, links, schedules or workflow. Build109 version/manifest fingerprints pass. Preserve the Manus-managed adminS3origin; no admin code changed, so no new managed checkpoint is needed for this handoff. No paid generation, upload/public post, Execute/Retry/backfill, report email, automatic restart or new reminder. Read the detailed completed-work sections below and their canonical evidence paths; keep earlier dated receipts intact.

## Current n8n Backup and Unpublished CTA Test — November 27, 2026, 18:25 EST

Owner approved read-only inspection/credential-free backup and unpublished article-led video preparation at18:10, then supplied the current Download/export at18:16. Evidence is `docs/evidence/2026-11-27-unpublished-video-test/`. The sanitized current snapshot is **YFIT Social Media Automation v2**, workflow `h7bRds9UOUfmP36F`, version `d749db3b-3b3e-4a16-968a-dcdd603b92ea`, **25 nodes, active:false**. Original attachment SHA256 is `2133d4d56a7bb515d595f851e1a8a32884a09c7edab2434bd15a658eddc106b3`. The receipt records the redacted hash and12redaction events; exact node identities, topology and settings passed validation. Credential/header values and live webhook identifiers/path were excluded; the raw attachment was not copied into Git/package. A redacted restoration needs authorized rebinding and webhook review. Export evidence corroborates the owner's pause, not an independent live API read or last-published revision certification (`activeVersionId` absent). Earlier awaiting-export statements are superseded.

Current mappings: all six platforms are video-routed, text items empty. One Instagram-preferred script and randomized male/female ElevenLabs voice feed five platforms' shared main video; YouTube gets a second no-burn-captions assembly. Post-text CTAs are added after rendering, not distinct spoken/visible endings. SRT is not mapped to an upload subtitle field. Same-date/angle output upsert creates a source-supported overwrite risk, not newly observed corruption. Saved publishing links use `yfitai.com/go` with approved UTMs/fragment; the prototype proposes `app.yfitai.com/go`. Record both and preserve existing fields pending explicit reconciliation. Schedule `0 11 * * *` / `Etc/UTC` remains06:00 at the owner's chosen permanentUTC-5 offset; do not change it based on traditional seasonal assumptions. Separate weekly reporting remains unchanged.

**Do not Execute the current workflow as an isolated test.** Its manual sample setsdry_run:false and bypasses the webhook kill-switch; executablePIPELINE_ENABLED=true. Dry-run IF gates follow paid TTS, audio storage and both assemblies, and the splitter drops the flag. These are saved-config findings, not new live failures. No production fix, execution or reconnection was performed.

Separate `prototype/n8n-unpublished-review-planner.json` is a **local-only inactive Manual Trigger→pure Code** draft, without HTTP, credentials, webhook, schedule, model/speech/render calls, upload or database writer. Six review plans contain one factual article/body, genuine Nutrition/Daily Tracker references with fictional records, account explanation **“Saving your own data needs an account.”**, then a platform-specific spoken/on-screen CTA and distinct media key. **114 offline tests passed, zero failed**; embedded Code exactly matches the module. Permissions always stay false and production_ready:false; adapter-verification:false means the production adapter is unimplemented, not that the current export is missing. Local package hash/topology/settings/known-secret exclusion checks passed. No remote draft import/create/execution or new audio/MP4; corrected27.4sec reviewv2 and all11live assets remain intact.

CTA candidates: Pinterest Visit site; Instagram profile link **held** until correct-Go verification; Facebook existing first comment; LinkedIn expanded post link; YouTube Shorts channel-profile Go link; TikTok typed `app.yfitai.com/go` fallback, not an unverified bio promise or proof of untagged source attribution. Official sources and dated evidence are in the plan/routes. Achird remains a candidate-only male sample, not an ElevenLabs voice binding. Required future work is explicit provider/approved voice selection, measured variant audio/timing, unique output identities, a separate compositor for unsupported scene-plan/visible-tail fields, and exact platform-to-media mapping. The factual generator prompt is draft text only, avoiding invented testimonials/medical outcomes and holding unsuitable topics/missing assets.

Read README, NEW_VIDEO_TEST_PLAN.md, ADAPTER_HANDOFF.md, FACTUAL_GENERATOR_PROMPT_DRAFT.md, receipt, two inspection notes, prototype fixtures/scripts/tests/QA andpackage-validation.json. Backup scope stays existing canonical app feature branch `fix/go-analytics-2026-11-26`, not main/deployment/all-main end-work; verify clean featureHEAD against GitHub after push. Main remains20cae3de and Build109 fingerprints unchanged. Safe hub top notes remain LOCAL under the known historical credential backup blocker; preserve unsaved work, no hub push/history rewrite. Admin/video source, Go/tracker, prices/offers, account/profile links and schedules remain unchanged. No paid generation/upload/post/report email/Publish/Execute/Retry/backfill/restart. Review Monday/next return before owner-approved republishing, at existing posting volume rather than two daily workflows; no automatic restart.

## All Eleven Screens LIVE and Verified — November 27, 2026, 17:54 EST

Owner's 17:53:46 inline Supabase screenshot shows all eleven exact PNG filenames in the existing `yfit-videos/assets/app-screens/` folder; supplied screenshot not reopened. Independent **GET-only** verification completed 17:54:28 EST: **11/11 HTTP200/image/png**, all decoded1080×1920, exact byte counts and SHA256 identical to the saved library. Four previously approved Dashboard/Fitness/Medications/AI Coach images remain byte-identical; seven owner-uploaded missing images now match. Online restoration is complete. Upload internals, permissions, accidental-ZIP deletion and renderer cache/actual future overlays were not observed; no assistant upload/overwrite/delete/policy change was made in this verification.

Current evidence is `docs/evidence/2026-11-27-complete-screen-library/notes/live-restoration-verification.json`, `manifest-live-verified.json`, `screen-index-live-verified.md`, `README-live-verified.md` and a separately named `YFIT_All_11_App_Screens_Live_Verified_2026-11-27.zip`. Every archived full PNG was hash-checked. Original 17:12 preparation manifest/index/ZIP and failed create-only SDK receipt remain historical snapshots, not the current online state. Genuine app colors/fictional records and existing capture/claims limitations are unchanged; no recapture or functional code change.

**NEXT SESSION — review before republishing:** daily posting remains owner-confirmed unpublished. Seven-image upload is now DONE; do not upload or replace those files again. Review MondayNovember30 or next return: support/actual-app Analytics access and report limitations, completed library, and old format versus separately approved new article-led automation. Obtain owner decision before republishing the intended existing workflow, preserving schedule/timezone/verified links. New strategy is not installed. No n8n/generator/assembly/Execute/Retry/backfill/public post, report email, automatic restart or timer was invoked; weekly report/published posts unchanged. Documentation-only backup stays on existing app feature branch, not main/deployment/all-main end-work. Safe hub startup notes remain LOCAL under the known historical credential backup blocker; no credential copied, hub push or history rewrite.

The prior sections below are dated history. Their four-online/seven-missing and upload-pending statements are superseded by this 11/11 verification; the daily-posting pause remains in effect.

## Daily Social Posting PAUSED — Owner Confirmation November 27, 2026, 17:39 EST

Owner explicitly selected **“Pause daily posts now; review Monday before resuming”** at17:32EST. At17:37, a freshly supplied screenshot showed the correct **YFIT Social Media Automation v2**, workflow `h7bRds9UOUfmP36F`, still Published with its Unpublish menu open. The screenshot was read from the user message only, not reopened. Owner then reports **“Unpublish successful”** at17:39:28EST. Record pause as **owner-dashboard-confirmed**, not independently authenticated API verification. This supersedes the earlier application-pending status. No assistant mutation or execution request was sent. Existing weekly report and published posts were not changed by this work; no in-flight execution/provider queue inspection was performed.

**NEXT-SESSION TO-DO — remind Don before any resumption:** daily posting is unpublished. Review Monday **November30**, or when the owner returns: (1) existing support's correct current-app Analytics Dashboard/access and report limitations; (2) seven missing PNG uploads and all11 exact public hashes; (3) whether to continue the old format or separately prepare/test/approve new article-led automation. The new review video is not installed in the pipeline. After this review and owner approval, **publish the existing daily workflow again**, checking that the intended current version/saved nodes,6AM fixedUTC-5 /11UTC schedule, timezone and verified platform links are preserved. Do not blindly publish unrelated draft edits, run Execute/Retry/backfill, catch up missed posts or alter the separate Monday weekly report. No automatic restart or timed reminder was created; this is a saved reminder for session startup, not a commitment to proactively contact the owner Monday.

Owner also asks whether they can upload the seven images through Supabase. Yes: download/extract `YFIT_Seven_Missing_Screens_For_Upload.zip`, use existing correct project Storage→yfit-videos→assets→app-screens, upload the seven extracted PNGs only, retain exact filenames/capitalT in dailyTracker, no overwrite/four-original replacement/bucketpolicy changes. Files are already preserved in local/canonical11library; this completes online availability, not library creation. Ask owner to report upload completion, then perform public GET/hash/dimension verification without posting. Do not upload ZIP itself, use obsolete bucket-root app-screens, or republish n8n as part of this upload. Latest observed online status remains4valid/sevenmissing at17:12; no fresh online-complete claim before new verification.

Access blocker history retained: bounded APIworkflowread17:33 returns401 with token replacement already off; cloud navigation no usable editor, follow-upabout:blank, no retry/bypass. Official n8n save/publish/API references reviewed. Receipt preserves both pending attempt and later owner success. No API key or credentials copied/exposed, no schedule/node/deployment/phone109 change. App docs-only backup uses existing feature branch, no main merge/all-main end-work; safe hub reminder remains LOCAL under the existing historical credential backup blocker.

## Corrected Review v2 and Complete Screen Library — November 27, 2026, owner request 17:00 EST

Owner requests adding “data” to the last sentence, restoring/saving all eleven screen assets for future posts, thoughts on exercise-only opening clips, and acknowledges the existing Manus support thread has gone over two hours without attention. The corrected wording is **“Saving your own data needs an account.”** This expands restoration authorization to bounded create-only addition of the seven missing configured files; an older assistant-proposed separate-review gate is not an immutable restriction. No permission to overwrite existing images, change bucket/policies, modify n8n/templates or publish extra posts is inferred.

Corrected offline review is `docs/evidence/2026-11-27-article-video-review-v2/YFIT_Article_Nutrition_DailyTracker_Review_v2.mp4`: **27.4 seconds**, 1080×1920, 25 fps, H.264/AAC, 2,548,176 bytes; SHA256 `68d5c2295dab5c4dea51c239f850da202633d794e53beedebe644c3fb65a39a5`. Same Achird friendly male voice; original narration retained through source20.20sec, old final sentence removed, new2.8sec pickup appended, original two reading pauses retained, no time stretch/music. Static CTA sentence and two-line final caption corrected. Separate pickup may have slight delivery/timbre variation. Licensed food opening and first four actual-app scenes are unchanged and saved for reproducible reuse. Earlier v1 and owner-modified original notes are not overwritten; a snapshot of those edited notes is retained with v2.

V2 full decode has no errors; ffprobe confirms streams/dimensions/duration. Full exported narration transcription includes the corrected line and all prior sentences. Corrected-caption frame and ending hold visually passed with no clipped wording. Audio mean−20.8dB; level log retained. Whole-video subjective normal-speed listening/pacing remains owner review, not an assistant-claimed audition.

**All eleven PNGs now saved locally:** `docs/evidence/2026-11-27-complete-screen-library/pages/`, exact renderer filenames, each1080×1920, original colors/controls, fictional records. Four previously approved/restored Dashboard/Fitness/Medications/AI Coach PNGs are byte-identical and preserve their original capture revision0724d1962147075bd9211a8351c50b3758b2ac1a; seven new assets use verified production-main20cae3de9b8d9160618299a1f81fa2b79021258a. Nutrition/DailyTracker reuse prior actual-app review captures; Goals/Progress/Predictions/Recomp/Language were captured from actual authenticated components in five isolated headless processes with all external/non-GET/WS/SW traffic blocked. Each of those five aborted one automatic feature_analyticsPOST; external_sent0/non_get_sent0/pageerrors[]/serverstoppedtrue. No source/release build, live auth/customer record/app-AI/save or analytics journey.

Goals is the native Starting Point form with a fictional imperial profile, not calculated results. Progress shows identical starting/current values and no fabricated improvement/history; native period-label/pounds/layout quirks are retained. Predictions is genuine insufficient-data overview, Recomp genuine setup/no-history; native AI/injury/TDEE/promo wording is not independently validated medical/forecast capability. Language is actual eight-option header menu over DailyTracker, **not** an eleventh standalone route or proof of translation completeness/persistence; native default Streak wording is not an achieved streak. These static appearance assets do not prove tap/save behavior or results. Use truthful feature-specific demonstrations, not clinical/outcome promises.

**Live restoration remains 4/11, not complete.** Owner enabled existing Supabase API access through its dedicated card. Saved URL was the correct project's dashboard; public project metadata matched mxggxpoxgqubojvumjlt and key role was anonymous/public. No credential value exposed/copied/committed, no connector setting altered. Official Python SDK used the existing canonical project API origin. At17:12EST exact public GETs verified four approved images unchanged and seven structured “Object not found” responses. First missing-object create-only upload (Goals; upsert:false) was rejected with StorageApiError, so the script stopped immediately without retries, overwrites, deletions or policy/bucket changes. Exact rejection status was not retained; do not invent HTTP403/RLS diagnosis. After checks confirm four valid unchanged/seven still missing; **zero new uploads created**. Credential-free receipt and official-contract notes are in the library evidence.

Complete 11-file backup ZIP, seven-only upload ZIP, thumbnail index, exact hash/dimension/source/state manifest, capture scripts/fictional fixtures/audits and owner-upload guide are saved. Owner can extract the seven-only ZIP and upload only those PNGs using the existing signed-in Supabase dashboard at `yfit-videos/assets/app-screens/`; stop on any already-existing filename. Do not upload the ZIP itself, replace the four originals or use obsolete bucket-root `app-screens/`. Verify all eleven exact public hashes after owner upload; no Execute/Retry/extra post or service restart just for adding files. Future posting readiness cannot be claimed for the seven until upload is verified.

Exercise opening opinion: for this body-recomp story, a2–3sec exercise shot with “Training hard? Your meals matter too.” followed early by actual Nutrition is a reasonable comparison hypothesis. Do not force exercise-only openings for every nutrition/sleep/medication/language topic; keep opening and app demonstration relevant to the same job. Later compare exercise versus food for the same story/CTA/offer after approval. Current food opening was **not** replaced and no test post was published. Acknowledge the reported support wait; use the SAME existing Manus help thread for correct existing tracker→current app customer Dashboard mapping. No case-read status/queue/reply time independently verified, no expedition promise/new case/new tracker/retired-site publication.

Docs/media backup scope is only the existing canonical app feature branch `fix/go-analytics-2026-11-26`, not main merge/deployment or canonical all-main end-work. Preserve prior unsaved hub work; new safe hub top notes remain LOCAL under the existing historical-credential backup blocker, no hub push/history rewrite. Admin/video-service functional source, Build109 fingerprints, app/Go/tracker/prices/offers/reporting, schedules/n8n/uploads/public posts are otherwise unchanged. This newest section supersedes older “seven unprepared/separate restoration review required” statements; historical receipts remain intact.

## Revised Article-Led Actual-App Video — November 27, 2026, owner request16:31EST

Owner recalls eleven stored actual pages and requests a real scraped-article example: topic clip → Nutrition progress/logged meals → frequently used Daily Tracker → CTA, genuine app colors and friendly male voice; asks n8n scope. Finished review is `docs/evidence/2026-11-27-article-video-review/YFIT_Article_Nutrition_DailyTracker_Review.mp4`,26.28sec,1080×1920,25fps,H264/AAC,2523842bytes,SHA2560952034fd374485a113917cff295773ace6bea288c67115a84988b2b527b33f5. Candidate Achird/male/en-US/casual-friendly, no permanent voice or visual approval inferred. Two measured reading pauses, no speed-up/music; captions below actual UI. Full decode/probe and six final frames passed; whole narration transcribed, subjective normal-speed voice/pacing audition remains owner review.

Real existing scraped row: **Trying to Build Muscle and Lose Fat? Don’t Overlook This Part of Body Recomp**, Women’s Health, publishedNov24, rowcreatedNov25 11:00:14.573331UTC. Read existing articles GET-only; no scraper/generator execution. Confirmed publisher theme nutrition alongside workouts; original paraphrase, no copied publisher photos/video/long text, endorsement or app outcome. Licensed RonLach/Pexels8455765 food clip first5.84sec → actual authenticated Nutrition calorie/macronutrient progress5.84–9.88 → expandedBreakfast/Lunch9.88–12.72 → actualDailyTrackerSleep/Water/Steps12.72–17.80 → genuinecurrentGoExplorecontrol andsample/account CTA17.80–26.28. Local captures use fictional records/current-main20cae3de authenticated components, not Guest/AppTourMockups; realteal/light/blue-green preserved, no fake tap/save proof. All203archivedmodules byte-identical; reusedstaticcompile, no canonicalrelease build. Allcaptureexternal/nonGETblocked; twofeature_analyticsPOSTattemptsaborted, pageerrors[], serverstopped. Clinicalcards excluded fromvideo crop. Safeaudit/fixtures/selectedPNGs/WAV/captions/reusablerender/rights/notes backed up; temporarysource/buildcache excluded.

Eleven configured renderer slots confirmed: Dashboard,Goals,Nutrition,DailyTracker,Fitness,Medications,Progress,Predictions,Recomp,AICoach,Language. ExactcurrentURLGET found onlyfourvalid—the owner-restoredDashboard/Fitness/Medications/AICoach. Otherseven didnotreturnimage; disappearanceprovenance unknown. FreshlocalNutrition/Trackerreviewcaptures are NOT uploaded/restored or approved production assets. Later eleven-catalog restoration needs separate review/storage decision.

Future automation is a targeted change across generator factualprompt/topic-feature selection, stable male narration/n8n media-field mapping, and video-service scene template—not a whole workflow replacement or a checkbox that creates app recordings. Current service supports timedstaticPNGs, not automatic realapp recording; exactpublished n8n contract stillaccessblocked, no historicalexportreplacement. Proposed missing-assets hold/warning, not silent screenshot omission. Profile-link CTA inthissample is not finalsixplatform routing; use verifiedavailablein-post/VisitSite/profile/channelroute perplatform, do not assumeTikTokwebsitebutton. Schedule/accounts/uploads/Go/prices/offers/reporting/phone109 unchanged.

No livefunctionalcode/app/Go/tracker change, auth/customerrecord/save/appAI/analyticsjourney, mainmerge/deployment, generator/assembler/webhook/n8n invocation, Execute/Retry/backfill, Supabaseupload or publicpost. Appdocs/media backup onlyexistingisolatedfeaturebranch; Build109fingerprints preserved. Hubsafecurrentnotes remainLOCAL underpreexistinghistoricalcredentialbackupblocker; nohubpush/historyrewrite/all-mainend-workclaim. FirstDraftA remainsvisuallyrejected; newvideo is reviewonly, not approved/published. This supersedes older statements that no revised sample had yet been made.

## Draft A Visual Correction and Article Integration — November 27, 2026, 16:21 EST

Owner rejects the finished sample's look: “This does not really resemble our app”, recalls actual teal/green pages, and asks whether drafts can link to scraped articles and end-to-end script/voiceover. The rejected video used actual guest/sample Fitness controls with different layout, plus navy framing; that is not the authenticated app UI the owner expects. Do not call that video visually approved or use its guest components as the product-visual reference going forward. Preserve it as a rejected first review take, not an approved public-test asset. Friendly male voice remains the requested candidate, with no permanent voice approval inferred.

Confirmed stored approved actual authenticated-page components with fictional data: four PNGs in `docs/evidence/2026-11-26-screenshot-restoration/candidates/`, also restored at Supabase `yfit-videos/assets/app-screens/`. Dashboard has the teal/green cards; actual Fitness differs from guest History and uses Exercises/Workout/Log/Form/Progressive tabs. Use actual app component captures/recordings and its genuine colors, not guest preview/mockup or recolored UI. Static approved PNGs are visual references, not proof of tap behavior; exact original Draft A guest History wording must be revised if the real app uses different controls.

Source-only generator review confirms `generate-social-content/index.ts` already reads latest scraped article title/url/summary, generates script plus six platform text items, stores article association, and forwards payload to n8n. Future proposed flow: relevant article insight → short factual hook → one verified matching app feature → actual app footage → fixed candidate male voice → captions/platform-specific CTA → existing posting pipeline. Article retained as topic/source, not copied verbatim or portrayed as endorsing/proving YFIT. Skip/hold articles with no truthful feature match. Stored prompt currently requests fictional first-person “real user” stories and medication/form outcome claims; revised prompt must use truthful explainer/demo language and verified features, not invented testimonials or unsupported medical outcomes. Conflicting stored45–60/60–90sec instructions would be replaced with the approved focused length for a future test. Current n8n published node/body still unverified/access blocked, so generator/voice/media-mapping changes must be inspected and tested separately before deployment. No revised video, function call, app edit, workflow change or public post made for this clarification.

## Finished Draft A Review Video — November 27, 2026

At 15:43 EST the owner approved making one finished sample of Draft A with a friendly male voice. This supersedes the earlier written-draft-only limit for this one offline review sample, not the prohibition on unapproved public posts or production edits. Final `docs/evidence/2026-11-27-draft-a-review/YFIT_Draft_A_Friendly_Male_Review.mp4` is 21.12 seconds, 1080×1920, 25fps, H.264/AAC, 860841 bytes, SHA256 `339fec66e69e59af92fe2b3f876b29ad79224f1988b36ac53e408842fb45f272`. Male voice Achird / en-US / casual, friendly is a candidate for owner review, not the permanent voice yet. Generated narration18.72sec, measured word timestamps, readable captions and an ending hold; no background music in this first take.

The edited video uses actual current-main20cae3de guest Fitness History controls/sample records, a genuine heading click and explanatory cropped result shots, then the existing Go Explore CTA. It is labelled sample data, not private-account UI or continuous untouched footage. Embedded phone mockup panels, unverified medical copy and trial-banner copy were excluded; no invented UI or simulated AI-generated taps. Archived current production source, offline isolated local compile/capture; every external/non-GET/API request blocked, websocket closed, service workers blocked, no live app/Go visit, auth, customer record, paid app-AI or analytics journey. The only media calls were authorized speech generation and transcription. Capture observed a direct local /fitness?mode=guest redirect race; genuine /go?mode=guest then Fitness navigation worked. Do not assert this is a confirmed live bug or repair it without a separate decision.

Full final media decode passed; final streams/dimensions/duration checked; five extracted frames visually checked for captions, readable exercise rows and ending, no clipping seen. Audio transcription includes the whole script, peak−1.4dB/mean−17.7dB; complete normal-speed playback/subjective voice audition not separately performed, owner review requested. Read the evidence README, production/safe manifests, selected clean assets, captions and reusable scripts. Temporary archive/build/cache and unclean raw footage are excluded from Git backup. All work stays in the existing app/docs areas and isolated feature branch, no new website/project or main merge. Production source, Go page, analytics, prices/offers, phone109, accounts/records, n8n/posts/report schedules unchanged; no generator/assembler/Supabase upload, public post/Execute/Retry/backfill or deployment. Hub notes remain local under the preexisting historical credential backup blocker; no all-main end-work claim.

## Written Video Drafts — November 27, 2026, owner question15:25EST

Owner asksforconcrete scripts/demoactions and whethern8n/Go changes areneeded; this is discussion/drafting, notimplementation/publictestapproval. `docs/YFIT_VIDEO_DRAFT_SCRIPTS_2026-11-27.md` gives3writtenstoryboards: Fitness→History→expandworkout (actualguestinteraction), fictionalweeklyMedication→Monday inisolatedactualcomponentpreview (Build109feature, recordingnotprepared), andGoExplore→guest→signup-promptQ&A (noOAuth/signupcompleted). GuestFitness/Medications checkedunchangedfrommain. Guestpublicpagesincludeembeddedphonemockups anddemo-onlymedicaladjustment/interactioncopy; filmactualreadableworkflow, avoidpresentingmockups/unverifiedclinicalclaims asliveproof. Publicguestmedicationseditor isnotidenticaltoactualweekdayediting; records/plan gates remain.

Plainsequence: keepexistingtracker/reportworkflow/prices/offers; verifydashboard andactualtrialbehavior; keepGo/linksunchangedforfirstcreativecomparison. Preparewritten/offlinedraftswithoutn8nchanges; eventualautomateddeploymentmayneednarrowgenerator/template/media-inputchange, exactexistingcontractinspectionrequired (savedn8naccessblocked). Retainscraperforideas/publishingconnections/schedules ifcompatible; nooldworkflowexportreplacement. Afterseparateapproval comparematchedformatsforsamejob innormalpostingslots; nativeattentioncanbelearnedwhilesupportpending, Go/signupunknown. TestfocusedGoentryonlyaftermeasuredarrivals; offerslast. NoGo/n8n/runtime/source/record/tracker/pricing/Build109 changes, livecapture/modelrequest/media-generation/publicpost/signup/reportemail/Execute/Retry. Thesearetextdrafts, notrenderedvideos orpublishedtests.

## Marketing Strategy Research — November 27, 2026, owner request14:29EST

Owner confirmed dashboard-mappingquestion sent to SAMEsupportconversation, then explicitly reopened marketing strategy research while awaitingreply. Scope is deep research/recommendations, not video/page/offer/auth implementation. Six bounded research areas plus synthesis completed with25citedsources; final `docs/YFIT_MARKETING_STRATEGY_RESEARCH_2026-11-27.md` uses currentGitHubmain20cae3de source, not retiredManuspreview or unmergedGo source. Readreport and sixsource memos under `docs/evidence/2026-11-27-marketing-research/`. Neither exactGozero, firstseconddropoff nor genericcommerciallook is independentlyproved; actualtwo/threevideos withmatchednative retention are stillneeded. Prior mixedsmallnativecounts not70kqualifiedaudience/conversiondenominator.

Recommended firsthypothesis: one clearuserjob→shortspecificopening→earlyrealworkingapp/sampleproof→smalltry-before-signupCTA. Severalrelatedcuts can tellonecoherentstory; do notsimplymandateoneunchangingclip or copyarticlehook. Preparefocusedroutine/Q&A/nutrition/form-review scripts withfictionaldata/rights/claimchecks; examples are not publishedposts. Goalreadyhas topExploreappCTA and /go?mode=guest sampleapp; it is notnecessarytoforceallvisitorsthroughmarketing first. Testshorterfirstdecision/message-matchedentry, not arbitrarilydeletefullfeaturedetail. Guestislocal/synthetic, not unrestrictedPro or freepaidAI; account/serverquota/entitlement/privacy gates remainneeded forpersonalrecords/saving/crossdevice/costlyAI. Googleandemailfallback alreadypresent; Googlestillcreates/signsinaccount. SameSupabaseidentity acrossphone/web is oneaccount, notmultiplesignups.

Offerpriority: retaincurrentfreeplan/prices andexistingone-monthPremium/nocardcopy; verifyactualentitlement/expiry beforeadditionalfoundercohortterms, do notinventscarcity or relabelwholeappbeta. Preferfoundersupportaroundexistingoffer overconflictingnewduration. Proposedphases: matchedtwoformatnativeattention comparison afterownerapproval (canlearnattentionwhilesupportpending; Go/signupclaimsunknown), thenonefocusedentrytestonceGo/handoffsmeasurable, thenboundedoffercohortif warranted.14–28daywindows operationalnotpowersampleguarantees; limitedorganiccounts aredirectional/inconclusive, notcausalproof. Measureusefulfirstaction/signup/eligible7-or14dayreturn separately; notviews/comments/owneractivity ascustomers. Nohealthclaims/painrelief/injuryguarantees/testimonialfabrication; verifyarticle/asset rights and applicableAIlabels.

No functionalcode/build/versionbump/mainmerge/deployment, newtracker/property/credential, pricing/Stripe/auth/schema/accountchange, paidgeneration/videoasset, publicpost/Execute/Retry/backfill, analyticsjourney/signup/reportemail or schedulechange. Build109 andtomorrowrestoredPNGnormalrunpreserved. Researchdocs-onlybackup onexistingisolatedappbranch; appGitHubmainunchanged. HubcurrentnotesremainLOCAL dueprevioushistoricalcredentialbackupblocker; notcanonicalall-mainend-work. Anyimplementation/newpublictest requiresownerscopeapproval; researchrecommendations are hypotheses, not immutablefuturepolicy.

## Existing Analytics Access — Support Reply November 27, 2026, 13:48 EST

Owner relays existing Manus support: current YFIT tracker collecting/no missingdata; manus-analytics.com is internalconsole unavailabletocustomers; savedcredential was an expiredtemporarydashboardtoken; no permanentAPIkeyoffered, do notaddsecondtracker/property. Customerreadroute is owningwebsiteproject Dashboard→Analytics, selecteddates, Path/go and app.yfitai.comhost, UTM/referrers separately; preview/testtrafficsharestracker. Treat as supportstatement, not independentlyinspectedGo counts or automaticreportfeedverification. Read `docs/evidence/2026-11-27-analytics/support-access-followup.md`. MainCookieConsent and preparedsource publicwebsiteID confirmed9d198333-8322-4848-9258-0476c99e5df5; correctowningManusproject mapping stillneeded. Currentmanagedwebdevproject is admin/misleadingyfit-marketing, not proof itownscanonicalapptracker.

This supersedes prior permanentreadkey/remedy/replacementproperty recommendations for this managedservice. Stop internalconsolesign-in/tokenretries/keyrequests; preserveexistingtracker anddata. Needownerread-onlycorrectdashboard host/path/date/visitor/pageview/source inspection. Ask SAMEsupportconversation aboutsupportedexport/backendweeklyreportintegration if needed; no sessiontokenmining/duplicateproperty. Support's general collectingstatement doesnotresolve reproducedpublicentryconsent/readiness/privacy/test-contamination issues or prove exactGo count. ConditionalGodeployment remains gated; no analyticsjourney/deployment yet. Support's general keepManuspublished note is NOT authorizationtopublishretiredsite/admin, changeVerceldeployment or rebuildphone109. Clarify tracker→project mapping first ifunclear. Posting/restoredPNGs/schedules/Build109unchanged; hubnotesremainLOCAL underpreviousblocker.

## Screenshot Restoration LIVE — November 27, 2026

Owner approved the exact four prepared PNGs at13:24EST: “Let's use these four for now and deploy them for the next run at 6 am tommorrpw”. This supersedes preparation-only authorization below. The cloud Supabase browser remained signed out; owner used their already authenticated correct YFIT project dashboard with guidance. Owner's13:32 screenshot showed only captions/videos in existing yfit-videos root,13:34 showed newly created assets/app-screens empty, and13:43 showed all four exact filenames uploaded there. Supplied screenshots were not reopened. No bucket/policy change, overwrite/delete, extra image, source/runtime deployment or service restart was requested or performed by the assistant. Dashboard upload internals were not independently observed.

Independent public GET verification13:44EST returned **HTTP200/image/png for all four**, decoded1080×1920, correct byte sizes and **SHA256-identical to the owner-approved candidates**: Dashboard screen_01_dashboard.png, Fitness screen_05_fitness.png, AI Coach screen_10_aiCoach.png and Medications screen_06_medications.png. Exact prefix is `yfit-videos/assets/app-screens/`; old July paths remain obsolete. Read `docs/evidence/2026-11-27-screenshot-restoration/README.md` and `live-restoration-verification.json`; the new read-only verifier has no upload/generation/assembly/post mode. November26 manifest false flags remain an intentional historical preparation snapshot, not current authorization/upload state. Seven other catalog assets remain unchecked/unprepared.

Assets are ready for the existing Saturday **November28 normal6AM fixedUTC-5 /11UTC** posting run. The existing cron/timezone/workflow, Build109 release fingerprints, app/admin/video functional source and Go analytics access/deployment gate remain unchanged. No generator/assembler request, paid generation, Execute/Retry/backfill/extra public post, new monitor or reminder was made. Missing images can be fetched by the renderer on the next normal uncached request, so no restart is required solely for restoration. Cache contents and encode fallback remain unobserved; actual tomorrow video overlay rendering/six-platform publication must be checked from the normal run, not inferred from PNG readiness. App receipt/Master notes are backed up only on the existing isolated feature branch; no main merge or Go deployment is authorized by this restoration. Hub current notes remain LOCAL due to the preexisting historical credential backup blocker; no canonical all-main end-work claim.

## Screenshot Restoration Preparation — November 26, 2026, owner approval17:53EST

Owner reopened the previously deferred content investigation17:45 while Manus support investigates existing analytics access, then approved **preparing screenshot-only restoration**17:53. This supersedes the older content-deferral paragraphs below, not preservation rules. No upload, source/runtime repair, deployment, workflow/schedule mutation, generator/assembly invocation, paid generation, public post or retry is approved/performed. Phone109 and conditional Go deployment/access gate remain unchanged.

Read `docs/evidence/2026-11-26-screenshot-restoration/investigation.md` and `README.md`. Canonical video source remains `/home/ubuntu/yfit-video-service` → `yfitai/yfitai-yfit-video-service`, clean main/GitHubdc56fac; runtime server last changedJuly18 and still defaults app_screens=true. Live health4.1.0 is not deployedSHA/cache proof. GETs to the **exact current** `yfit-videos/assets/app-screens/` Dashboard/Fitness/AI Coach/Medications keys returnedHTTP400 storageJSON404/Objectnotfound. OlderJuly notes instead name `yfit-videos/app-screens/`; do not restore to that obsolete folder. Source catches missing downloads and can render withoutscreens; encode-error fallback also removesall overlays. Current n8n API401/cloudsign-in prevent attribution to a specific currentrun. Deletion provenance is unknown; reviewed ongoing cleaner doesnot traverse assets/app-screens, so do not blame/disable it or changepolicies without evidence.

Original PNGs were not found in bounded local/canonical inventory. Four fresh1080×1920 **actual authenticated-page UI** candidates were prepared with fictional browser-intercepted data in an isolated local nonrelease web preview, not guest components' embeddedmockups or AIgenerated images. No live sign-in/data/LLM/backendcall; five attempted internal feature_analyticsPOSTs blocked beforetransmission. Capture completed withoutpageerrors. Exactfourpath/hash manifest and offlinevalidator10checks passed. Candidates/manifest/scripts/evidence are in the same canonical docs directory; upload and ownervisualapproval remainfalse. Seven othercatalogassets remainunchecked/unprepared. Needownerreviewofexactimages, then separate exactfourfile create-only uploadapproval with legitimateexistingstorageaccess, no overwrite/delete/bucket/policychange. Verify publicPNGs and next **normal** scheduledassemblyresult; no extra post/manualExecute/Retry/cache restart merely to test. Save preparation only on the existing isolated app featurebranch, never main-triggered deployment. Hub's newresume notes stayLOCAL due preexisting historicalcredential backupblocker.

## Go Deployment Authorization — November 26, 2026, 17:04 EST

Owner now explicitly approves verifying existing YFIT analytics access, followed by deployment of the tested Go-only repair to the current web app/admin **only once measurements can be verified**. Preserve phone Build109, current posting automation and canonical organization. One labelled Go consent/source test is approved after the access/deployment gate; no signup or manual report email. Ask separately for any new analytics authorization or credentials. This supersedes the earlier preparation-only/no-deployment scope below; it does not authorize bypassing the measurement gate or creating a different tracker/service.

Current17:06 verification: one bounded existing-credential read for app.yfitai.com /go, November19–25 completed UTC-5 days, returned401. Dedicated Umami read key remains absent. Cloud dashboard displays company-ipgroup IP-access denial, not a solved login. No credential/settings changes, auth fallback/retry, main merge, deployment or labelled live journey performed. Prepared app/admin branches remain clean and Build109 release fingerprints unchanged. Supported existing read access is the blocker; deployment approval is retained but conditional, not withdrawn or executed. Evidence: `/home/ubuntu/.manus/yfit-go-nov26/current-access-verification.json`. Private hub notes remain locally preserved due to the historical credential-entry backup blocker.

## Go Analytics Preparation — November 26, 2026, final offline validation

Owner explicitly approved **prepare and offline-test Go-analytics-only repair** at16:34, superseding the earlier no-Go-source-change scope below. NO production deployment, new analytics authorization/service, live tracking event/report email, signup/account/schema change, page redesign, posting/workflow alteration or phone release is approved. Canonical identities and clean app/admin plus remoteHEAD baselines were verified first; existing hub local notes were preserved. App/admin work is isolated on `fix/go-analytics-2026-11-26`, not main. Current live app remains Build109 and admin remains deployed9625740c until separately approved.

Prepared app source uses a shared public-entry analytics-consent boundary, manual sanitized pageviews with automatic tracker initialization disabled, bounded post-consent readiness queue, decline/withdrawal/storage guards, exact public hosts/routes, native/private/guest exclusion and StrictMode versus genuine return deduplication. The old custom Go visit is not added to pageviews; known social tags are allowlisted, missing/unknown tags stay unknown, no account/health/auth/PII fields enter marketing payloads. Existing Go links preserve only safe classifications; page content and destinations are unchanged. Read `docs/GO_ANALYTICS_PREPARATION_2026-11-26.md`.

App offline validation passed56runtime/actualmanagedtracker-fixture checks,13renderedconsent checks and8existingauth-entry checks, plus web build to a separate nonrelease directory. TargetednewJS/JSX ESLint passed; TSX is outside configured ESLint and is validated by build/render checks instead. Public version/manifest hashes unchanged, buildNumber109. The actual existing static trackerGET returned200 and confirmed supported manualobject/auto-track=false behavior in a mockedVM; no realpageview/collectionpost was made. Offlinetests are not live ingestion/dashboard/count verification.

Admin integration is now prepared and passed **135 mocked tests across six files** (101 existing plus 34 Go checks), TypeScript, build and whitespace checks. Optional dedicated read-key requests use the official `Authorization: Bearer <api-key>` contract, without retries, login or auth fallback; actual managed-server acceptance is still unverified. Independent exact-true scope gates remain unset. PDF/email/summary put the certified native visitor count for **app.yfitai.com/go** prominently, with separately labelled per-host counts. Cross-host unique visitors are never summed; combined pageviews require complete verified host coverage. Campaign-source counts are pageviews, not outbound clicks or unique people. Missing combined buckets remain null while valid per-host source rows stay visible. Historical v2 fixtures and report transports are preserved.

Read-only configured identity checks find matching existing app/report Umami website IDs at manus-analytics.com; the generic service key is present and the dedicated read key absent. Google Analytics cloud navigation redirects to Sign in; no YFIT property/tag/history/access or new authorization was verified. Denied reads and filter validation remain blockers. Next gates: legitimate owner property read access; native host/path/date/grain reconciliation; owner review of the tested diff, then separate production deployment and labelled live-journey approval. Private hub backup is blocked by a preexisting token-shaped historical note; do not use/display/push it, silently rewrite history or claim canonical all-main end-work. Preserve local hub work.

## Current Reporting Repair — November 26, 2026

**Approved/live update — 13:32 EST:** owner approved applying the reporting repair only at13:30. Admin main was fast-forwarded to tested `9625740c5e4381fca46e99c72424a53c525ca05e`, pushed and verified clean/localHEAD=GitHubmain. The existing Railway deployment now serves HTTP200 capabilities at both `admin.yfitai.com` and `yfit-admin-production.up.railway.app`, each returning `report-integrity-v2` and that exact revision. Managed checkpoint was saved after GitHubmain verification, version `9625740c`; no retired-site publication. This supersedes the pre-approval/not-live status below, not the missing-data limitations. No manual report generation/email, workflow execution/retry, app/Build109, social posting/schedule, tracking collection, account connection or storage setting change. Existing startup migration checks are preexisting; no schema/migration change was introduced.

**Weekly workflow verified/published by owner — 14:01 EST:** correct existing YFIT Weekly Analytics Report is separate from Social Media Automation v2. Owner copied full POST target `https://yfit-admin-production.up.railway.app/api/send-weekly-report`; screenshots show JSON `days:7` and weekly cron `0 13 * * 1`. Workflow timezone was Default America/New_York, meaning1PM fixedUTC-5 Manitoba in winter/noon in New York summer, despite8am node name. Owner approved timezone-only UTC correction13:53, confirmed correct analytics workflow13:55, then reports Saved/Published14:01; supplied images show Published and Etc/UTC. Existing cron/body/endpoint remain unchanged by approval; daily posting workflow remains untouched. This is owner-evidenced configuration publication, not authenticated published-version API export or a new execution/delivery test. Next scheduled start is Monday November30 at13UTC/8AM fixedUTC-5, with report dates November23–29. Do not repeat Save/Publish or Execute/Retry/Test Trigger.

**Logger checked read-only — 14:05 EST:** owner-shown Log Result directly prints legacy summary fields; no null-to-zero fallback is visible. Deployed response retains its referenced fields. Its 'report sent' wording means only email-provider acceptance when success:true, not verified inbox delivery; false includes rejected/unknown, and unknown must not be automatically resent. The left schema is labelled Preview/from last successful execution, not fresh report data. Logger remains unchanged; no execution/retry/email/extra publication. This supersedes the suspicion drawn from the inactive historical export's different logger.

**Current remaining gates:** live read-only getFullData at14:02 returned200/report-integrity-v2 and the correct seven completed dates November19–25. All six platforms are retained but none provides certified selected-period views/impressions; YouTube is stale. Website and Go counts are unavailable/null, not zero. Actual complete six-platform weekly views, certified Go arrivals, durable report history and inbox delivery remain unresolved. Next normal scheduled execution/inbox receipt must be checked without rerun. Website analytics access, then native date-specific feeds remain the useful reporting priorities before returning to content. Saved n8n API401/cloud sign-in remain blocked; owner-guided screenshots supplied current workflow evidence. App/hub notes stay on separate `docs/reporting-handoff-2026-11-26` backup branches, not GitHubmain; do not claim canonical all-main end-work. App/hub main and live app Build109 remain unchanged.

**Latest owner scope:** work on reporting now. Post/content changes and investigation of the missing previously added real app screenshots are deferred until reporting is complete. The six-platform link/native-insights checks were completed with owner guidance today; exact dated evidence is retained in the private hub. Do not reopen supplied screenshot attachments. Only the weekly report timezone correction was separately approved/published by the owner; no daily posting/schedule, retry, backfill, platform reconnect/verification or Go consent/event-collection repair is authorized.

**Canonical repositories are unchanged:** app/marketing/Go are `/home/ubuntu/yfit-app-full` → `yfitai/yfit-app`; reporting code is `/home/ubuntu/yfit-marketing` → **`yfitai/yfit-admin`**, not the retired marketing repository; docs hub is `/home/ubuntu/yfit-ai` → `yfitai/yfit-ai`. November26 startup passed canonical start-work, repository identity, clean/GitHub-main and local/live Build109 checks. The admin managed S3 origin is retained. No phone bundle or app functional code is changed by this repair.

**Repair implementation:** isolated admin branch `fix/weekly-report-integrity-2026-11-26` replaces the two conflicting AI report paths with one deterministic plain-language service. It preserves complete-day date ranges, native views/impressions/engagement/click definitions, source dates, freshness and null-versus-zero states. Followers are stocks, not growth; native engagement is not website traffic; no mixed-platform audience/impression headline or engagement percentage is manufactured. Pinterest native engagement, Pin clicks and Outbound clicks are retained. Website failures become unavailable, with dedicated `/go`/hostname read support rather than top-ten-page zero inference. The existing REST/tRPC procedure names remain compatible; accounting and posting source/configuration are untouched. Read admin `docs/REPORTING_INTEGRITY.md`.

**Still blocked, not an all-clear:** the current provider does not establish trustworthy date-specific weekly views for all six platforms. Useful native-calendar/source snapshots remain labelled context; stale/snapshot-delta totals do not become actual weekly views. Existing website access and managed-proxy filter acceptance remain unverified; consent/attribution collection defects are separate. Optional private original-input/PDF/hash/send-status archive code is implemented, but `REPORT_ARCHIVE_DIR` is not configured on durable production storage. Saved code or temporary files are not durable report history. Email API acceptance is not inbox delivery. No report was manually emailed or regenerated as an original historical attachment.

**Deployment state:** repair code passed local validation on the isolated branch, but is not applied to GitHub main or the existing Railway reporting service. Local capabilities identify `report-integrity-v2`; the existing live admin capabilities read returns404, so no live repair is claimed. Saved n8n API read at the instance origin returns401; its actual current weekly HTTP target/schedule cannot yet be verified. The inactive checked-in workflow export is historical, not the current published workflow. Cloud-browser read produced a blank n8n page, not authenticated workflow evidence. Production application requires owner approval; no deployment target/configuration change, new native authorization or persistent-volume setup was made.

**Final local validation and admin backup — 13:23 EST:** all101new mocked regressions across5files passed, along with TypeScript, the admin production build and whitespace checks. The real-data offline historical preview is7pages and was visually inspected; it is not a fresh analytics report or the original email. Two read-only food-search checks returned200/25items, and Build109's three release fingerprints remain unchanged. Admin commit `9625740c5e4381fca46e99c72424a53c525ca05e` was pushed to `fix/weekly-report-integrity-2026-11-26`; the branch is clean and its HEAD matches GitHub. GitHub admin main remains `7bfbdead`, so production is untouched. The required managed checkpoint was saved after this GitHub backup and returned version `9625740c`. Source implementation is backed up, not deployed, not fully measured and not canonical end-work complete. App/hub documentation use separate `docs/reporting-handoff-2026-11-26` backup branches to avoid an unapproved main-triggered deployment; never claim localHEAD=GitHubmain while these isolated branches remain unmerged. Canonical main-only start/end scripts will flag these branches: explain the preservation state, do not silently switch or merge to make scripts pass. Private hub evidence includes a copy of the historical preview and final validation/hash record; it is not a production report archive.

**Preserved unfinished items:** after reporting/data-access/deployment gates, investigate missing real app screenshots and posting content as requested. Prior fresh web/phone sign-in, payment entitlement/webhook/test-mode purchase, medication device follow-up, auto-reload/alerts and optional TikTok permissions remain open. Do not infer zero customer visits or marketing failure from unavailable counts. Earlier November17 handoffs below are historical; today's reporting-only authorization supersedes their audit-only boundary, not preservation/safety requirements.

## End-Session Handoff — November 17, 2026, 18:32 EST

**Owner decision:** stop work now. Resume the remaining five platform link checks tomorrow, one at a time, starting with Instagram, then Facebook, LinkedIn, YouTube and TikTok. Similar missing or incorrect links are a suspicion, not a verified five-platform defect. No further platform browsing, edits or posting tests are authorized by this shutdown. Begin next session through `/home/ubuntu/yfit-app-full/start-work.sh`, read this latest handoff and the current private hub notes, and follow all six rules. Earlier timestamped notes below are history; this section is the current handoff.

**Canonical workspaces remain unchanged:** main app and production marketing/Go source are `/home/ubuntu/yfit-app-full` → `yfitai/yfit-app`; admin is the misleading folder `/home/ubuntu/yfit-marketing` → `yfitai/yfit-admin`, with its Manus-managed S3 origin retained; private documentation hub is `/home/ubuntu/yfit-ai` → `yfitai/yfit-ai`. Startup verified identities, GitHub synchronization, clean trees and local/live Build109. No app/admin functional code, deployment configuration or phone archive was changed during today's analytics/link work. Admin remains at its previously managed-saved `7bfbdead` repair; no new managed checkpoint is needed unless that code changes.

**Today's processing and measurement results:** the owner reports all six platforms posted November17, corroborated by six successful provider publication records and independently readable public posts. This verifies recovery for today's posts, not every internal stage or all-system readiness. The YFIT analytics audit found ignored reporting windows, account/lifetime totals mislabelled as weekly/post results, dropped native click/freshness/missing-data labels, and misleading AI statements. Website stats requests were denied while the admin wrapper displayed zeros, so actual historical website visits remain unknown, not proven zero. Direct Go/auth consent/readiness and funnel-attribution gaps remain unrepaired. Native screenshots establish real platform viewing activity but require like-for-like periods and metric definitions. Instagram Last30days shows110views/107viewers/8interactions from1engagedaccount; this is not8prospects or website clicks. Google opened an older Roga Drone property, not a verified YFIT property. Full report reconciliation and measurement repairs remain pending. Read `docs/ANALYTICS_COMPARISON_2026-11-17.md` and `docs/NATIVE_SCREENSHOT_COMPARISON_2026-11-17.md`.

**Pinterest's actual repairs and boundaries:** exact Pin1089730441275778376 had Website empty while its description contained the Go URL. Its displayed native metrics were2impressions/2Pin clicks/0outbound clicks in the shown context; that is not proof of zero website visits everywhere. The owner filled and saved the Pin Website at18:16. The owner then added Form-Data `pinterest_link` to the existing `Upload-Post — Post Video` node `upload-post-v` in workflow `h7bRds9UOUfmP36F`, and confirmed publication at18:29 with a visible Published indicator. Intended value is `https://yfitai.com/go?utm_source=pinterest&utm_medium=social&utm_campaign=organic#quick-setup`. Full field text is clipped in screenshots; exact persisted full value, duplicate-name audit and provider acceptance were not independently established. The offline test validates proposed literal-field/FormData behavior on fictional fixtures only. No duplicate public post, Execute, Retry or backfill was performed. Do not add/publish the field again.

The **Pinterest profile** remains separately verified/claimed at `www.yfitai.com`; it bypasses the initial Go step. A signed-out root-domain check rendered marketing; direct `https://app.yfitai.com/go` rendered public Go without login. These direct checks are assistant test visits, not customer traffic or a Pinterest referral test. Owner approval to change the profile link did not authorize unclaiming the domain. Preserve the claim, existing Pin associations, DNS and verification; no profile update was saved. Browser access to the owner's session was inconsistent, so user-guided edits supplied the live confirmation. My Browser is currently marked skipped; do not return to it without an explicit user request.

**Next verification gates:** first inspect tomorrow's existing normal6AMManitoba/11UTC run for six terminal platform publications and a new Pinterest Pin with Website automatically populated and a working Go destination. Do not manually run/retry/backfill or repeat scraper/generator one-shot tests. Then inspect the other five platforms sequentially: actual clickable surface, exact href, redirects, Go versus root/marketing/dashboard landing, retained attribution and signed-in/signed-out context. Record test timestamps and separate our visits from customer traffic; ask before any newly identified platform/account/configuration repair. Keep content/video-format work deferred. Read `docs/PLATFORM_LINK_CHECKS_2026-11-17.md`. No timer, monitor or reminder is created; the owner checks the normal run manually.

**Still open after links:** native analytics versus correctly scoped YFIT reports, original PDF/email delivery/history, website-stat availability/consent/attribution fixes and correctly identified GA property; completed fresh Google/email sign-in and dashboard tests on web/phone; Stripe entitlement/webhook/ownership defects and controlled test-mode purchase; deeper medication/device checks, auto-reload/error-alert investigation and TikTok optional first-comment permissions. None receives an all-clear from today's publication or Pinterest configuration. This end-work is documentation-only: save correct repositories, verify every clean tree and localHEAD=GitHubmain, preserve admin S3 origin, and stop on any failure. Do not use the retired marketing repository, force-push, discard work, consolidate or change deployments.

**Current Pinterest repair status — 18:29 EST:** owner added `pinterest_link` to the existing Form-Data Upload-Post — Post Video node `upload-post-v`; field screenshot18:26 shows correct name and approved root-Go/UTM URLprefix, full Value clipped. Owner subsequently confirmed Published; screenshot shows existing **YFIT Social Media Automation v2 /h7bRds9UOUfmP36F** with Published indicator. IndividualPin1089730441275778376Website previouslyowner-saved. Treat as owner-confirmed configuration publication, not provider delivery or assistant deployment. Nextnormal6AMManitoba/11UTC run must prove autoWebsite/VisitGo and sixplatform publication; exactfullnodevalue/duplicates and viewerclickthrough notindependentlyaudited. Do notadd/publishagain orExecute/Retry/backfill/testpost. Profileverified`www.yfitai.com` remainsclaimed/unchanged; noUnclaim/DNS/rootredirect. Readcurrent `docs/PLATFORM_LINK_CHECKS_2026-11-17.md`, privateevidence `owner-workflow-published.json` and twooriginalsnotreopened. NextsequentiallinkauditInstagram(profilelink→actualGo, context/timestamp;captiontextnotautomaticallyclickable). Otherplatformrepairsneedapproval. Noapp/adminsource/deploy/bundlechanges; Build109same. Supersedes earlier futuremappingnotpublished statements, not any pending validation.

**Latest18:16EST owner Pin save:** ownerconfirms exactPin1089730441275778376 Websiteupdated/saved; screenshot populatedapprovedGoURLprefix/fullvaluevisuallytruncated. Publicread nowVisit/yfitai.comlabel, exactclickhrefnotextracted; nooutboundclick made. Save isownerconfirmed, notfullclickthroughpass. Live n8n node **Upload-Post — Post Video / upload-post-v** inexistingh7bRds9UOUfmP36F usesPOST`https://api.upload-post.com/api/upload`, inputIsDryRun?; screenshotendsinHeaders, BodyParametersnotyetseen. Nextcentralpanescroll toSendBody/BodyContentType/BodyParameters, omitallheaderkeys; inspectexistingdestinationbeforeedit. ExactAPIdefines`pinterest_link`; noautomaticmappingrepair/publish yet. DON'TExecuteStep/Retry/publictest. Scraper/generator/otherplatforms/schedule/dryrun/claimedprofileunchanged. ReadlatestmainPLATFORM_LINK_CHECKS. Imagesnotreopened. SupersedesoldercurrentPinsavependingstatements; Build109same.

**Latest18:04–18:06EST claimed profile lock:** owner approved exact profileWebsite`https://app.yfitai.com/go` at17:57, but no save made. Owner screenshots show verified`www.yfitai.com` disabledWebsite field, Claimpage`yfitai.com` withUnclaim, noGo pathinput. Pinterestcommunity responder says unclaim to unlock; officialclaimguide warns associatedPins loseconnection toaccount onunclaim. No supportedclaim-preservingedit established. DO NOTunclaim/claimextra/removeverification/DNS/rootredirect/DOMbypass; profileeditapproval doesnotauthorizeclaimremoval. Safestnear-term retainclaim, finishapprovedcurrentPin/futureuploaddestinationrepair, or askPinterestSupport aboutprofileURLwhilepreservingclaim. Userimages not reopened. Main `docs/PLATFORM_LINK_CHECKS_2026-11-17.md` latest section/evidence records official sources. No publicPin/profile/workflowrepair complete; no otherplatform tests complete; Build109same. Earlier missingprofileapproval/browser-only diagnosis superseded, not prior evidence.

**Latest 17:52–17:54 EST profile-link clarification:** Pinterest public profile Website independently resolves to `http://www.yfitai.com/`, not `/go`; owner says it opened their signed-in app. This is separate from exactPin's emptyWebsite. Fresh isolated-browser root renders marketing for logged-out context, canonical `https://app.yfitai.com/go` renders public feature-exploration, no login. Appsource routes rootlogged-in→Goals/Dashboard, rootlogged-out→LandingPage; explicit`/go` retained inbothsets. Ownerexactchain notcaptured; guestcontext nottested. Read `docs/PLATFORM_LINK_CHECKS_2026-11-17.md`. Two directdestinationbrowserchecks22:53–22:54UTC aretesttraffic, notactualPinterest-click/referralorcustomerproof; nooptionalconsent/forms. ProfileWebsite→explicitcanonicalGo is recommended foragreedfunnel but is a separate publicprofilechange requiringapproval; approvedPin/futureuploadrepair still notsaved. MyBrowsermarkedskipped duringpubliccheck; don'treturnwithoutuserexplicitrequest. Image not reopened. Build109 unchanged.

**Current authorization and blocker, 17:41–17:42 EST:** owner approved repairing this Pin and future Pinterest destinations at17:39, then approved actual six-platform link checks one at a time after Pinterest. Read `docs/PLATFORM_LINK_CHECKS_2026-11-17.md`. Connected My Browser Pinterest still explicitly signed out at17:42; n8n also needs login, so NO Pin save/workflow edit has occurred. User's already open signed-in editor can perform the exact approved Website-only save as an alternative. Sequential proposed order after Pinterest: Instagram, Facebook, LinkedIn, YouTube, TikTok; record actual link surface/redirect/finalGo/UTM/browsercontext and UTC timestamps, label tests notcustomers. Other-platform repairs/reconnects require new scope approval; no signups/payments/public duplicateposts/backfill. App/admin/deployments/Build109 unchanged. This supersedes earlier pending-approval and no-link-tests-authorized statements, not any earlier failure evidence.

**Latest confirmed issue, 17:36 EST:** owner editor screenshots for Pinterest Pin1089730441275778376 “Overcoming QL Pain: My Fix” visibly show an empty **Website** input; Go URL exists only in Description. Current Pin destination is therefore confirmed absent in this editor, no longer merely suspected. Two images not reopened; private evidence `pinterest-empty-website-confirmation.json`, updated native comparison. Exact recurring live n8n cause and older Pin scope remain unverified. No repair saved. Await approval to fix this Pin Website and/or current automatic `pinterest_link` using existing description URL `https://yfitai.com/go?utm_source=pinterest&utm_medium=social&utm_campaign=organic#quick-setup`. Inspect current deployed workflow, not old exports; preserve all other settings/platforms/schedule. No mass backfill/delete/duplicate public test posts. No app/admin/deployment changes; Build109 unchanged. Latest note supersedes earlier pending-Link-inspection instructions below.

---

## Current Analytics Audit — November 17, 2026

**17:28 EST account/link follow-up:** owner sees Go URL only in exact Pinterest Pin1089730441275778376 description, no visible clickable destination. Official Pinterest separates Description and Link; Upload-Post video API uses `pinterest_link`. Historical July n8n export lacks explicit video `pinterest_link` and maps `destination_url` into `url` on a separate text branch; older April export has no destination mapping. These are historical files, not evidence of the current deployed video request. Video service is assembly-only. Existing n8n workflow opened in My Browser redirected to sign-in, so live body-field check is blocked. Next smallest evidence: existing Pin ellipsis → Edit Pin → Link field, without saving; then sanitized live Upload-Post body parameters, no headers/keys. Do not deploy an old export or alter/post/backfill. Instagram account Last30days now independently shows110Views/107Viewers/8Interactions/1Accountengaged and top-content Nov17/18views. 110/8 numerically matches received weekly110“Impressions”/8Engagement, reinforcing confirmed ignored-window/relabelled-metric bug, not identical snapshot proof. Eight actions involve one account, not eight prospects; own-comment contribution unknown. External taps still not shown. Read updated `docs/NATIVE_SCREENSHOT_COMPARISON_2026-11-17.md`; new originals and `owner-account-link-followup.json`, source/official notes in private evidence `pinterest-link/`. Images not reopened. No source/config/consent/Go redesign approved; Build109 unchanged.

**17:18 EST follow-up:** exact PinterestPin1089730441275778376 Overall analytics fordisplayedOct18–Nov17 shows2impressions/2Pinclicks/0saves/**0Outboundclicks**. This is the first native-labelled outboundzero foronePin, notverifiedaccount/sixplatform/websitezero; savedPinLink/destinationstillnotinspected. Instagramsame4032347692033195087insightspath lowerpanelconfirms1comment/1interaction/0likes/0saves/0shares/1accountengaged/0profileactivity/0follows; NOexternal-linktapfield, so don'tinferwebsitezero. Twoimagesnotreopened peruserinstruction; evidence `owner-outbound-followup.json`, updatedmainnativecomparison. Nextread-onlyPinterestexistingdestinationfield(withoutsave/trafficclick) andInstagramaccountExternal-linktaps/dates ifavailable. Source/settings/Build109unchanged; no repairapproval or productiontest.

**17:08 EST owner native screenshots, newest:** ten unique screenshots received across six platforms. Read `docs/NATIVE_SCREENSHOT_COMPARISON_2026-11-17.md`; evidence/private originals and transcription are hub `docs/evidence/2026-11-17-analytics/owner-native-screenshots.json`. YouTubecurrentShort71/72views/1comment, channel474views/last28days/4subscribers; InstagramReel18views/17viewers/1interaction/1comment withdate/mediaIDmapping notfullyvisible, profile0followers/separateGolink; FacebookOct18–Nov16native498views/6engagement=6comments/0follows, latestcard18views butexactIDnotvisible; PinterestexactcurrentPin1impression/1Pinclick/realtime30days, thirdlockedunlabelleddash notoutbound0; TikTok22cumulativeprofilelikes/0followers/latestgrid0; LinkedIn0newfollowers/0postimpressions and22searchappearances inlast7daydashboardcontext/exactboundariesunknown. These support nonzero platform activity and reportstock/window/missingmetricissues, not equal simultaneouspost/accountmetrics or prospectivecustomer counts. Owner comments/testviews may contribute. None displays a clearly labelled externalwebsite-click metric. Next easiest: PinterestSee morestats/Outboundclicks, InstagramProfileactivity/external-linktaps withrange andactualdefinitions; TikTokexistingWebsitefield read-only, notbioURLtext alone. NativeaccountNov9–16 needed for originalreport, today'spostseparatebaseline. Still no source/consent/tracking/provider/credential/reconnect/production-event changes approved; Build109 unchanged.

Canonical startup verified app/admin/private hub identities, clean trees and GitHub main agreement; Build109 remains current. Owner reports all six platforms posted today. Six successful provider publication rows and independently readable public posts corroborate November17 recovery (approximately11:02–11:05UTC). This does not certify every internal pipeline stage or all-system readiness. Do not repeat the scraper/generator tests, manually post/backfill, alter the published UTC schedule, or investigate video format/screenshots yet; the owner expressly deferred content.

Read `docs/ANALYTICS_COMPARISON_2026-11-17.md`. Live social requests for7days and30days returned identical figures and entire series because the selected window is not applied. Account/profile totals are not today's post insights or weekly deltas. The mapper discards metric labels, missing/unsupported/stale flags and native click fields. YouTube returns stale/quota-limited data; Pinterest account snapshot has105Pin clicks and0outbound clicks, not105website visitors, while its115native-definition engagements become10generic report actions. Missing/unsupported fields must not be presented as observed zeros.

The owner supplied screenshots of the received report headed **November9–16**, not today's posts. Its575reach/48engagement/11followers/approximately6.6Kimpressions totals add up, but the selected-period provenance remains unreliable. AI twice calls TikTok engagement0 despite its row22, calls total followers new growth, and equates engagement with clicks. No new posts during that week does not preclude views on old posts. Current REST versus tRPC prompts differ; actual original PDF/email/execution/input correlation is needed before claiming stale deployment or reused reports. Owner receipt screenshots establish receipt of the shown report, not a complete delivery ledger.

Direct website stats reads returned401; the user's browser dashboard returned a separate company-ipgroup denial. The live admin wrapper returns fresh-looking zeros with no availability/error signal, and source fixtures demonstrate denied reads can cause this. The particular live upstream branch and real visitor totals are unverified. Fresh direct /go/signup/login entrants lack a consent prompt there and cannot initialize tracking without prior origin-local acceptance. The one-shot Go custom event can also be lost before tracker readiness. Preserve declined-consent behavior. Bare full-site/demo/guest/OAuth navigation loses incoming query attribution; the direct Go signup five-UTM path and corrected signup tab remain intact. Google opened older Roga Drone property, not verified YFIT, so its zeros are not YFIT evidence. **Actual outbound clicks, /go arrivals and signup conversions remain unknown—not zero.**

Next: owner will send native screenshots one platform at a time. Capture exact November17post/account identity, metric labels, lifetime/selected window and capture time; website/outbound clicks separately where offered. For historical report reconciliation request native account November9–16 and original received PDF/email, not regenerate. Pinterest Pin clicks versus Outbound clicks are especially useful. Need authorized read access to existing correctly scoped website data and identification of the actual Google report/property. All six native private-performance comparisons remain access-limited; public follower matches/YouTube71public views are not private insight clearance. Repairs, production test events, account reconnects, changes to consent/access policies/credentials, report sends or workflows require separate approval. This audit changed documentation/evidence only; preserve existing main/admin/hub remotes and admin managed S3 origin. Private evidence: hub `docs/evidence/2026-11-17-analytics/`.

## End-Session Handoff — November 16, 2026, 18:18 EST

**Default next workspace:** `/home/ubuntu/yfit-app-full` → `yfitai/yfit-app`, with the live marketing page and /go inside this app. Admin remains `/home/ubuntu/yfit-marketing` → `yfitai/yfit-admin` with its Manus-managed S3 origin preserved; private hub is `/home/ubuntu/yfit-ai` → `yfitai/yfit-ai`. Keep the existing monopro organization and deployment targets. No retired marketing repository, consolidation, force-push, discarded work or new deployment is authorized by this shutdown. Begin next session through canonical start-work and read this handoff, the hub notes and all six rules.

**Today’s actual results:** startup confirmed canonical repositories clean/synchronized and local/live Build109. Owner rechecked the six platforms and found last posts October31; a bounded read-only provider batch confirmed no November history in the current account and all six connections without required reauthentication. Owner n8n execution1203 shows the scraper completed, then content generation failed with OpenAI429 insufficient_quota/credit_balance_exhausted. November14–16 displayed starts06:00 support the corrected schedule. The earliest November failure and exact November14/15 errors were not independently established.

The owner’s OpenAI overview showed zero balance despite auto-reload being enabled. The owner purchased credits and reported $10 balance. Following explicit approval, owner-provided deployed generate-social-content v2.2.0 Code matched canonical source, and an offline actual-source test verified dry-run guards. Exactly one live paid generator-only POST at23:00:28UTC returned200/success:true/dry_run:true/sixcompleteuniqueplatformitems. No retry; provider read after the test found0uploads/0inprogress in its test window. No persistence, audio, assembly or public-posting test was performed. The owner copied the n8n generator URL, confirming it matches the tested generate-social-content endpoint. No URL change or further generation request is needed.

Owner-observed generate-social-posts is a separate undocumented deployed endpoint; its editor is blank and its overview shows zero invocations only in the selected one-hour window with delayed-stat warning. That does not prove global disuse or absent deployed code. It was not called, changed or deleted. Leave it alone; it does not obstruct checking the known current generator node.

**Next session, in order:**
1. Owner will inspect the next normal run on **November17, 6AM Manitoba / 11UTC**. Verify actual persistence, voiceover, assembly and six terminal public post URLs/statuses. A green execution or HTTP success is not sufficient publication proof. If failed, inspect the first failed node; do not Execute/Retry/backfill without separately approved scope. Do not repeat the scraper-only or paid generator-only tests.
2. If all six posts publish, follow `docs/SIX_POST_ANALYTICS_VERIFICATION_PLAN_2026-11-16.md`: compare each exact post’s native analytics against YFIT/Upload-Post data using dated snapshots, matching periods and metric definitions. Distinguish post/account/lifetime/weekly measures; unavailable stats are not zero. Verify Monday PDF window, actual email receipt and retained report history. Then establish real website clicks/pageviews/signup attribution through /go → live marketing → signup before changing marketing strategy.
3. Still unfinished: auto-reload/depletion cause and error-notification delivery; earliest November failure; TikTok optional first-comment permission; native/web fresh Google/email sign-in and dashboard/session return; authenticated admin report display and report completeness/stat-to-zero/date-window/PDF issues; Stripe entitlement/webhook/ownership risks and a controlled test-mode purchase; deeper medication weekday save/reload/off-day/history/combination-print checks. No all-system or beta-ready clearance is claimed from today’s generator test.

This end-work request authorizes documentation/evidence preservation only. No code, workflow/provider settings, deployments, financial/patient data or phone bundle was changed today; **Build109 remains current**. The owner will check tomorrow manually; no Manus monitoring/reminder job was created. App/admin/hub are to be committed and pushed by canonical end-work, with clean-tree and localHEAD=GitHubmain checks before announcing success. Admin code is unchanged from its already managed-saved repair, so no new managed checkpoint is required for this docs-only shutdown. Detailed evidence and access limits remain in `docs/SOCIAL_POSTING_STOPPAGE_2026-11-16.md`, `docs/GENERATOR_ONLY_TEST_2026-11-16.md` and private hub evidence folders.

## Current Social Posting Blocker — November 16, 2026

**18:14 EST next-session decision:** the owner will check the next normal scheduled run tomorrow, November 17 at **6 AM Manitoba / 11 UTC**, calculated from the existing published UTC cron. If all six posts publish, compare each exact post individually with native-platform analytics and YFIT/Upload-Post reporting. Read `docs/SIX_POST_ANALYTICS_VERIFICATION_PLAN_2026-11-16.md`. Capture six public URLs/IDs, publication times and dated native/report snapshots; compare matching metric definitions and periods, never account/lifetime totals against post/weekly results. Missing/API-unavailable data is not zero. Verify Monday PDF window, actual inbox receipt and retained history before trusting unchanged totals or diagnosing marketing. Website clicks/pageviews/signup attribution follows processing/measurement verification. The owner checks manually; no Manus timer, reminder, unattended monitor, additional model call or public post is created. If the normal run fails, inspect the first failing node instead of retry/backfill. Current source/settings/Build109 unchanged.

**18:09 EST caller confirmation, latest:** owner copied n8n Call Supabase — Generate Content URL exactly ending `/functions/v1/generate-social-content` on the expected YFIT Supabase project; preceding screenshot shows POST. It matches the successful isolated test endpoint and is not `generate-social-posts`. No URL change, generator retest, extra purchase or deletion is needed. This is owner editor-field evidence, not an independently read published-version export. Owner screenshots of `generate-social-posts` show blank Code/files, age"a year ago" and0invocations in selected1hour/delayedstats; do not infer globalsafety/obsolete/noactualdeployment from this. Leave it unchanged; no need to resolve that unrelated function before observing the current pipeline's next normalrun. Generationclear; persistence/audio/video/sixterminalpublicationresults remain nextprocessinggate. Reports follow per user priority, including MondayPDFdelivery/history/realmetrics after postinggate. No new invocation/settingchange performed while confirmingURL.

**18:00 EST generator verification, latest status:** owner approved one paid generator-only test at17:51. Supplied deployed `generate-social-content` v2.2.0 Code exactly matches normalizedcanonical source and contains booleantrue dry-run guards on database saves/n8n handoff. Offline actual-source mocked test proves true-mode0writes/0webhooks and false-modecontrol6mockwrites/1mockwebhook, zero network. One live POST dry_run:true at23:00:28UTC returned200/success:true/dry_run:true/sixcompleteuniqueplatformitems in9.259sec; no retry. ProviderGETtestwindow0history/0inprogress. This restores testedgeneration, NOT fullpublication/persistence/audio/video. Evidence/privateone-shotledger prevents accidentalrepeat; no exactpaidcostclaimed. Read `docs/GENERATOR_ONLY_TEST_2026-11-16.md`. Owner notices separate deployed `generate-social-posts`; no currentrepo caller/directory/reference found, so unknown/untracked, not provenobsolete. It was notinvoked/changed/deleted; obtaindeployedCode and safe livecallerpath before cleanup. Exactn8nnodeURL stillnotretrieved. Build109 unchanged; no paidtestrepeat, Execute/Retry/publicpost/backfill. Next normal6AMrun needs sixterminalpublicationresults; autorecharge/alerts stillopen.

**17:49 EST billing update:** owner reports successful manual payment and API balance now $10.00. This is owner-confirmed balance restoration, not a successful post-payment generator/video/publication test. Prior billing screenshots show YFIT AI $0 balance, auto-reload ON ($5 trigger/$10 target/no monthly reload limit), one paid invoice October6,2025, inactive grant $0/$10 with no displayed expiration, November spend $0 against $120 limit, and October16–31 usage92,383tokens/89requests. Saved card looks correct per owner; do not infer expiration or why auto-reload failed. Next normal-run verification, or separately approved isolated paid generator test after deployed dry-run safety is verified. No full n8n Execute/Retry, public post, backfill, new charge by assistant, key/config change or build increment performed. Auto-recharge cause and error-alert delivery remain open.

The user rechecked all six social platforms and reports last posts October 31, including no recovery after November 13. Fresh bounded Upload-Post reads agree: eighteen October 29–31 publication-evidence rows, no November records through November 16 at22:30:59UTC, all six accounts connected with reauth_required false. TikTok optional first-comment capability remains a separate issue, not a six-platform publication failure. Read `docs/SOCIAL_POSTING_STOPPAGE_2026-11-16.md`; sanitized evidence is in private hub `docs/evidence/2026-11-16-social/`.

Owner-supplied n8n execution1203 screenshot establishes the current cause: November16 displayed06:00 run completes the scraper and fails at Call Supabase — Generate Content with OpenAI429, type insufficient_quota, code credit_balance_exhausted, and no credits remaining. The shared generator precedes saving and voiceover/assembly/provider posting, so this billing obstruction stops all six. November14–16 starts are displayed06:00, supporting the corrected schedule; exact November14/15 errors and the initial November1 cause remain unverified. Do not retroactively classify every missing day as exhausted credits. Earlier duplicate-URL scraper failure and this downstream quota failure are separate blockers.

Next check is processing after the owner-confirmed top-up, not another purchase. Read-only billing screenshots are now recorded; reason for depletion, auto-reload behavior and error-notification delivery remain unverified. No recharge/spend setting, key change, model switch, retry, manual generation, public post or backfill was performed by the assistant. Reports are deferred until posting is restored and six terminal outcomes are verified. Existing source-level generator observability defects remain separately recorded; funding alone does not clear downstream processing.

Canonical startup completed; main/admin/hub/video identities, clean trees and HEAD=GitHubmain verified. Local/live manifest/app metadata identify109; release archive checksum matches manifest. n8n API made one GET and returned401; browser remained at sign-in, so do not claim authenticated execution export. Screenshot evidence is sufficient for the selected current failure. This investigation changes docs/evidence only; Build109 and all app/admin/workflow/deployment settings remain unchanged.

## End-Session Handoff — November 13, 2026, 17:57 EST

**Owner phone observation:** the owner reported seeing the new-version banner, tapping it, opening the app, and that the medication changes appear in effect. This is positive owner-reported loaded-code/visual verification after the published Build109 release. The owner will review more this evening. No screenshot/build badge, native installed-bundle identity, medication save/reload, selected-day/off-day dose behavior or compound report was independently verified. Do not ask for another upload or SQL run; preserve the distinction between this observation and a full device test.

**Today's actual completed decisions/results:** repaired and deployed web callback/signup entry and the admin eager-login URL crash; full fresh account login remains unverified. Compared owner-supplied live scraper code against GitHub, repaired duplicate-safe inserts, and owner deployed to the same existing Edge Function. One specifically authorized scraper-only test returned HTTP200/10 saved articles; no generation, manual public publishing, retry or backfill was invoked. Owner approved/saved/published the existing social workflow's UTC cron `0 11 * * *`, giving6AM Manitoba/MBT year-round. Owner applied nullable medication weekday/ingredient fields, which passed a zero-row schema read. Medication feature merged/deployed, then explicitly approved Build109 published with repaired update staging, native banner and fresh packaging. Live ZIP/manifest checksum/root metadata and legacy/primary web bootstrap checks passed; sequential foodsearchHTTP200/fiveapple results.38 update regressions,75 medication regressions,11 form/print/PDF groups,8 auth-entry checks and both builds passed. Exact evidence and limits are in the current release/feature/scraper/schedule/root-cause reports and private hub.

**Next session, in order:**
1. Review the owner's evening medication observations; verify chosen weekday persistence, due/off-day controls, preserved taken history, exact combination strengths and grouped provider print/PDF. Do not modify a real medication record on the owner's behalf without a designated authorized test. The checker remains limited and does not grant clinical clearance.
2. Inspect the next normal November14 social execution (11UTC/6AM Manitoba), scraper/generator/assembly stages and six terminal provider publication URLs/statuses. A green workflow or HTTP success is not publication proof. Do not trigger/retry/backfill without separate authorization. TikTok optional first-comment reconnection remains open.
3. Recheck actual web/phone sign-in and authenticated admin report display/delivery. Fresh Google/email login, native return/session transfer, received email evidence and report integrity are not cleared by the owner's existing-session app opening. Annual cache completeness, unavailable-stat-to-zero handling, date-window/PDF issues and delivery access remain open.
4. Continue approved payment investigation/repair planning: missing success route, expired entitlement and webhook/ownership risks remain unresolved; no real test-mode purchase completed and no production charge authorized. After processing/measurement works, identify the user's Google report type and establish actual clicks/pageviews/signup attribution before diagnosing marketing success/failure. No GA4/GTM setup was established in this session.

No broad all-system/beta-ready pass is claimed. Default next work is canonical main app `yfitai/yfit-app`; live marketing and /go stay inside it. Keep separate existing repositories under the private yfit-ai monopro hub, retain managed admin S3 origin and existing deployment targets, and never revive retired marketing. Edge-function automatic release remains a separately proposed/unimplemented improvement. The owner requested docs-only shutdown followed by canonical end-work; no new code, deployment configuration, repository consolidation or data changes are authorized during this shutdown.

## Current Android Release — Build 109, November 13, 2026

The owner explicitly approved publishing Android live-update Build 109 at 17:29 EST. Build 109 is published and independently verified from the actual legacy update host; release commit `c3458d9a235bd8766e1a37ffe6f63a450261d296`. At17:57 the owner reported tapping the new-version banner and seeing the medication changes in the app; exact native-bundle/build identity and deeper device behavior remain unverified. Current metadata and downloaded archive root identify 109, superseding older Build108 statements as current release state. Read `docs/ANDROID_BUILD_109_2026-11-13.md` and the medication feature report. Use only the existing main app/GitHub/Vercel/legacy update URL; no APK, ADB, Android Studio, reinstall, app-data clearing or provider/native configuration change was authorized/performed.

Release preparation found two actual updater defects: the active108 ZIP uses constant `production` and expects an ID from the void Android LiveUpdate7.4 download API, so it never stages; the packager includes the prior ZIP and updates an existing archive with stale files. The corrected service validates read-only release metadata, uses unique build IDs, reuses verified listed downloads, explicitly stages after void success, guards downgrade/concurrent checks and never deletes user/bundle data. The native banner waits for real staging/reload and displays an executing-HTML build badge, not remote/pending metadata. Browser update behavior is preserved. SHA256 uses the inspected Android7.4 hexadecimal comparison; no iOS checksum/native signing change. Mutable update URLs have no-store headers.

38 isolated updater/service/banner/packaging regressions,75 medication regressions,11 doctor-print/form/PDF groups,8 auth-entry checks and scoped lint passed. Final native/web builds passed. Fresh109 ZIP has4,669,200bytes, SHA256 `56e835d94229b4d41efc507fd656f935852d54564f02ed29e87b934dd5bce0c9`, no nested ZIPs and no recognizable private credentials in checked text. Build incremented108→109 exactly once; a guarded rebuild-current109 refreshed the same number. Vercel build:web does not bump it.108 remains in Git at pre-release`b3946dc` and private rollback copy.

Live checks at22:49:04UTC: legacy manifest/ZIP HTTP200 and matchingSHA/root109/CRC/native-relativeassets/no-storeheaders; both legacy and primaryapp hosts serveHTML109/repaired `index-Dhz1AcCw.js` JavaScript. Sequential foodsearchHTTP200/fiveapple results. Safe private evidence `docs/evidence/2026-11-13-build109/live-publication.json` explicitly leaves actual_phone_tested false. Publication is complete; owner phone check is the next gate, not another upload or SQL run.

An archive cannot repair older executing broken JS. The existing legacy-host web deployment provides a possible no-reinstall bootstrap only if the installed binary actually uses the repository's remote server.url. Installed configuration/state is not verified. Do not treat upload/badge/remote manifest as proof of native ZIP installation; owner must open on Wi-Fi, allow download, close/reopen and check109 badge plus weekday controls. If still old, request screenshot/client identity, not uninstall/data clearing. Native Google/session transfer, authenticated medication persistence, report delivery, payment and normal six-platform execution remain separate unverified gates.

## Current Session Workflow — November 12, 2026

The sandbox was reset, but the canonical main-app source and private documentation hub were restored from GitHub. The admin workspace was restored from its managed origin and confirmed against GitHub. The user authorized the Manus Connector for the four active repositories. No repository was recreated, consolidated, deleted, or moved; the retired marketing repository remains untouched.

Both `start-work.sh` and `end-work.sh` now use the authorized GitHub CLI connection without a PAT prompt, plaintext credential files, or credentials embedded in remote URLs. Repository-local Git identity is used instead of changing global Git settings. The startup authentication change was saved as `33748df`; the companion end-work change is saved with this session's documentation.

End-work checks canonical repository identity and the `main` branch before saving, commits/pushes the app, admin and private documentation hub, rejects recognizable credential values in newly staged lines, and confirms all three working trees are clean and match GitHub. Failed checks or pushes must stop the workflow rather than report success. The admin managed S3 `origin` is retained; GitHub backup uses the separate `github` remote. If admin source changes, its managed workspace checkpoint must also be saved through Manus, not by a terminal S3 push. Older absolute prohibitions on checkpoints in historical notes must not override this managed-origin synchronization requirement.

**Current mapping overrides historical marketing references below:** `/home/ubuntu/yfit-app-full` is `yfitai/yfit-app` and includes the live app, current marketing homepage (`src/pages/LandingPage.tsx`), `/go` page (`src/pages/GoPage.tsx`), and translations (`src/lib/i18nResources.js`). `/home/ubuntu/yfit-marketing` is actually `yfitai/yfit-admin`. `/home/ubuntu/yfit-ai` is the private documentation hub. `yfitai/yfitai-yfit-video-service` remains the separate Railway service. `yfitai/yfit-marketing` is retired and must not be used for current website changes.

The six rules remain mandatory: read this reference; verify the repository; check the bundle number; never add `outputDirectory` to `vercel.json`; test food search around API changes; edit translations only in `src/lib/i18nResources.js`. Food API checks must be sequential, not parallel. At the November12 restart, build metadata was **108 (August11,2026)**; the later explicitly approved current release is **109**, detailed above. Local compilation must bypass the version-bumping `prebuild` lifecycle when no new bundle is authorized.

Copyable prompts are in `docs/SESSION_PROMPTS.md`. Restart verification evidence and explicitly untested items are recorded in `docs/RESTART_VERIFICATION_2026-11-12.md`. Passing build/endpoint checks is not equivalent to signed-in mobile, financial, report-delivery, or social-posting verification. Historical documentation inconsistencies and any tracked legacy credentials require a separate approved cleanup; never use, repeat, or copy old credential values into current work.

**Restart checks completed:** the main Vite compilation and focused food-proxy contract tests passed; production app, marketing and `/go` rendered; sequential apple/chicken food requests returned HTTP 200. Admin synthetic/mocked tests (21), type-check, build, sandbox database constant SELECT, committed accounting artifacts and public health checks passed. Video source matched GitHub, syntax passed and Railway `/health` returned HTTP 200. The private hub's accessible Git history was verified. Both session scripts passed syntax checks and eight mocked save-safety scenarios. End-work also verifies the optional video-service checkout when present.

**Do not claim the entire app is cleared:** unresolved findings include raw app-tour translation keys, direct signup opening the Sign In tab, marketing signup-domain and policy/Terms navigation inconsistencies, and source-level admin report-endpoint authorization concerns. Real Google sign-in/callback, authenticated feature persistence, mobile devices, production financial/report delivery and social automation were not exercised. Historical docs contain credential candidates: treat exposed tokens as compromised and arrange rotation/redaction through the appropriate dashboards under separate authorization, without displaying or reusing values. No fixes to app behavior or historical credentials were made in this restart task.

### Processing Tests — November 12, 2026 (Later Follow-up)

The user requested sign-in, payments, report displays/delivery and six-platform posting tests before marketing diagnosis, and reported a possible November 5 signup with most other accounts likely setup tests. User-provided Supabase account-overview screenshots subsequently confirmed Sunil Rehman was created and confirmed November 5, 2026 at 13:16 and last signed in November 6 at 22:18 using Email (timezone not shown). The list shows 15 accounts, not 15 verified customers; genuine/test classification, dashboard/onboarding use, paid entitlement and attribution remain unverified. Google-first initiation reached correctly branded YFIT AI Google login with the expected callback; no real Google browser login was completed. The user prefers read-only Supabase metadata. No users were changed, reset or impersonated; next inspect retained Logs and app-account linkage.

**New confirmed production display failure:** `admin.yfitai.com/accounting` renders `TypeError: Invalid URL`. The compiled login-URL helper has undefined build-time OAuth configuration; local admin `getLoginUrl` depends on `VITE_OAUTH_PORTAL_URL`/`VITE_APP_ID` and is eagerly evaluated by `useAuth`. Do not treat admin health 200 as a working report UI, or change deployment/auth settings without approval.

Read-only Stripe evidence found zero charges/refunds since August 1; catalog/subscription/webhook reads were denied by the available restricted key. Isolated source fixtures reproduced material payment-entitlement/checkout/webhook risks; deployed policy/config parity and a real sandbox checkout remain unverified. Report tests found incomplete annual cache aggregation, misleading zero-visitor fallbacks, ignored social date windows and PDF pagination issues. Existing financial/tax reports remain internal and unchanged; no re-sync/import/regeneration/send was performed.

Read-only Upload-Post history confirmed six current platforms and 18 published URLs dated October 29–31, but no November 1–11 publication records in the inspected range. This is missing daily-publication evidence, not proof of 66 failed jobs. TikTok's latest status warns its first comment was skipped and requires reconnection. Live n8n/Supabase scheduler execution history was not accessible; inspect existing logs before retrying or altering any automation.

**Marketing/measurement caution:** website-stat failures become fresh-looking zeroes, and no GA4/GTM installation was observed in the reviewed app assets/source. The user's Google report type is not identified. Do not conclude zero human visits or marketing failure from these reports. Fix/test processing first, then establish consent-aware pageview/click/signup attribution with isolated test traffic and verified exclusions. See `docs/PROCESSING_TESTS_2026-11-12.md` for sanitized evidence, limitations and safe next steps. No production charges, public posts, database/user changes, application fixes or service configuration changes were made in this follow-up.

### Root-Cause Investigation — November 13, 2026

The user requested investigation, not production repairs. See `docs/ROOT_CAUSE_FINDINGS_2026-11-13.md`. New diagnostics reproduce defects without changing application behavior: app authentication (18 assertions), payments (10 defect scenarios), social helpers (3 scenarios), served-admin asset isolation and bounded read-only report aggregates. Passing reproduction tests mean the bug is demonstrated, not repaired. Full sanitized evidence is backed up in the private hub under `docs/evidence/2026-11-13-rootcause/`.

**Deployment-evidenced bugs:** the email confirmation destination `/auth/callback` is blank because relative Vite entry assets resolve under `/auth/assets/`, where Vercel serves HTML rather than JavaScript. The eventual web fix must retain separate relative asset behavior for Capacitor, not indiscriminately change both targets. `/signup` opens the login tab. Active deployed entitlement logic retains Pro on expired trial/grace; active checkout returns to missing `/payment-success`. The served admin OAuth helper has undefined build-time portal/app inputs and eagerly throws Invalid URL, although local managed environment declares the names; the serving build/checkpoint still needs identification.

**Source-confirmed, production parity unresolved:** profile error/onboarding handling, webhook paid/status/identity/receipt gates and subscription ownership policies, cache-only annual reports without populated-month completeness, analytics outage-to-zero fallbacks, and generation persistence/validation/HTTP-only-success handling. The prior claim about a misleading payment success component is narrowed: that component is dormant; the confirmed active problem is the missing destination route. Do not change live RLS, subscriptions, reports or user records on this evidence alone.

**Operational/access findings:** validated account-wide/date-filtered Upload-Post reads through November 13 found 18 October 29–31 publication records and no November entries. Missing daily evidence is not a count of failed jobs. TikTok's optional first-comment permission issue is separate from successful video publishing. Newly enabled n8n access required in-memory API-root normalization from an editor URL, then returned 401; a documented token-replacement correction and single retest still returned 401. Existing API-key validity/expiry/instance pairing must be verified securely before live workflow/scheduler conclusions. Supabase and Stripe production configuration/policies remain access-limited; no charges since August does not itself prove a payment bug.

No fixes, account changes, production charges, sends, posts, retries or new mobile bundle were authorized/performed. Only diagnostics and docs are saved; admin diagnostics also require a managed checkpoint after GitHub backup. Recommended next approval: tightly scoped web callback/signup repair and admin render/config validation, preserving current repo/deployment mapping; then payment protection and reporting integrity with safe preview/fixture validation before production changes.

### Approved Authentication Entry Repairs — November 13, 2026 (Later)

The user approved the first batch: web callback/signup and admin accounting crash, plus investigation of web/phone differences. Main functional commit `4787b67` uses root web assets and explicit relative Capacitor mode, route-specific Auth initial tabs and a `build:web` deployment command that does not bump phone metadata. Its automatic Vercel deployment is live; both app/www callback modules are JavaScript at root paths, and live app signup displays Create Account with Google first. Eight regression checks and separate web/Capacitor asset compiles passed. Existing Android/OTA executable build entrypoints explicitly select native mode, with rebuild preparing assets before sync. No new phone archive or native build was produced; Build108 remains unchanged. Read `docs/AUTH_ENTRY_REPAIRS_2026-11-13.md`.

Admin source repair lazily starts login, validates missing/invalid configuration safely and preserves its existing OAuth/backend protocol. Thirty-three mocked tests, type-check and build passed. Actual `admin.yfitai.com` serving host is Railway, not Manus hosting or main-app Vercel. Working login requires the serving build to contain its authoritative OAuth inputs; GitHub/managed backup alone is not proof of Railway deployment. No accounting calculations, DB records, report sends or admin OAuth protocol migration were changed. Finish verifying the existing Railway service, not a duplicate project.

Web/phone current source and retained OTA archive use one Supabase account project, but origins/devices/PWA/APK have independent sessions. Current Capacitor remote URL is the legacy Vercel hostname; active source lacks native Google callback/session-transfer plumbing. This is a concrete native integration risk, not proof of the installed device behavior or two customer registries. Read `docs/WEB_PHONE_AUTH_2026-11-13.md`; identify phone install/version/origin and test a designated identity before native/provider/deep-link changes. User screenshot identified published n8n YFIT Social Media Automation v2 with daily schedule label 6 AM CDT; execution outcomes and effective timezone remain unverified. Do not execute/retry from the editor. Full sanitized repair evidence is retained in private hub `docs/evidence/2026-11-13-repairs/`.

**Later verified results:** the existing Railway service automatically picked up admin repair `7bfbdea`; current asset is `index-bek1PTqG.js`. Live `/accounting` now renders Authentication Required / Sign In, not Invalid URL. Completed admin sign-in and authenticated report behavior remain untested. Main callback without tokens now boots and follows normal logged-out routing rather than remaining blank. GET-only legacy/native-host comparison found the same repaired main asset as the primary app, so the older hostname is not currently proof of a stale website; independent origins/session and native Google-return risks remain.

**New user execution evidence and scraper approval:** n8n November8–13 visible scheduled runs show errors at Call Supabase — Scrape Articles; selected November13 execution1191 reports duplicate key `scraped_articles_url_key`. Its trigger input is11AM America/ChicagoUTC−6, differing from the6AMCDT label. Scheduler firing is established; exact duplicate cause is established for selected run, not every date. User approved duplicate-safe scraper repair/deployment preserving uniqueness/rows with no retries, schedule edits or public backfill. Local exact-URL dedup/actual-insert-count patch and10 mocked tests pass, but pre-patch GitHub code already used URL conflict-ignore upsert. Active Edge Code comparison is required before deployment; do not claim the new patch alone resolves the live DB error. Cloud Supabase management access remains unavailable; user is looking at their own signed-in dashboard. Guide Edge Functions → existing `scrape-fitness-articles` → Code, not Database Functions or Test. Read `docs/SCRAPER_REPAIR_2026-11-13.md`. No live scraper deployment/invocation or constraint/database changes performed.

**Active scraper Code supplied15:26 EST:** owner uploaded full current deployed Code. Full comparison shows plain `.insert` there, with only the conflict-ignore upsert guard/comment/options differing from pre-repair GitHub. Supabase deployment therefore lacks the previously committed URL fix; this is owner-pasted source evidence, not an API retrieval. Canonical replacement is tested and a private rollback before-file/hash record is saved. Remaining step: replace Code and Deploy Updates on the same `scrape-fitness-articles` function through owner-authenticated dashboard; do not create a function, alter secrets/JWT settings/constraint or invoke/retry. Deployment success still pending. All scraper tests and sequential food checks pass; existing article rows and Build108 archive remain untouched.

**Deployment completion15:37 EST, superseding pending status above:** owner reported Deploy Updates completed successfully for the existing scraper. Canonical replacement is saved at `6cc8a2a`; final11 offline regressions pass. This is owner dashboard confirmation, not an API-read or live scrape/publication test. Do not invoke/retry/backfill. Next gate is the next normal scheduled n8n run: scraper response, downstream generator/assembly status and six terminal provider outcomes. Zero saved articles can be legitimate duplicate skipping. Full payment, authenticated report, real Google/phone login and analytics verification remain open; no broad all-system pass is claimed.

**Release-process decision:** GitHub→Vercel web auto-deploy is verified and retained. Supabase Edge Functions require their own release step; storing a fix in GitHub did not deploy the old URL guard. The user prefers automated deployment. Record this gap for a separately approved, safely scoped automatic Edge release workflow to the existing project/functions with tests/rollback and secure credentials; do not assume Vercel or an unrelated admin checkpoint deploys Edge code. No new release automation, credential change or mobile bundle was created here.

### Scraper-Only Test Authorization and Manitoba Time — November 13, 2026 (15:45 onward)

The owner approved one live scraper-only test, explicitly no generation/n8n/public posts. This later approval permits one isolated invocation, superseding the prior no-manual-scraper boundary only for that test. Source has no direct publisher call, but its three write tables must have live hooks/publication consumers checked before invocation. No request or retry has occurred. The connected My Browser tab redirects to Supabase sign-in while the owner's Work-profile screenshot is healthy; do not repeatedly ask for login or infer backend outage. Provide the read-only `docs/testing/SCRAPER_ONLY_TRIGGER_CHECK.sql` through the healthy owner tab, review results, then invoke once only if isolation is established. GET is not a safe probe because scraper ignores method. Read `docs/SCRAPER_ONLY_TEST_2026-11-13.md`.

Official Manitoba sources confirm permanent UTC−5 effective October31,2026, now Manitoba Standard Time/MBT; the owner is correct and Manitoba did not fall back November1. Chicago is UTC−6. Observed11AMChicago equals noonManitoba; old DST data may cause one-hour error, not the five-hour Chicago label gap. VPN exit does not set servercron. Actual trigger/cron and workflow/instance timezone need read-only inspection before timing edits; label6AMCDT is not configuration. No schedule changes authorized/performed. Full sourced notes are in private hub `docs/evidence/2026-11-13-scraper-only/`; Build108 unchanged.

**Live scraper-only test completed16:05 Manitoba time, superseding pending status above:** owner SQL results showed0 noninternal triggers and no publications on all3 write tables. Current app publicanon client credential passed read-only auth-settings check without key disclosure. Exactly1directPOST to the existing scraper returnedHTTP200, success:true, articles_saved:10 in5.376s; no duplicate exception. No generator/n8n/publisher invocation or retry occurred. Read-only Upload-Post snapshot through21:06:44UTC showed0history/0in-progress during test window in currentaccount. Save sanitized evidence/privatehub and main `docs/SCRAPER_ONLY_TEST_2026-11-13.md`. Do NOTrepeat this one-shot test or demand anotherlogin; accessblocker was resolved. Source/service/scoring quality and downstream full publication remain distinct; six-platform pipeline is not cleared. Next: actual ScheduleTrigger Parameters and workflowtimezone screenshots/read-only evidence, then separately approved no-publish generator/assembly verification. Existingnormalpipeline may use10newarticles later. Build108 unchanged.

**Schedule configuration confirmed16:14, correction NOT applied:** owner Parameters screenshot shows valid5-field cron `0 11 * * *`; workflow Settings explicitly `America/Chicago`. This runs11AMChicago/noonManitoba in winter, not6AM; node name is mislabeled. Not a malformedcron, VPN effect or need for clocks to adjust. Proposal awaiting specific approval: existingworkflow timezone `Etc/UTC`, retain fullcron `0 11 * * *`, renameclocknode `Daily Schedule Trigger (6 AM Manitoba / MBT)`, save/publish only, no manualexecution/backfill/newtrigger/globalTZchange.11UTC equals6Manitoba year-round. Preserve error-handler/success/failure/manual-save settings and check sameworkflow's timezone-dependent expressions. Read `docs/N8N_SCHEDULE_FINDINGS_2026-11-13.md`. Settings mismatch explains observed late time, not missing six-platform publications by itself.

**Schedule correction owner-confirmed Published16:29, superseding pending approval/status above:** exact change approved16:19; owner Saved16:25 with screenshots of `Etc/UTC` and unchanged `0 11 * * *`. Owner then reports Published and editor screenshot shows Published plus renamed `Daily Schedule Trigger (6 AM Manitoba / MBT)`. Existingworkflow only; no manualrun/retry/backfill/globalTZchange. Next expected start November14,2026 11UTC /6AMManitoba. This is owner-controlled configuration/publication evidence, not a scheduled execution or six delivered posts. Save `docs/N8N_SCHEDULE_FINDINGS_2026-11-13.md` and private `docs/evidence/2026-11-13-schedule/`. Next normal-run verification must inspect firstfailure/scraper/generation/assembly and six terminal provider outcomes; generic green/success:true is insufficient. No monitoring/reminder configured; do not promise automatic follow-up. Scraper one-shot pass remains valid; payments/reports/web-phone realauth/analytics stillopen. Build108unchanged.

---

## 🗂️ Repository Structure (Confirmed May 16, 2026)

| Repo | URL | Deployed At | Purpose |
|---|---|---|---|
| **yfitai/yfit-app** | github.com/yfitai/yfit-app | app.yfitai.com | Main app — React + Capacitor + Vercel serverless functions |
| **yfitai/yfit-marketing** | github.com/yfitai/yfit-marketing | www.yfitai.com | Marketing landing page — React + tRPC + Manus hosting |
| **yfitai/yfitai-yfit-video-service** | github.com/yfitai/yfitai-yfit-video-service | Railway | AI video generation — Node/Express + ffmpeg + ElevenLabs |
| **yfitai/yfit-admin** | github.com/yfitai/yfit-admin | Separate | Backend-only — accounting, Stripe sync, analytics, email reports |

**Decision (May 16, 2026):** Keep all 4 repos separate. Do NOT consolidate. Each serves a distinct purpose and deployment target.

---

## 🌐 Live URLs

| Service | URL | Notes |
|---|---|---|
| Main App (web) | https://app.yfitai.com | Primary user-facing app |
| Marketing Site | https://www.yfitai.com | Landing page, pricing, language switcher |
| Old Deploy URL | https://yfit-deploy.vercel.app | Still active — live update bundles served from here |
| GitHub | https://github.com/yfitai | Org account |
| Vercel Dashboard | https://vercel.com/yfit-ai | Both yfit-app and yfit-marketing projects |

---

## 🏗️ Architecture: How the App Actually Updates

This is critical to understand before making any changes.

### Two Deployment Layers

**Layer 1 — Vercel Static Build** (the shell)
- Built from `yfit-app` repo on every push to `main`
- Deployed to `app.yfitai.com`
- Contains the Capacitor WebView wrapper, CSP headers, and base HTML
- The `vercel.json` must NOT have `"outputDirectory": "dist"` — this was the bug fixed May 16, 2026

**Layer 2 — Capawesome Live Update Bundle** (the app content)
- Built manually by running `pnpm build` then creating `bundle.zip` from `dist/`
- Stored at `public/updates/bundle.zip` in the repo
- Served from `https://yfit-deploy.vercel.app/updates/bundle.zip`
- The Capacitor app downloads this bundle on launch and runs it instead of the Vercel build
- **This is what users actually see on their phones**
- Current live bundle: **Build 96** (May 16, 2026)

### Build Number Tracking
The bundle version is tracked in `public/updates/bundle.json`:
```json
{ "version": 96, "url": "https://yfit-deploy.vercel.app/updates/bundle.zip" }
```
Increment this number every time a new bundle is created.

### How to Deploy a Change to the App
1. Make code changes in `/tmp/yfit-app-full/src/` or relevant files
2. Run `cd /tmp/yfit-app-full && pnpm build`
3. Create bundle: `cd dist && zip -r ../public/updates/bundle.zip . && cd ..`
4. Update version in `public/updates/bundle.json` (increment number)
5. Commit and push: `git add -A && git commit -m "Build XX: description" && git push`
6. Wait ~3 minutes for Vercel to deploy
7. Force-close and reopen the app on device to trigger update

---

## 🔑 Environment Variables & API Keys

### Vercel — yfit-app project
| Variable | Purpose | Status |
|---|---|---|
| `USDA_API_KEY` | Food search (USDA FoodData Central) | Managed only in Vercel `yfit-app` Environment Variables |

**Credential rule:** Never store or record USDA API key values in source code, documentation, or chat. Create replacement keys at https://fdc.nal.usda.gov/api-key-signup.html and add them only in Vercel Environment Variables.

**Architecture rule:** The browser and mobile client must call the `app.yfitai.com` proxy only. Do not create a `VITE_USDA_API_KEY` frontend fallback or configure a duplicate food-search proxy in a different Vercel project.

---

## 🍎 Food Search Architecture (Fixed May 16, 2026)

### How Food Search Works
1. User types in search box → `foodDatabase.js` is called
2. `foodDatabase.js` calls `https://app.yfitai.com/api/food/search` (USDA) or `https://app.yfitai.com/api/food/search-openfoodfacts`
3. Vercel serverless function at `api/food/search.js` calls USDA FoodData Central API
4. Results returned to app

### Bugs Fixed May 16, 2026
1. **`vercel.json` had `"outputDirectory": "dist"`** — this prevented ALL serverless functions from deploying. Removed.
2. **`foodDatabase.js` pointed to `yfit-deploy.vercel.app`** — updated to `app.yfitai.com`
3. **`api/food/search.js` sent `Accept: application/json` header** — USDA API rejects this intermittently. Removed.
4. **No retry logic** — added 3-attempt retry with 300ms/600ms backoff to both `search.js` files
5. **CSP blocked `app.yfitai.com`** — `index.html` CSP `connect-src` did not include `*.yfitai.com`. Added.
6. **USDA API key rate-limited from Vercel IPs** — added dedicated `USDA_API_KEY` env var to both Vercel projects

### Food Search Translation Decision (May 16, 2026)
- **Food names stay in English** — USDA only provides English names. This is standard practice (same as MyFitnessPal).
- **UI labels (buttons, macros, serving sizes) are translated** — already working.
- **No AI translation of food names for now** — can be added later as a separate feature.

---

## 🌍 Multilingual Support

### App (yfit-app)
- **Languages supported:** English, French, Spanish, Portuguese, Chinese (Simplified), Hindi, German, Japanese, Arabic, Korean, Italian, Russian, Japanese
- **Translation file:** `src/lib/i18nResources.js`
- **Structure:** One large object with language codes as top-level keys (`en`, `fr`, `es`, `pt`, `zh`, `hi`, `de`, `ja`, etc.)
- **CRITICAL:** All strings in the `"en"` section must be in English. Previous bugs had French and Chinese strings accidentally placed in the English section.

### Translation Bugs Fixed May 16, 2026
All were in the `"en"` section of `i18nResources.js`:

| Key | Was (wrong) | Now (correct) |
|---|---|---|
| `selectExercise` | 选择要追踪的练习 (Chinese) | Select exercises to track |
| `workoutDetails` | Détails de l'entraînement (French) | Workout Details |
| `workoutName` | Nom de l'entraînement (French) | Workout Name |
| `addExercise` | Ajouter un exercice (French) | Add Exercise |
| `saveWorkout` | Enregistrer l'entraînement (French) | Save Workout |
| `noExercisesAdded` | Aucun exercice ajouté pour l'instant (French) | No exercises added yet |
| `minReps` | Rép. min (French) | Min Reps |
| `maxReps` | Rép. max (French) | Max Reps |
| `restSec` | Repos (sec) (French) | Rest (sec) |
| `exerciseName` | Nom de l'exercice (French) | Exercise Name |
| `reset` | Réinitialiser (French) | Reset |
| `notesPlaceholder` | Des notes sur aujourd'hui... (French) | Notes about today... |
| `rollingAverage` | Moyenne glissante — aujourd'hui moins 7 jours (French) | Rolling average — today minus 7 days |
| `lastMeasured` | Dernière mesure : (French) | Last measured: |

### Plate Scan Button Fix (May 16, 2026)
- **Problem:** `NutritionEnhanced.jsx` had `"Plate Scan"` hardcoded in JSX instead of using `t('nutrition.plateScan.plateScan')`
- **Fix:** Changed to use the translation key. Chinese translation `餐盘扫描` was already in the file.

### `label_serving` Display Fix (May 16, 2026)
- **Problem:** When food logged via barcode, serving size showed raw key `label_serving` instead of friendly text
- **Fix:** Now displays `"label serving"` (en) / `"标签份量"` (zh)

### Marketing Site (yfit-marketing)
- **Languages:** English, French, Spanish, Portuguese, Chinese, Hindi, German, Japanese (8 total)
- **i18n library:** react-i18next with LanguageDetector
- **Language switcher:** Globe icon in top nav — `client/src/components/LanguageSwitcher.tsx`
- **Translation file:** `client/src/lib/i18n.ts` (all 8 languages inline)
- **Language detection order:** localStorage → browser navigator

---

## 📱 Social Media Automation

### Current Setup
- **Platform:** n8n workflow (self-hosted or cloud) — `YFIT Social Media Automation v2` (workflow ID: `h7bRds9UOUfmP36F`)
- **Video generation:** Railway service (`yfitai-yfit-video-service`) — Node/Express + ffmpeg + Pexels + ElevenLabs
- **Platforms posting to:** TikTok, Instagram, YouTube Shorts, Facebook, Pinterest, LinkedIn (6 total)
- **Current language:** English only
- **Content angle:** Personal story — GPT-4 writes from first-person "I used to struggle..." perspective
- **Workflow version:** v3.7.0 (deployed May 18, 2026)

### Platform-Specific Caption CTAs (v3.7.0)

| Platform | Caption CTA | First Comment (via Upload-Post) |
|---|---|---|
| TikTok | `👉 Link in bio → yfitai.com` | `👉 Try YFIT AI free → https://yfitai.com` |
| Instagram | `🔗 Link in bio → yfitai.com` | `🔗 Get your free AI fitness plan → https://yfitai.com` |
| YouTube | `⬇️ Try YFIT AI free → https://yfitai.com` | `⬇️ Try YFIT AI free → https://yfitai.com` |
| LinkedIn | `🚀 Try YFIT AI free → https://yfitai.com` | `🚀 Try YFIT AI free → https://yfitai.com` |
| Pinterest | `📌 Get your personalised AI fitness plan → https://yfitai.com` | `📌 Get your personalised plan → https://yfitai.com` |
| Facebook | `💪 Try YFIT AI free — comment below or search "YFIT AI"` (NO URL in caption — FB reach penalty) | `💪 Try YFIT AI free → https://yfitai.com` |

**Key design decisions:**
- TikTok and Instagram: URL is NOT in the caption (platform algorithms deprioritise posts with links). The link is delivered via first comment only.
- Facebook: Same — URL in first comment only, caption uses soft CTA without URL.
- YouTube, LinkedIn, Pinterest: Full URL in both caption and first comment (these platforms do not penalise links).
- `first_comment` is delivered via Upload-Post's native `first_comment` parameter (posts immediately after video goes live).

### GPT-4 Content Prompt — Personal Story Angle (v2.1.0)

The `generate-social-content` Supabase Edge Function was updated to write from a **first-person personal story** perspective:

- Story arc: **struggle → discovery → transformation → YFIT as the tool**
- Opener style: "I used to think crunches were the answer. Then I found out they were making things worse..."
- NOT: "Did you know..." or "Here are 5 tips..." (generic informational — avoid)
- Each platform gets a distinct tone, length, and hook style (see CTA table above)
- Voiceover script: 60-90 seconds, first-person, ends with soft spoken CTA

**Function file:** `/home/ubuntu/yfit-updates/generate-social-content/index.ts`
**Deploy:** Paste into Supabase Dashboard → Edge Functions → `generate-social-content` → Edit

### Multilingual Social Media — Decision Pending (May 16, 2026)
User is considering adding multilingual captions to social posts. Plan discussed:

**Phase 1 (Captions only — ~2 hours):**
- Update GPT-4 content generation prompt to output captions in all 8 languages simultaneously
- Stack captions in posts with flag emoji separators (🇺🇸 🇫🇷 🇪🇸 🇧🇷 🇨🇳 🇮🇳 🇩🇪 🇯🇵)
- Platform-specific rules: LinkedIn = English only; Pinterest = EN/ES/PT only; all others = all 8
- Platform language targeting is handled by platform algorithms — no manual routing needed

**Phase 2 (Translated audio — ~3-4 hours, after Phase 1 stable):**
- Generate separate voiceovers via ElevenLabs for ES, PT, ZH, HI
- Separate video per language for those 4 languages
- English + 4 language videos = 5 videos per cycle

**Status:** User requested time to think. Do NOT start implementation until confirmed.

### Resend Email (yfit-marketing)
- **Purpose:** Internal reports only — weekly analytics PDF, monthly accounting PDF
- **Recipient:** support@yfitai.com
- **Key type:** Sending-only (restricted) — returns 401 on `/domains` endpoint, which is expected and correct
- **NOT connected to social media pipeline yet** — can be added as post-confirmation notification

---

## 🔧 vercel.json — Critical Configuration

### yfit-app (app.yfitai.com)
```json
{
  "buildCommand": "CI=false npm run build",
  "framework": "vite",
  "rewrites": [{ "source": "/((?!api/).*)", "destination": "/index.html" }],
  "headers": [...]
}
```
**DO NOT add `"outputDirectory": "dist"`** — this breaks all serverless functions.

### yfit-marketing (www.yfitai.com)
- Managed by Manus hosting — do not manually edit vercel.json

---

## 📋 Session Start Checklist (RULES — READ EVERY SESSION)

When starting a new session, always:

1. **Read this file first** before making any changes — do NOT skip this step
2. **Check which repo you are working in** — there are 4 repos and they are COMPLETELY SEPARATE. Never mix them up:
   - `/home/ubuntu/yfit-app-full` → `yfitai/yfit-app` → deploys to `app.yfitai.com` (main app)
   - `/home/ubuntu/yfit-marketing` → **THIS IS ACTUALLY `yfitai/yfit-admin`** (accounting, analytics, weekly reports) — the local folder name is WRONG/MISLEADING
   - `yfitai/yfit-marketing` → `www.yfitai.com` marketing site — NOT cloned locally, managed via Manus UI
   - `yfitai/yfitai-yfit-video-service` → Railway video service — NOT cloned locally
   - **NEVER save Manus webdev checkpoints for `yfit-admin` work** — it is a separate GitHub repo, not a Manus project
3. **Check the current bundle build number** before creating a new bundle: `cat public/updates/bundle.json`
4. **Do not add `outputDirectory` to vercel.json** — this was the root cause of the food search outage
5. **Test food search** at `https://app.yfitai.com/api/food/search?query=apple` before and after any API changes
6. **For translation fixes** — always check which language section the string is in before editing `i18nResources.js`

> **MONOPRO STRUCTURE:** All main app work happens in `/home/ubuntu/yfit-app-full` (the `yfitai/yfit-app` monorepo). This is the single source of truth for the app. Admin/analytics work happens in `/home/ubuntu/yfit-marketing` (confusingly named — it is actually `yfitai/yfit-admin`). When in doubt, check `git remote -v` to confirm which GitHub repo you are in.

---

## 📝 Session Change Log

### August 11, 2026

**Google Sign-In — Google First, Email Fallback (Build 108):**
- Re-ran `start-work.sh`, confirmed Build 106 was live before changes, and read this reference before editing.
- Confirmed prior provider setup remains documented as active: Supabase Google provider is enabled for project `mxggxpoxgqubojvumjlt`, with callback URL `https://mxggxpoxgqubojvumjlt.supabase.co/auth/v1/callback`.
- Found that Google OAuth was already implemented and used in `src/components/GuestSignUpModal.jsx`, but the primary `/login` and `/signup` screen (`src/components/Auth.jsx`) offered only email/password.
- Added a reusable Google button and hardened `handleGoogleSignIn()` to the primary Auth component. Both Sign In and Sign Up now show **Continue with Google** first, above a clear divider. Unexpected browser or network failures restore the form and show a safe error.
- Kept email/password below the divider as a fallback. **Decision:** do not remove email authentication yet, because existing users and account recovery need a working fallback until the Google flow is fully verified in production.
- Redirect after Google OAuth: `${window.location.origin}/dashboard`; this is recognized by `App.jsx` through the existing `supabase.auth.onAuthStateChange` handler.
- Local production preview confirmed the button, divider, and email fallback render correctly. `npm run build` passed. `npm run lint` remains blocked by 334 pre-existing repository-wide lint errors, none reported in `Auth.jsx`.
- Live OAuth handoff is pending user-authorized browser testing after Vercel deployment. Do not mark it complete until a real Google account reaches the dashboard successfully.
- Supporting audit: `docs/GOOGLE_AUTH_AUDIT_2026-08-11.md`.

**Next action:** after Vercel deployment completes, open `https://app.yfitai.com/login`, select **Continue with Google**, and complete the Google account selection. Confirm the browser returns to the YFIT dashboard.

**Google Branding Verification — Approved:**
- The unauthenticated OAuth redirect test reached Google successfully using the expected YFIT OAuth client and Supabase callback. It exposed stale published branding: **ROGA Drone Website** and `rogadrone.com` policy links.
- In the existing Google Cloud project (internally still named **ROGA Drone application**, project number prefix `668225302369`), the active OAuth branding was updated to YFIT AI. App homepage, Privacy Policy, Terms, authorized domains, logo, and developer contact now use YFIT assets and `yfitai.com`.
- Verified `yfitai.com` ownership in Google Search Console with a new GoDaddy DNS TXT record. **Do not remove this TXT record.** No existing DNS or Google Workspace SPF settings were altered.
- Submitted a manual Google branding appeal after the automatic check referenced the pre-verification state. Google subsequently **approved** YFIT AI OAuth brand verification for project `southern-flash-298120`; no sensitive/restricted scope review is required.
- Final verification questionnaire answers: **No** for personal-only, internal-only, development/testing-only, and WordPress Gmail SMTP plugin-only usage. The app is a public production YFIT AI service using standard Google identity scopes only.
- `support@yfitai.com` was added to the Google Cloud project as a least-privilege **Viewer** and remains the developer contact. Viewer access did not make it selectable as the consent-screen User support email, so the approved public support-email field remains `don@rogadrone.com`. Do not escalate the shared account merely to change this field.
- The user confirmed the former callback error was resolved after the Site URL and redirect allow-list correction. A routine end-to-end dashboard landing check remains advisable after a normal Google account sign-in.

**Google OAuth Callback Fix — August 12, 2026:**
- Google’s branding review was approved for Google Cloud project `southern-flash-298120` (project number `668225302369`).
- A real sign-in then returned `{"error":"requested path is invalid"}`. Root cause: Supabase Auth → URL Configuration was still set to the retired Vercel address and did not allow the active custom domain.
- Corrected Supabase Auth URL Configuration manually in the dashboard:
  - **Site URL:** `https://app.yfitai.com`
  - **Redirect URLs:** added `https://app.yfitai.com/**`
  - Retained the existing old Vercel and localhost redirect entries for backwards compatibility.
- User retested after saving and confirmed the error was resolved. Google-first sign-in is now functional through the current app domain.

**Supabase Usage Status — August 12, 2026:**
- The post-grace-period banner is informational: it means free-plan quotas are now enforced, not that YFIT is currently over quota.
- Current billing cycle usage was healthy: **Storage 0.145 / 1 GB (14%)**, **Database 0.061 / 0.5 GB (12%)**, **Egress 0.009 / 5 GB (<1%)**, and **Edge Function invocations 4,294 / 500,000 (<1%)**.
- The prior emergency storage deletion and daily `storage-cleanup` Edge Function are working. Do not delete further data or upgrade solely because of the generic grace-period banner.

### August 13, 2026 — Five-Quarter Accounting Draft

- Created a draft internal report at `yfit-admin/reports/YFIT_QUARTERLY_ACCOUNTING_Q2_2025_TO_Q2_2026.md` for calendar quarters **Q2 2025 through Q2 2026**.
- CIBC expense data is sufficient from the stated June 2, 2025 start of business activity. The uploaded June 2026 CIBC file was checked but **not imported** because its two expense rows were already present and its June 30 entry was a card payment, preventing duplicate expenses.
- Historical Stripe sync (April 2025–June 2026) found two March 2026 charges: one fully refunded $13.64 USD charge and one retained $104.99 USD charge. The report reflects $165.25 CAD gross, $19.00 CAD refunds, $5.63 CAD estimated Stripe fees, and $140.62 CAD net Stripe revenue in Q1 2026.
- Five-quarter imported CIBC expenses total **$11,743.21 CAD**. Provisional GST ITCs total **$559.33 CAD**; these remain subject to professional tax validation because the importer assumes embedded 5% GST for records marked eligible.
- Before tax filing or CPA reliance: retain supporting statements and invoices, confirm ineligible/non-Canadian GST claims are excluded, confirm Stripe’s transaction-date FX and actual fees, and confirm any GST collected outside the current Stripe Tax import.
- Produced and visually verified the internal PDF record at `yfit-admin/reports/YFIT_QUARTERLY_ACCOUNTING_Q2_2025_TO_Q2_2026.pdf`. The PDF is a draft accounting record and retains the provisional GST/ITC and review disclosures.
- Subsequent review update: the user confirmed all imported CIBC transactions had been reviewed and accepted. Database review-status flags were aligned without changing financial values: **101 of 101** expenses are now marked reviewed. Q4 2025 was independently reconciled to **$5,565.96 CAD** in expenses and **$265.08 CAD** in provisional ITCs across 30 transactions. The accounting PDF and Markdown report were refreshed to remove the obsolete unreviewed-transaction warning while retaining professional tax-validation cautions.
- **End-work status:** `yfit-app` and `yfit-admin` were pushed to GitHub after the accounting refresh. The current accounting-report commit is `82d5ca9`; the main-reference update should be committed before closing this session.

---

### July 27–28, 2026

**Supabase Storage Cleanup — Fully Automated (Replaces n8n):**

**Emergency Manual Cleanup:**
- Deleted 158 files (~271 MB) from `yfit-videos` and `yfit-voiceovers` buckets via Python script
- Script: `/tmp/cleanup_both_buckets.py` (for reference only — not needed going forward)
- Actual live storage after cleanup: ~88 MB. Billing meter may show elevated for 24-48h while Supabase garbage-collects soft-deleted objects.

**New Supabase Edge Function `storage-cleanup` (replaces n8n):**
- Deployed to Supabase project `mxggxpoxgqubojvumjlt` via Supabase CLI v2.110.0
- Source: `/home/ubuntu/yfit-supabase/supabase/functions/storage-cleanup/index.ts`
- Also saved to this repo at `supabase/functions/storage-cleanup/index.ts`
- Function URL: `https://mxggxpoxgqubojvumjlt.supabase.co/functions/v1/storage-cleanup`
- Cleans both `yfit-videos` and `yfit-voiceovers` buckets of files older than **7 days**
- Handles subdirectory prefixes: `videos/`, `captions/`, `thumbnails/`, and root
- Paginated (100 files per batch) — handles large buckets safely
- Live test result: deleted 3 files (2 from yfit-videos, 1 from yfit-voiceovers), no errors

**pg_cron Schedule:**
- Job name: `yfit-storage-cleanup`
- Schedule: `0 3 * * *` (3:00 AM UTC daily)
- Job ID: 41, Status: active
- Created via Supabase Management API using PAT (see Supabase Dashboard → Account → Access Tokens)
- Script used: `/tmp/create_cron_job.py`
- The cron job calls the Edge Function via `net.http_post()` with the service role key in the Authorization header

**n8n Workflow — Deprecated:**
- The `YFIT Daily Video Storage Cleanup` n8n workflow is now superseded by the Edge Function
- Root causes identified (documented July 19): missing Supabase credential + GET instead of POST on List node
- These were fixed but n8n is no longer the cleanup mechanism — do NOT attempt to re-fix or re-enable it
- n8n URL: https://n8n-railway-production-fbfd.up.railway.app (can be disabled/deleted)

**Supabase CLI — Installed:**
- Version: v2.110.0 at `/usr/local/bin/supabase`
- Project linked at `/home/ubuntu/yfit-supabase/` (project ref: `mxggxpoxgqubojvumjlt`)
- PAT for CLI: stored in Supabase Dashboard → Account → Access Tokens (token name: "yfit-cli")
- To redeploy the Edge Function: `cd /home/ubuntu/yfit-supabase && supabase functions deploy storage-cleanup`

**Google OAuth Consent Screen — Completed (July 27):**
- App name: **YFIT AI** (changed from "ROGA Drone application")
- Logo: YFIT blue logo uploaded (119 KB PNG, compressed from original)
- Authorized domains: `yfitai.com` (replaced `rogadrone.com`)
- Application home page: `https://yfitai.com`
- Application privacy policy: `https://yfitai.com/privacy`
- Application terms of service: `https://yfitai.com/terms`
- Google OAuth Client ID: `668225302369-sui51m1bkbo706pku73sfjv1ais9srul.apps.googleusercontent.com`
- Verification status: branding changes pending re-verification by Google. OAuth login continues to work during review.

---

### August 6–7, 2026
**Steps Chart — Bar to Line (Build 104, earlier session):**
- Changed steps chart in Progress page from BarChart to LineChart (already logged in July 31 entry)

**Weekly Analytics — Investigated and Confirmed Working:**
- Social media numbers (reach, impressions, engagement) are real and changing week to week
- Website visitors section has always shown 0 — Umami API blocks server-side calls by IP
- Decision: Remove website section from reports (done July 31). Add GA4 when traffic campaigns begin.
- Reports confirmed arriving at support@yfitai.com every Monday 6 AM CDT as PDF

**CRITICAL DISCOVERY: Marketing Site Is Inside yfit-app (NOT a separate repo):**
- `www.yfitai.com` is served by the same Vercel `yfit-app` project as `app.yfitai.com`
- Source: `yfitai/yfit-app` → `src/pages/LandingPage.tsx`
- Go page: `src/pages/GoPage.tsx`
- i18n translations (ALL 8 languages): `src/lib/i18nResources.js` — edit THIS, not JSON files
- App tour component: `src/components/AppTourSection.tsx`
- `yfitai/yfit-marketing` GitHub repo is stale (May 2026) — do NOT edit it
- This discovery is now documented in `yfit-ai/README.md`, `yfit-ai/app/README.md`, `yfit-ai/marketing/README.md`

**Fixed Broken Translation Keys on www.yfitai.com (Build 106):**
- `landing.appTour.ctaBtn` and `landing.appTour.ctaNote` were missing from English translations
- Fixed in `src/lib/i18nResources.js` — added after the `screens` object in the `appTour` section
- Values: ctaBtn = "Try YFIT Free — No Credit Card", ctaNote = "Free plan available · Cancel anytime · Available in 8 languages"
- Committed: `9ab54ce`

**Completed 3-Step Social Funnel:**
- Social post → `app.yfitai.com/go` → `www.yfitai.com` → `app.yfitai.com/signup`
- Go page already had "Full Site ↗" button pointing to `yfitai.com` (no change needed)
- Added "Explore the app first — no account needed →" link below hero CTAs on `LandingPage.tsx`
- Committed: `9ab54ce`

**yfit-admin → GitHub Sync Established:**
- Added GitHub as a second remote on `/home/ubuntu/yfit-marketing` (yfit-admin)
- `end-work.sh` now automatically pushes yfit-admin to `yfitai/yfit-admin` on GitHub every session end
- 2 commits synced: marketing redesign + analytics report fix

**Monopro Hub (yfit-ai) Restored and Updated:**
- `yfit-ai/README.md` — complete rewrite with current repo map, 6 rules, funnel diagram, infrastructure table
- `yfit-ai/app/README.md` — updated with marketing-inside-app discovery
- `yfit-ai/marketing/README.md` — updated with warning that source is in yfit-app
- Committed to yfit-ai: `44665fe`

**start-work.sh Updated (now 7 steps):**
- Step 6 now clones/pulls `yfit-ai` monopro hub at session start
- Repo map in terminal output now shows `www.yfitai.com` is inside `yfit-app`
- Rule 6 updated: edit `src/lib/i18nResources.js`, not JSON files
- Committed: `1d56f5d`

**Next Session TODO:**
- Set up Google sign-in (Supabase OAuth + Auth.jsx button — need Google Cloud Console credentials)
- Compare Google Analytics vs current admin analytics approach
- Review social media strategy for improving page visits (currently 0 despite 7K+ weekly reach)

---
### July 31, 2026

**Steps Chart — Fixed (Build 104):**
- Changed steps chart in Progress page from `BarChart` to `LineChart` matching all other progress charts
- Same style: `type="monotone"`, `strokeWidth={2}`, `dot={{ r: 4 }}`, `activeDot={{ r: 6 }}`, purple `#9333ea`
- File: `src/components/Progress.jsx`
- Committed: `b87e087`

**Go Page — Improvements (Build 105):**
- "Explore the app first — no sign-up needed" promoted to large primary teal button at top of CTA section
- Added interactive "See it in action" feature preview tabs (Dashboard, Nutrition, Workout, Meds, Progress)
- Each tab shows a live mock of the screen with a "Try this feature live" link
- File: `src/pages/GoPage.tsx`
- Committed: `cd51cc9`

**Weekly Analytics Reports — Fixed (yfit-admin):**
- Removed broken "Website Analytics — yfitai.com" section (always showed 0 — Umami IP restriction blocks server-side API calls)
- Executive Summary now shows: Total Engagement, Total Followers, Profile Views instead of website metrics
- AI analysis prompt updated to focus purely on social media performance
- Files: `server/reportGenerator.ts`, `server/analyticsRouter.ts`
- Committed to yfit-admin: `118aff4`
- Decision: Will add GA4 when traffic campaigns begin. No point tracking zero visits.

**CRITICAL: Repo Confusion — Permanent Fix Applied:**
- Root cause: `/home/ubuntu/yfit-marketing` local folder is actually `yfitai/yfit-admin` repo — misleading name
- Session Start Checklist (Rules) updated with explicit repo-to-folder mapping and MONOPRO note
- Committed: `5061d20`
- See Rules section above for the full clarification

**Permanent Fix Proposal — Sandbox Loss Problem:**
- The sandbox resets between Manus sessions, losing all local files not in GitHub
- Current mitigation: everything important is in GitHub repos (`yfit-app`, `yfit-admin`)
- Remaining risk: any files created locally but not committed are lost on sandbox reset
- **Action required:** At end of every session, confirm `git status` is clean in both repos before closing
- **Future improvement to consider:** Create a `setup-sandbox.sh` script in `yfit-app` that clones all 4 repos, installs deps, and restores the full working environment in one command — so any new sandbox can be restored in under 5 minutes

---

### July 19, 2026

**Supabase Storage Overage — Root Cause Fixed:**
- Problem: Supabase storage at 164% (1.639 GB vs 1 GB free tier limit). Grace period until Aug 7, 2026.
- Root cause: n8n `YFIT Daily Video Storage Cleanup` workflow (ID: `iS3cHV7jGazlktNy`) had been failing every day at 3:30 AM UTC because the Supabase credential was missing from n8n entirely.
- Secondary bug: The `List Videos in Bucket` node was using GET — Supabase Storage requires POST to list objects. This caused a "Bad request" error even after the credential was added.
- Fixes applied:
  1. Created new `Supabase API` Header Auth credential in n8n with the project service role key (header name: `apikey`).
  2. Updated `List Videos in Bucket` node from GET → POST with correct JSON body `{"prefix": "", "limit": 1000}`.
  3. Manually deleted 47 files older than 7 days (~308 MB) via Python script to bring active storage down immediately.
  4. Tested workflow manually — ran successfully, returned "No files older than 14 days found" (correct, since old files were just deleted).
- Active file count after cleanup: ~34 files (~198 MB). Storage meter may show elevated for up to 24h while Supabase garbage-collects.
- **Verify tomorrow:** Check Supabase usage at https://supabase.com/dashboard/org/meolkwuopgeironzqodt/usage to confirm storage dropped below 1 GB.

**Supabase Service Role Key (stored in n8n):**
- Key starts with: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im14Z2d4cG94Z3F1Ym9qdnVtamx0Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSJ...`
- If n8n credential is lost again, retrieve from: Supabase Dashboard → Project Settings → API Keys → service_role

**Google OAuth — Verified Working:**
- Tested `Continue with Google` button on https://yfit-deploy.vercel.app — redirects correctly to Google OAuth, callback goes to `mxggxpoxgqubojvumjlt.supabase.co/auth/v1/callback`. Flow is functional.
- **Verify tomorrow:** Complete a full sign-in with a real Google account to confirm the callback completes and user lands in the app.

**Google Cloud Console OAuth Branding — Updated:**
- App name changed from "ROGA Drone application" → **"YFIT AI"**
- Logo uploaded (YFIT blue logo, 119 KB PNG, 512×341px)
- Application home page: `https://yfitai.com`
- Application privacy policy: `https://yfitai.com/privacy`
- Application terms of service: `https://yfitai.com/terms`
- Authorized domain 2 changed from `rogadrone.com` → `yfitai.com`
- User support email: `don@rogadrone.com` (only Google-account-linked emails available in dropdown — `support@yfitai.com` requires Google Workspace setup to appear)
- Developer contact email: updated from `rogadroneemployee@gmail.com`
- Verification status: branding changes pending re-verification by Google. OAuth login continues to work during review.
- Google Cloud project name still shows "ROGA Drone application" in the top bar — this is the project name, not the OAuth app name, and does NOT affect users.

**Supabase Google OAuth Provider — Configured:**
- Google provider enabled in Supabase Auth → Providers → Google
- Client ID: `668225302369-sui51m1bkbo706pku73sfjv1ais9srul.apps.googleusercontent.com`
- Callback URL confirmed: `https://mxggxpoxgqubojvumjlt.supabase.co/auth/v1/callback`
- Skip nonce check: OFF (correct for web apps)
- Allow users without email: OFF (correct)

### May 18, 2026

**Social Media Pipeline — v3.7.0 (6 Platform CTAs + First Comment + Personal Story):**
- Updated  n8n node (v3.7.0):
  - TikTok: caption CTA = "👉 Link in bio → yfitai.com" (no URL in caption)
  - Instagram: caption CTA = "🔗 Link in bio → yfitai.com" (no URL in caption)
  - YouTube: full URL in caption + first comment
  - LinkedIn: full URL in caption + first comment
  - Pinterest: full URL in caption + first comment
  - Facebook: NO URL in caption (avoids reach penalty) — URL in first comment only
  - Added  — all 6 platforms now post link as first comment
- Added  body parameter to  n8n node
  - Uses Upload-Post native feature — posts comment immediately after video goes live
- Updated  Supabase Edge Function (v2.1.0):
  - GPT-4 prompt now writes from first-person personal story perspective
  - Story arc: struggle → discovery → transformation → YFIT as the tool
  - Each platform gets distinct tone, length, hook style
- Checked TikTok bio link (visible on profile page)
- Instagram bio link requires manual check (login required)
- All changes committed to yfit-app GitHub repo

### May 16, 2026

**Food Search — Complete Fix (6 bugs resolved):**
- Removed `outputDirectory` from `vercel.json` → serverless functions now deploy
- Updated `foodDatabase.js` URLs from `yfit-deploy.vercel.app` to `app.yfitai.com`
- Removed `Accept: application/json` header from `api/food/search.js` (caused intermittent 400s)
- Added 3-attempt retry logic to both `search.js` files
- Added `https://*.yfitai.com` to CSP `connect-src` in `index.html`
- Added `USDA_API_KEY` env var to the active Vercel project
- Built and deployed live update bundles 93, 94, 95, 96

**Translation Fixes:**
- Fixed 14 French strings accidentally in English section of `i18nResources.js`
- Fixed 1 Chinese string (`selectExercise`) in English section
- Fixed `Plate Scan` button hardcoded text in `NutritionEnhanced.jsx`
- Fixed `label_serving` raw key display in logged meals list

**Architecture Decisions:**
- Confirmed: Keep all 4 repos separate (yfit-app, yfit-marketing, video-service, yfit-admin)
- Confirmed: Food names stay in English (USDA limitation — same as all major fitness apps)
- Pending: Multilingual social media captions (user thinking)

### January 13, 2026
- Removed demo mode (26 files, ~200 references)
- Fixed date picker truncation on Android
- Created AUTOMATION_REFERENCE.md

### August 23, 2026

**Nutrition Food Search — Restored:**
- Reproduced the live failure at `/api/food/search?query=apple`: the endpoint returned USDA HTTP 400 responses with no food results.
- Root cause: the proxy used repeated GET `dataType` query parameters for a multi-dataset USDA search. USDA’s documented request shape uses POST with a JSON `dataType` array.
- Updated `api/food/search.js` to use POST, removed the insecure hardcoded key fallback, and added focused mock plus live USDA proxy tests.
- The corrected production proxy initially returned a safe HTTP 503 because `USDA_API_KEY` was missing from the active Vercel `yfit-app` project. The key was added to Production and Preview, then redeployed.
- Final live verification passed: `https://app.yfitai.com/api/food/search?query=apple&pageSize=5` returned HTTP 200 with USDA food results.
- All historical USDA key values were removed from this reference. Use only Vercel Environment Variables for future changes.
- Final source and documentation cleanup was committed to `yfit-app` as `1ed18fd` after the functional proxy fix `62bcb0b`; no mobile live-update bundle was required because the operational repair was server-side.

### November 13, 2026 — Medication Weekdays and Combination Ingredients

The user approved one chosen weekday for once-weekly medication and two distinct weekdays for twice weekly, with no off-day scheduled checkbox and no guessed weekday for existing medications. The user also approved separately entered ingredient names and exact strengths under one compound/combination parent, ingredient-level conflict comparisons, and grouped physician print/PDF output. No prescribed strength is inferred, summed or changed; a combination remains one parent schedule.

The complete code was first backed up in canonical `yfitai/yfit-app` branch `fix/medication-schedules-combinations-2026-11-13`, commit `87bd824a5fa0d979de111faaa243f79c53775ce8`, then merged to production `main` only after the additive database fields passed verification. The branch is retained as a backup; `main` now contains the feature, handoff report and combined SQL. The installed-phone archive release remains separate and pending.

`docs/MEDICATION_SCHEDULING_AND_COMBINATIONS_2026-11-13.md` records behavior and limits. The owner completed `database/add_medication_scheduling_and_ingredients.sql` in the existing YFIT Supabase SQL Editor. It adds nullable `scheduled_weekdays smallint[]` and `combination_ingredients jsonb`, type guards, structural constraints and schema-cache notification, without backfill, patient/dose updates, log deletion, RLS changes or function invocation. Both fields were absent before the migration and verified available afterward with a zero-row read. No rerun is required; the existing app GitHub/Vercel pipeline deployed the web feature.

75 automated regressions and 11 additional fictional form/list/doctor-print/PDF assertion groups passed. Both final web and Capacitor-target builds passed, with root/relative assets preserved. Build 108 and the existing phone archive remain unchanged; no installed-phone or real-patient end-to-end test is claimed. No production medical data was read or changed. Catalog projections passed zero-row checks; a zero-row type probe confirmed catalog UUID identifiers.

The former daily log mismatch path deleted today's records before rebuilding them. The new feature instead inserts only missing records and preserves taken/off-day/inactive/excess history. Current weekday choices are not applied retroactively to adherence; earlier wrongly generated logs can still bias historical summaries/Predictions. Cross-device insert concurrency is not solved by this feature. The current conflict table and unsaved comparison form warn about unresolved ingredients, duplicates, query failure, and limited non-dose-specific catalog coverage; they never establish medication safety. New scheduling labels cover all eight existing locales; new combination wording uses canonical English fallbacks. Other planned morning checks remain: normal six-platform execution outcomes, actual sign-in and report delivery.

**Owner SQL completion and web rollout, superseding the pending field/merge status above:** owner reported Success/no rows returned and saved at 17:21 EST. A combined zero-row projection returned HTTP 200 with both new fields available. The saved feature merged cleanly into `main` as `f0ae36b1c298369f15ba554c64b5b5b0b9b537c3`; all 75 medication regressions, 11 doctor-print/form assertion groups and food-proxy tests passed again before push. Live Vercel served the new `Medications-CGFic8Ve.js` module with both fields present and JavaScript MIME; sequential food search returned HTTP 200/five apple results. No real medication save/reload or completed user sign-in is claimed. No second SQL run is needed.

The current native updater is called from `src/App.jsx` and downloads the existing live-update archive. That archive is unchanged Build 108 and lacks the new medication feature. Web deployment alone is NOT an installed-phone release. Ask before publishing a new phone archive, then verify an actual device restart/update and its version. Native Google return/session plumbing remains a separate unresolved issue; do not promise it was repaired by the medication web change. Existing weekly records require owner weekday selection in My Medications → Edit, not historical inference.

---

## 🚨 Known Issues / Watch List

| Issue | Status | Notes |
|---|---|---|
| Social media monitoring — verify all 6 platforms posting | ✅ Done | v3.7.0 deployed May 18, 2026 — 6 platform CTAs + first_comment |
| Multilingual social media captions | Pending decision | Plan documented above |
| `yfit-deploy.vercel.app` still active | Intentional | Live update bundles served from here |
| USDA food search | ✅ Restored Aug 23 | POST request shape + Vercel `USDA_API_KEY` configured; live `apple` endpoint test returned HTTP 200 |
| **Supabase storage overage** | ✅ Resolved | Emergency cleanup (158 files / 271 MB deleted July 27). Edge Function + pg_cron now auto-cleans daily at 3 AM UTC. Actual live files ~88 MB. Billing meter may show elevated for 24-48h. Grace period until Aug 7, 2026. |
| **Google OAuth branding re-verification** | ✅ Approved | Google approved YFIT AI brand verification for project `southern-flash-298120`. |
| **Full Google sign-in flow end-to-end test** | ✅ Redirect fixed | Supabase Site URL and allow list now use `https://app.yfitai.com`; prior invalid-path error resolved. |
| **n8n storage cleanup workflow** | ✅ Deprecated | Replaced by Supabase Edge Function `storage-cleanup` (July 27, 2026). n8n workflow at https://n8n-railway-production-fbfd.up.railway.app can be disabled. |

---

*This file is the single source of truth for YFIT project state. Update it at the end of every session.*
