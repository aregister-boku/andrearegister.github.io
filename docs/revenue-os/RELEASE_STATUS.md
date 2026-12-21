# Revenue OS release status — single status authority
**Current hosted staging: R0.1-rc.5, runtime verification FAILED.** [Open staging](https://aregister-boku.github.io/andrearegister.github.io/staging/revenue-os/). Do not perform owner UAT until the cache-safety patch is verified.
**Production:** unchanged legacy prototype under validation; no financial model promotion.
**Owner acceptance:** rc.2 UAT recorded; subsequent owner UAT pending. Production promotion blocked.

| Gate | Current evidence |
|---|---|
| Local model/source tests | PASS 25/25 |
| Source CI | PASS [50894087113](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50894087113) (source commit 28e51eceee8bf0a472f39af9773cb3549e608b08; browser regression and CSV) |
| Staging-only PR & CI | PASS [PR #7](https://github.com/aregister-boku/andrearegister.github.io/pull/7), [50907729924](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50907729924); stage-only merge d969d39cdf3c4d4bb5e720441f6a8fda1576c998 |
| Postmerge staging smoke | PASS [50907963722](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50907963722) |
| Hosted smoke | FAIL: rc.5 HTML rendered, but missing runtime functions overlapFixture/countAnomalies indicate mismatched older model script (likely browser/CDN cache). |
| Deployment patch | [PR #8](https://github.com/aregister-boku/andrearegister.github.io/pull/8) R0.1-rc.5.1 pins an immutable content-addressed model, corrects header, and tests manifest/file/runtime identity; CI pending. |
| Owner UAT | BLOCKED by hosted runtime mismatch |
| Actual scope, revenue recognition, cross-intervention overlaps, detailed fee stack, benchmark provenance, independent review | OPEN |
| Production promotion | BLOCKED; draft PR #2 not merged |

## Release policy
Financial labels cannot substitute for economic reconciliation. Staging takes synthetic test data only, is publicly accessible (noindex, not private), separate tracking namespace, and UAT CSV only. No root production changes from staging snapshot. Rollback stage by restoring previous stage snapshot/manifest with a staging-only PR. Financial production promotion requires full P0 model proof, independent fixture/review and explicit owner approval.

## History
- rc.1: [owner UAT](UAT_R0.1-rc.1.md). Staging environment accepted only, finance model blocked. Source CI 50847051841, stage PR #3.
- rc.2: [owner UAT](UAT_R0.1-rc.2.md). Fixed ticket, reference labels, deterministic roundtrip and copy; remaining defects and scope mismatch. Source CI 50856378643; stage PR #4 / CI 50856650237. Production untouched.
- rc.3: target display, shared lifetime, month-end cohort retention, credential-lifecycle family, CoP sizing withheld; no financial aggregation, UAT exports stage-only. Definition and population/recognition decisions remain open. 


- rc.4: fixed-price synthetic canonical scenario, independent reported scenario, incremental collections/fees/cash bridge; 19 model/source checks and browser tests pass, hosted smoke confirmed. Owner UAT remains open. Live inspection found legacy copy "execution-ready configurations" and "cost and revenue projections update automatically"; correct in next candidate, along with decline-table "revenue at risk" and remaining diagnostic labels. No P0 closure.

## rc.5 source and deployment
Code commit 28e51eceee8bf0a472f39af9773cb3549e608b08; 25 local deterministic/source checks passed. [Source CI 50894087113](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50894087113) passed; stage CI passed, but hosted smoke failed. The deployed HTML and loaded script did not match. PR #8 proposes an immutable script filename and an expanded deployment gate. Owner UAT and full production validation remain pending.
