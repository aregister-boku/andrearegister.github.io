# Revenue OS release status — single status authority
**Production:** legacy prototype with containment warning; underlying financial model not validated. Main unchanged by R0.1 candidate.
**Candidate:** R0.1, branch staging/revenue-os-integrity; NOT approved for production. Branch is source staging, not a deployed preview.
**Acceptance:** owner review pending (Andrea Register).

| Gate | Status / evidence |
|---|---|
| Local deterministic model tests | PASS 8/8 (node --test tests/revenue-os-model.test.js) |
| Local source checks | PASS 3/3 (node --test tests/revenue-os-source.test.js) |
| App smoke / browser and export | NOT RUN locally: Chromium executable absent; CI browser job requested; results pending |
| All module formula checks / benchmark source validation | OPEN |
| Real scenario reconciliation / independent finance review | OPEN |
| Mobile, accessibility and staging user acceptance | OPEN |
| Production release and live Pages check | NOT PROMOTED |

## Rollback
R0.1 is isolated from main. Close/revise the draft PR if checks fail; if later merged, revert the release commit and verify hosting. Never replace prior source without review. No schema migration or merchant data needed.

## Next
Run CI; fix browser failures; build canonical profile schema and fixture for Brazil/Germany plus first-attempt/after-retry gross/net bridge; obtain owner approval of definitions before enabling reconciled totals. Only then restore financial decision and capacity views.
