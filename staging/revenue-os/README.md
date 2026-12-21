# Payments Revenue OS — hosted staging

**Testing URL:** https://aregister-boku.github.io/andrearegister.github.io/staging/revenue-os/

**Release:** R0.1-rc.3. Source commit `eb3de69393fb8019a0c6257265281ead4b2d795b`; source CI [50883002035](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50883002035) passed. See release.json for source lineage. This is an isolated *path and storage namespace* on the existing GitHub Pages site, not a private or separately authenticated domain. Do not enter merchant/client data. Search indexing is discouraged by noindex metadata, not prevented by access control.

## Promotion process
1. Continue implementing financial requirements in staging/revenue-os-integrity (draft PR #2).
2. Run unchanged source model and browser checks; record immutable commit and CI evidence.
3. Prepare a **staging-only** deployment PR against main: copy candidate HTML/model to this directory; apply the staging title/build metadata, warning, relative portfolio links, `pros_staging_tracking` key and STAGING CSV prefix. Update release.json and increment rc. Keep production root files unchanged. Main's staging snapshot is a release artifact, not an alternate development source.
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
