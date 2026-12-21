# Revenue OS release status — single status authority
**Current hosted staging: R0.1-rc.5.1, targeted hosted smoke PASS.** [Open staging](https://aregister-boku.github.io/andrearegister.github.io/staging/revenue-os/). Ready for synthetic owner UAT; not approved for financial use.
**Production:** unchanged legacy prototype under validation; no financial model promotion.
**Owner acceptance:** rc.5.1 UAT recorded; narrowed promotion blockers. rc.6 candidate pending. Production promotion blocked.

| Gate | Current evidence |
|---|---|
| Local model/source tests | PASS 25/25 |
| Source CI | PASS [50894087113](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50894087113) (source commit 28e51eceee8bf0a472f39af9773cb3549e608b08; browser regression and CSV) |
| Staging-only PR & CI | PASS [PR #7](https://github.com/aregister-boku/andrearegister.github.io/pull/7), [50907729924](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50907729924); stage-only merge d969d39cdf3c4d4bb5e720441f6a8fda1576c998 |
| Postmerge staging smoke | PASS [50907963722](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50907963722) |
| Hosted smoke | rc.5 FAIL (new HTML, mismatched model functions; suspected cache). rc.5.1 PASS targeted live smoke: refreshed banner/title, pinned script `revenue-os-model.87539aec5176.js`, Payment Optimization → Decision Engine, expanded overlap fixture: 130 matches, 90 unique recovered bills, $1,260 gross, 10 residual. |
| Deployment patch | [PR #8](https://github.com/aregister-boku/andrearegister.github.io/pull/8) merged staging-only `0a509ce2af8fdec4842d7eb47ee57fbf9ab33a29`; premerge [50908542492](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50908542492) and postmerge [50908702243](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50908702243) PASS. Immutable content-addressed model and header correction. |
| Owner UAT | rc.5.1 feedback recorded in [UAT_R0.1-rc.5.1.md](UAT_R0.1-rc.5.1.md); rc.6 owner UAT pending |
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
Code commit 28e51eceee8bf0a472f39af9773cb3549e608b08; 25 local deterministic/source checks passed. [Source CI 50894087113](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50894087113) passed; stage CI passed, but hosted smoke failed. The deployed HTML and loaded script did not match. PR #8 merged the immutable script filename and expanded deployment gate; premerge/postmerge CI and targeted live smoke passed. Full owner UAT pending. Owner UAT and full production validation remain pending.

## rc.6 remediation candidate
Source app and independently expanded browser regressions: eb1a52b40addb2c75502a03d9c82b6316f81cd9d. Prior source CI 50911243342 passed; latest source CI 50911902122 and final staging-only PR #9 checks pending. Corrected candidate activation/navigation, market-scoped stack confirmation, US ACH mutual exclusion, anomaly sample/details, issuer MoM and profile scope labels. No new commercial financial amounts. Owner UAT and all financial promotion gates remain open.
