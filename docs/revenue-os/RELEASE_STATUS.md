# Revenue OS release status — single status authority
**Current hosted staging: R0.1-rc.3.** [Open staging](https://aregister-boku.github.io/andrearegister.github.io/staging/revenue-os/).
**Production:** unchanged legacy prototype under validation; no financial model promotion.
**Owner acceptance:** rc.2 UAT recorded; rc.3 UAT pending. Production promotion remains blocked.

| Gate | Current evidence |
|---|---|
| Local model/source tests | PASS 17/17 |
| Source CI | PASS [50883002035](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50883002035) (source commit eb3de69393fb8019a0c6257265281ead4b2d795b; browser regression and CSV) |
| Staging-only PR & CI | PASS [PR #5](https://github.com/aregister-boku/andrearegister.github.io/pull/5), [50883292096](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50883292096); commit 321c5c4d372f8badae0d39d9f4b7aac3e29c7002; verified five-file diff limited to staging + staging-specific test |
| Hosted smoke | PASS live rc.3 title/banner, return link, 88% slider/output, explicit $5.88M volume difference, 8.73/9.35/15 cohort distinction, 25.7% Month 12 table/card |
| rc.3 owner UAT | OPEN |
| Scope, revenue recognition, fee bridge, all intervention overlaps, benchmark provenance, independent review | OPEN |
| Production promotion | BLOCKED; draft PR #2 not merged |

## Release policy
Financial labels cannot substitute for economic reconciliation. Staging takes synthetic test data only, is publicly accessible (noindex, not private), separate tracking namespace, and UAT CSV only. No root production changes from staging snapshot. Rollback stage by restoring previous stage snapshot/manifest with a staging-only PR. Financial production promotion requires full P0 model proof, independent fixture/review and explicit owner approval.

## History
- rc.1: [owner UAT](UAT_R0.1-rc.1.md). Staging environment accepted only, finance model blocked. Source CI 50847051841, stage PR #3.
- rc.2: [owner UAT](UAT_R0.1-rc.2.md). Fixed ticket, reference labels, deterministic roundtrip and copy; remaining defects and scope mismatch. Source CI 50856378643; stage PR #4 / CI 50856650237. Production untouched.
- rc.3: target display, shared lifetime, month-end cohort retention, credential-lifecycle family, CoP sizing withheld; no financial aggregation, UAT exports stage-only. Definition and population/recognition decisions remain open. 

## rc.4 source candidate (hosted publication pending)
Source commit `53b1c25808d28cd94513cf1185716db963954684`; [source CI 50888178196](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50888178196) PASS 19 unit/source + browser. Stage-only [PR #6](https://github.com/aregister-boku/andrearegister.github.io/pull/6); no production change. Owner UAT and independent external reconciliation remain pending.
