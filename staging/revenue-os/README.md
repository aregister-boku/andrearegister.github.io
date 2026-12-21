# Payments Revenue OS — hosted staging

**Testing URL:** https://aregister-boku.github.io/andrearegister.github.io/staging/revenue-os/

**Release:** R0.1-rc.6. Source commit `eb1a52b40addb2c75502a03d9c82b6316f81cd9d`; source CI [50911902122](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50911902122) passed. See release.json for source lineage. This is an isolated *path and storage namespace* on the existing GitHub Pages site, not a private or separately authenticated domain. Do not enter merchant/client data. Search indexing is discouraged by noindex metadata, not prevented by access control.

## Promotion process
1. Continue implementing financial requirements in staging/revenue-os-integrity (draft PR #2).
2. Run unchanged source model and browser checks; record immutable commit and CI evidence.
3. Prepare a **staging-only** deployment PR against main: copy candidate HTML/model to this directory; apply the staging title/build metadata, warning, relative portfolio links, `pros_staging_tracking` key and STAGING CSV prefix. Publish a content-addressed model script using its blob hash in the filename, keep older versioned scripts available for cached HTML, point HTML and release.json to the same immutable name, and increment rc. Keep production root files unchanged. Main's staging snapshot is a release artifact, not an alternate development source.
4. Require the staging smoke workflow to pass; merge only the isolated staging PR. Verify hosted URL, build and smoke checks. Record owner UAT in the candidate's release status and reopen failing gates.
5. Only promote production through the separate financial-model PR after all P0 gates, independent reconciliation and owner acceptance. No staging publication constitutes production approval. Rollback staging via a staging-only PR restoring the previous snapshot and manifest.

## Manual UAT
- Verify banner and build, no data on opening, and no unsupported combined impact or ROI.
- Select Brazil and Germany, inspect methods, clear both countries; verify stale findings clear. No dollar sizing absent sufficient inputs.
- Open analysis layers and confirm the profile-derived volume and VAMP; test strategy changes, clearing and re-entering inputs, CSV export (STAGING prefix).
- Log a fictional execution-tracking entry, refresh and verify it persists; production tracking must remain untouched.
- Validate each financial formula against an independently calculated fixture as it is implemented. Do not approve production based only on this smoke.

RC2 UAT: check explicit bill face value, processed volume and revenue, cohort net churn and 24-month gross value; exact $14 ATV (504 bps) and $10 ATV (590 bps); candidate records restored after volume and ticket roundtrips; no business export; UAT CSV only. Return to production link is present in staging banner. Financial definitions and benchmarks still pending owner approval.

RC3 UAT: target slider and effective output agree; profile lifetime shared; $5.8752M unreconciled model/report gap explicit; cohort Month 12 end survival 25.7% both table and card; 8.73 billable months within 24 and 9.35 uncapped expected months are separate from assumed 15; CoP gap only in bps and all opportunities unsized; one credential-lifecycle family with source IDs in CSV. No business exports or financial promotion.

RC4 UAT: default canonical synthetic subscription scenario derives $185.8752M successful annual volume, $14 ticket, 9.35 months uncapped expected lifetime, and leaves recognized revenue blank. At 92% initial target, gross lift $436,800/month, incremental processing fees $22,027.20, incremental cash after fees $414,772.80; illustrative cash contribution $283,732.80 before other costs, not EBITDA. Reported mode restores $180M reported volume, $50M revenue, 15 months lifetime and $5.8752M scope gap; net economics withheld. Verify zero lift, roundtrip and failed-fee inputs. CoP detailed stack is independent, not added to shared scenario. No approved financial totals or production promotion.

RC5 UAT: Revenue Action Planning Engine includes a synthetic 100-bill fixture (130 standalone matches, 90 unique bills, $1,260 gross, 10 residual). Candidate CSV includes potential overlap domain, no approved amounts. Canonical/detailed CoP default annual difference $418,219.20 (FX only); set cross-border to 0 and confirm $0 difference; no full economics/operating losses claim. Acquisition fixture: 1,000 visitors × 80% × 50% × 50% = 200 attempts; 25% failures, 50% recovery = 175 collected; 80% confirmation = 140 confirmed (14% conversion). Zero start rate returns zero. Issuer and anomaly screens clearly fictional; filtered counts, no unverified merchant attribution. Selected official references linked; remaining benchmarks unverified. No production promotion.

RC5.1: hosted rc5 smoke caught a cached older calculation script paired with new HTML. Versioned model path is required and CI checks the exact manifest/HTML/model identity; fresh hosted smoke and owner UAT required. No model calculation changes.

RC6 UAT: candidate review is off by default and visibly opt-in in Business Profile. Open layers and tabs in different orders, enable review, capture candidate IDs, move billthrough target 88 → 93.9 → 88, and check identical IDs on return. Disable/re-enable and compare a fresh session. Select US with no inventory confirmation: no missing methods or ACH promotion. Mark credit/debit, confirm absent ACH: exactly one Add ACH candidate. Check ACH, reconfirm: Add ACH disappears; eligible US CoP offers one Review ACH adoption. Change market scope and confirm again. All candidates unapproved; CSV remains UAT-only. Check all ten anomaly details: no dollars, live labels, or named incident attribution; Wells Fargo independent synthetic MoM 0.0pp (85.1 → 85.1), full series first-last -2.1pp. Profile scope labels separate independent modules. No production approval.
