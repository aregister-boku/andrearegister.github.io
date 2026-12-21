# Revenue OS release status — single status authority
**Current hosted staging: R0.1-rc.6, targeted hosted smoke PASS.** [Open staging](https://aregister-boku.github.io/andrearegister.github.io/staging/revenue-os/). Ready for synthetic owner UAT; not approved for financial decisions.
**Production:** unchanged legacy prototype under validation; no financial model promotion.
**Owner acceptance:** rc.5.1 UAT recorded; rc.6 UAT pending. Production promotion blocked.

| Gate | Current evidence |
|---|---|
| Model/source tests | PASS 28/28 in final CI |
| Source CI | PASS [50911902122](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50911902122), source commit `eb1a52b40addb2c75502a03d9c82b6316f81cd9d`; alternate navigation, fresh-session, toggle, slider, zero-residual retry, market confirmation/ACH, all anomaly details, issuer trends and export regressions. Prior source CI 50911243342 also passed. |
| Staging-only PR & CI | PASS [PR #9](https://github.com/aregister-boku/andrearegister.github.io/pull/9), [50912129232](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50912129232); squash merge `2041c4ca17c9f423240b2d73fccd3ebaf848125f`; four-file diff restricted to staging HTML/manifest/README and stage test. Verified exact staging transform and source blob linkage; immutable model asset reused. |
| Postmerge staging smoke | PASS [50912298520](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50912298520) |
| Hosted smoke | PASS targeted live UI: rc.6 title and review off; opt-in 14 candidates, open optimization 14, slider to 100% 15, reset via keyboard 14 at 88%; unconfirmed US inventory 14; confirmed credit/debit with absent ACH 20 and Add ACH only; confirm ACH present 20 and Review ACH adoption only; Wells Fargo 85.1/85.1 → 0.0pp MoM and -2.1pp first-to-last; static fictional anomaly detail Not sized; no app errors observed. Initial pointer click on reset did not activate; keyboard activation succeeded. Duplicate staging warning is cosmetic follow-up. Clean reload verified. |
| Owner UAT | OPEN [prior feedback](UAT_R0.1-rc.5.1.md) — rc.6 synthetic review pending. |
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
Source app and independently expanded browser regressions: eb1a52b40addb2c75502a03d9c82b6316f81cd9d. Source CI 50911902122, staging PR #9 premerge 50912129232 and postmerge 50912298520 passed; targeted hosted smoke passed. Owner UAT remains open. Corrected candidate activation/navigation, market-scoped stack confirmation, US ACH mutual exclusion, anomaly sample/details, issuer MoM and profile scope labels. No new commercial financial amounts. Owner UAT and all financial promotion gates remain open.
