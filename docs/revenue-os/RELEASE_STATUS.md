# Revenue OS release status — single status authority
**Current hosted staging: R0.1-rc.4.** [Open staging](https://aregister-boku.github.io/andrearegister.github.io/staging/revenue-os/).
**Production:** unchanged legacy prototype under validation; no financial model promotion.
**Owner acceptance:** rc.2 UAT recorded; rc.3/rc.4 owner UAT pending. Production promotion blocked.

| Gate | Current evidence |
|---|---|
| Local model/source tests | PASS 19/19 |
| Source CI | PASS [50888178196](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50888178196) (source commit 53b1c25808d28cd94513cf1185716db963954684; browser regression and CSV) |
| Staging-only PR & CI | PASS [PR #6](https://github.com/aregister-boku/andrearegister.github.io/pull/6), [50888415448](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50888415448); commit f3b2090588e5a0014c74157715ce6297306ba08f; verified five-file diff limited to staging + staging-specific test |
| Postmerge staging smoke | PASS [50888574080](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50888574080) |
| Hosted smoke | PASS live rc.4 title/banner, return link, canonical volume 185.8752M, recognition blank, lifetime 9.35, zero lift, 92% target with $436,800 gross, $22,027.20 incremental fees, $414,772.80 cash after fees, $283,732.80 contribution monthly; aggregate remains withheld |
| rc.4 owner UAT | OPEN |
| Actual scope, revenue recognition, cross-intervention overlaps, detailed fee stack, benchmark provenance, independent review | OPEN |
| Production promotion | BLOCKED; draft PR #2 not merged |

## Release policy
Financial labels cannot substitute for economic reconciliation. Staging takes synthetic test data only, is publicly accessible (noindex, not private), separate tracking namespace, and UAT CSV only. No root production changes from staging snapshot. Rollback stage by restoring previous stage snapshot/manifest with a staging-only PR. Financial production promotion requires full P0 model proof, independent fixture/review and explicit owner approval.

## History
- rc.1: [owner UAT](UAT_R0.1-rc.1.md). Staging environment accepted only, finance model blocked. Source CI 50847051841, stage PR #3.
- rc.2: [owner UAT](UAT_R0.1-rc.2.md). Fixed ticket, reference labels, deterministic roundtrip and copy; remaining defects and scope mismatch. Source CI 50856378643; stage PR #4 / CI 50856650237. Production untouched.
- rc.3: target display, shared lifetime, month-end cohort retention, credential-lifecycle family, CoP sizing withheld; no financial aggregation, UAT exports stage-only. Definition and population/recognition decisions remain open. 


- rc.4: fixed-price synthetic canonical scenario, independent reported scenario, incremental collections/fees/cash bridge; 19 model/source checks and browser tests pass, hosted smoke confirmed. Owner UAT remains open. Live inspection found legacy copy "execution-ready configurations" and "cost and revenue projections update automatically"; correct in next candidate, along with decline-table "revenue at risk" and remaining diagnostic labels. No P0 closure.

## rc.5 source candidate (not yet published)
Code commit 28e51eceee8bf0a472f39af9773cb3549e608b08; 25 local deterministic/source checks passed. [Source CI 50894087113](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50894087113) pending; previous rc5 pre-reference-change source CI 50893890572 passed. Owner UAT and full production validation remain pending.
