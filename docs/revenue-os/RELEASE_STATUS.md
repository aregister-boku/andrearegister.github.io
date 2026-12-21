# Revenue OS release status — single status authority
**Production:** legacy prototype with containment warning; underlying financial model not validated. Main unchanged by R0.1 candidate.
**Candidate:** R0.1, branch staging/revenue-os-integrity; NOT approved for production. Branch is source staging, not a deployed preview.
**Acceptance:** owner review pending (Andrea Register).

| Gate | Status / evidence |
|---|---|
| Local deterministic model tests | PASS 8/8 locally and GitHub Actions PR run 50846667871 |
| Local source checks | PASS 3/3 locally and GitHub Actions PR run 50846667871 |
| App smoke / browser and export | PASS GitHub Actions PR run [50846667871](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50846667871) at source head e2bd4474e4e13df200ff6ecb235093b4c3748660: initial state, multi-market/reselection, profile defaults, strategy invariance, aggregate withholding, CSV and console errors. Local Chromium unavailable; initial CI run failed installing dependencies on Ubuntu 26.04, resolved by pinning 24.04. |
| All module formula checks / benchmark source validation | OPEN |
| Real scenario reconciliation / independent finance review | OPEN |
| Mobile, accessibility and staging user acceptance | OPEN |
| Production release and live Pages check | NOT PROMOTED |

## Rollback
R0.1 is isolated from main. Close/revise the draft PR if checks fail; if later merged, revert the release commit and verify hosting. Never replace prior source without review. No schema migration or merchant data needed.

## Next
Keep CI green; build canonical profile schema and fixture for Brazil/Germany plus first-attempt/after-retry gross/net bridge; obtain owner approval of definitions before enabling reconciled totals. Only then restore financial decision and capacity views.
