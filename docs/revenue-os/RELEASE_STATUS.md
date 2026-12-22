# Revenue OS release status — single status authority
**Current hosted staging: R0.1-rc.7; targeted hosted smoke PASS.** [Open staging](https://aregister-boku.github.io/andrearegister.github.io/staging/revenue-os/). Owner UAT accepted this build for synthetic demo only; not approved for business decisions.
**Production:** R0.1 public synthetic portfolio demo LIVE; hosted production smoke PASS. [Open production](https://aregister-boku.github.io/andrearegister.github.io/payments-os.html). Financial-use approval remains blocked.
**Owner acceptance:** [rc.6 UAT](UAT_R0.1-rc.6.md) passed six named blockers; promotion held on reported initialization discrepancy. [rc.7 owner UAT](UAT_R0.1-rc.7.md) PASS; explicit synthetic-demo-only promotion approval.

| Gate | Current evidence |
|---|---|
| Source CI | PASS [50932206658](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50932206658), commit `50fb9f1fa68470c260b0bf4619fbe30dc05918de`; deterministic model/source and expanded browser (first paint, mode roundtrip, changed inputs, zero churn, reset, reload, planner disclosure, issuer fixture mean, prior regressions/CSV). |
| Staging-only PR & CI | PASS [PR #10](https://github.com/aregister-boku/andrearegister.github.io/pull/10), [50932462175](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50932462175); squash merge `3f105e5d458cfb5e3e6474468a75380f8cb1455e`. Verified exact four-path staging/test diff, no root page changed; immutable model reused. |
| Postmerge staging smoke | PASS [50932616030](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50932616030) |
| Hosted smoke | PASS targeted live rc.7: exactly one warning; initial canonical $185.8752M / 9.345794 months / blank recognized revenue; reported 180/15/50; canonical restored exact initial profile; price $20 → $265.536M; explicit reset and reload restore exact original state. Review 14, confirmed empty US 22, Show more (5 additional) ↔ Show fewer and aria expansion; reload left clean baseline. rc.6 fresh hosted check also showed canonical $185.8752M / 9.345794 before/after mode switch, so original stale values could not independently be reproduced. |
| Owner UAT | PASS for public synthetic demonstration only. Actual financial decision use not accepted. |
| Actual scope, revenue recognition, cross-intervention overlaps, detailed fee stack, benchmark provenance, independent review | OPEN |
| Public synthetic demo promotion | APPROVED; [PR #11](https://github.com/aregister-boku/andrearegister.github.io/pull/11) merged `150ebb07b244c793c364a03a48eb8ecec07a48eb`; premerge CI [50971012445](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50971012445) PASS. Postmerge CI [50971205856](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50971205856) PASS; hosted production smoke PASS. |
| Actual financial model promotion | BLOCKED; draft PR #2 not merged. |

## Release policy
Financial labels cannot substitute for economic reconciliation. Staging takes synthetic test data only, is publicly accessible (noindex, not private), separate tracking namespace, and UAT CSV only. Approved synthetic portfolio demo can be published using the tested snapshot and production-specific warning/disabled exports; financial model promotion remains separately gated. Rollback stage by restoring previous stage snapshot/manifest with a staging-only PR. Financial production promotion requires full P0 model proof, independent fixture/review and explicit owner approval.

## History
- rc.1: [owner UAT](UAT_R0.1-rc.1.md). Staging environment accepted only, finance model blocked. Source CI 50847051841, stage PR #3.
- rc.2: [owner UAT](UAT_R0.1-rc.2.md). Fixed ticket, reference labels, deterministic roundtrip and copy; remaining defects and scope mismatch. Source CI 50856378643; stage PR #4 / CI 50856650237. Production untouched.
- rc.3: target display, shared lifetime, month-end cohort retention, credential-lifecycle family, CoP sizing withheld; no financial aggregation, UAT exports stage-only. Definition and population/recognition decisions remain open. 


- rc.4: fixed-price synthetic canonical scenario, independent reported scenario, incremental collections/fees/cash bridge; 19 model/source checks and browser tests pass, hosted smoke confirmed. Owner UAT remains open. Live inspection found legacy copy "execution-ready configurations" and "cost and revenue projections update automatically"; correct in next candidate, along with decline-table "revenue at risk" and remaining diagnostic labels. No P0 closure.

## rc.5 source and deployment
Code commit 28e51eceee8bf0a472f39af9773cb3549e608b08; 25 local deterministic/source checks passed. [Source CI 50894087113](https://github.com/aregister-boku/andrearegister.github.io/actions/runs/50894087113) passed; stage CI passed, but hosted smoke failed. The deployed HTML and loaded script did not match. PR #8 merged the immutable script filename and expanded deployment gate; premerge/postmerge CI and targeted live smoke passed. Full owner UAT pending. Owner UAT and full production validation remain pending.

## rc.6 remediation candidate
Source app and independently expanded browser regressions: eb1a52b40addb2c75502a03d9c82b6316f81cd9d. Source CI 50911902122, staging PR #9 premerge 50912129232 and postmerge 50912298520 passed; targeted hosted smoke passed. Owner UAT remains open. Corrected candidate activation/navigation, market-scoped stack confirmation, US ACH mutual exclusion, anomaly sample/details, issuer MoM and profile scope labels. No new commercial financial amounts. Owner UAT and all financial promotion gates remain open.

## rc.7 remediation candidate
Owner rc.6 UAT recorded. Canonical defaults derived before HTML render with a single projection reused by edits and reset. Explicit session-only policy; normal reload resets, shared profile/target reset leaves independent fixture inputs and review opt-in unchanged. Face value and successful volume separated from recognized revenue, finite billable months distinguished from uncapped lifetime. Planner disclosure state and copy fixed; issuer comparison uses rounded unweighted fixture mean, not market average; one stage note. Source/browser, premerge and postmerge staging CI PASS; targeted hosted smoke PASS; owner synthetic demo acceptance passed. No P0 financial gate closed.

## R0.1 public synthetic demo
Owner-approved R0.1-rc.7 promoted via dedicated production-only PR #11. Immutable model unchanged (`87539aec517626617b7b294c07213382a1813f46`); production title/banner and identity, no exports, separate demo storage namespace preserving stage and legacy entries. Source/model and browser regression + unchanged staging export CI PASS. Root portfolio links unchanged. Postmerge CI 50971205856 PASS; hosted production smoke PASS: R0.1 demo banner and versioned model asset, initial canonical $185.8752M / 9.345794 months, recognized revenue blank. Reported 180/15/50 and canonical restore exact initial state; 14 review candidates, confirmed empty US 22; public export controls hidden; reload returns exact clean baseline. Browser extension metadata errors unrelated to application were present; no application errors observed in targeted smoke. Full staging export and production direct export-denial regression passed in CI. [Production release note](https://github.com/aregister-boku/andrearegister.github.io/blob/main/docs/revenue-os/PRODUCTION_RELEASE.md). Polish deferred to next staging cycle. Actual merchant financial validation remains open.
