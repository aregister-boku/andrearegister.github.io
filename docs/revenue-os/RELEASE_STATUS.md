# Revenue OS release status — single status authority
**Production:** legacy prototype with containment warning; underlying financial model not validated. Production root files unchanged by the R0.1 staging deployment.
**Hosted staging:** [R0.1-rc.1](https://aregister-boku.github.io/andrearegister.github.io/staging/revenue-os/), source candidate `f60ab130514e501ef0ea6179a708489e93f28058` from branch `staging/revenue-os-integrity`, NOT approved for production. Staging-only PR #3 merged `1b31ae915868e7c4d4359aee8c6e5c3baa06935e`; root production HTML blobs verified unchanged. Public unauthenticated Pages path with noindex, stage-only storage and STAGING CSV prefix; synthetic data only.
**Acceptance:** owner review pending (Andrea Register).

| Gate | Status / evidence |
|---|---|
| Local deterministic model tests | PASS 8/8 locally and GitHub Actions PR run 50846667871 |
| Local source checks | PASS 3/3 locally and GitHub Actions PR run 50846667871 |
| App smoke / browser and export | PASS GitHub Actions PR run [50846667871](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50846667871) at source head e2bd4474e4e13df200ff6ecb235093b4c3748660: initial state, multi-market/reselection, profile defaults, strategy invariance, aggregate withholding, CSV and console errors. Local Chromium unavailable; initial CI run failed installing dependencies on Ubuntu 26.04, resolved by pinning 24.04. |
| Hosted staging snapshot, storage isolation and Pages deployment | PASS [premerge staging smoke](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50848083997), [Pages deployment](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50848289572). Live browser displayed R0.1-rc.1; Brazil + Germany yielded five candidate actions / two must-have gaps, all unsized, no combined financial impact. Reloaded to initial state for owner testing. |
| All module formula checks / benchmark source validation | OPEN |
| Real scenario reconciliation / independent finance review | OPEN |
| Mobile, accessibility and staging user acceptance | OPEN |
| Production release and live Pages check | NOT PROMOTED |

## Rollback
R0.1 development remains isolated in draft PR #2. Main hosts only the staging snapshot in staging/revenue-os/. Roll back staging via a staging-only PR restoring the prior snapshot/manifest; do not modify root production pages. Never replace prior source without review. No schema migration or merchant data needed.

## Next
Owner UAT on hosted R0.1-rc.1; fix remaining draft labels (e.g. payment method heading says ranked by revenue impact despite unsized candidates, decision panel says execution-ready configurations despite candidate status). Keep CI green; build canonical profile schema and fixture for Brazil/Germany plus first-attempt/after-retry gross/net bridge; obtain owner approval of definitions before enabling reconciled totals. Only then restore financial decision and capacity views.

## 2026-12-21: owner UAT of R0.1-rc.1 and next candidate
Hosted staging R0.1-rc.1: https://aregister-boku.github.io/andrearegister.github.io/staging/revenue-os/ — product owner accepted staging environment only; explicitly rejected model promotion. See UAT_R0.1-rc.1.md. R0.1-rc.2 source on draft PR #2: 14 local deterministic/source checks passed; browser unable to launch in local environment, CI pending. Do not publish rc.2 until browser integration passes. Do not promote production until remaining P0 gates and owner approval. 

### Hosted rc.2 — ready for UAT, not production
- Source CI [50856378643](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50856378643): PASS (model/source checks, browser regression & UAT export).
- Staging snapshot PR [#4](https://github.com/aregister-boku/andrearegister.github.io/pull/4): isolated staging smoke CI [50856650237](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50856650237) PASS. Merged commit `3dfac814663f366495b2da709f2bfa3078c26246`; diff restricted to staging snapshot and staging-specific test.
- Live browser verified title and banner R0.1-rc.2, return-to-production link, canonical profile labels. Hosted stage ready for owner UAT. Production root unchanged by this deployment.
- Remaining production gates: owner approval of metric definitions, full independent module fee/cost/recognition and overlap reconciliation, verified benchmark provenance, additional edge-case/browser/accessibility tests, explicit owner acceptance. No actual outcome claims, aggregate or business exports approved.

## R0.1-rc.3 source candidate
**Current hosted staging:** rc.2; owner UAT recorded in UAT_R0.1-rc.2.md. **Production:** unchanged, not approved for financial decision use. rc.3 source changes and 17 local model/source checks pass; browser CI and staging promotion pending. The model's population, recognition, net fee and overlap reconciliation remain open. Owner acceptance required; no release based on labels alone.
