# Payments Revenue OS — Product requirements
**Revision:** R0.1-rc.4 draft | **Date:** 2026-12-21 | **Product owner:** Andrea Register (review pending)
**Status:** Staging candidate; not validated for financial decisions or production promotion.

## Purpose
Demonstrate a repeatable payments decision workflow for product, payments, engineering and finance leaders: identify problems, model incremental economics, prioritize feasible interventions, measure outcomes. A trustworthy, smaller opportunity is preferable to an impressive but unsupported total. This is a synthetic/manual-input prototype, not an integrated payments platform or advice to commit funds.

## Scope and non-goals
- Profile; four analysis layers (Revenue Capture, Payment Optimization, Revenue Intelligence, Payments Economics); candidate registry, strategy prioritization and CSV; optional execution tracking.
- One versioned scenario, typed opportunities, explicit sources, assumptions, units, periods, population, formulas, validation, dependencies, effort and audit trail.
- No production transaction ingestion, no merchant data, no autonomous execution, no audited benchmark claims, no actual financial outcome claims.
- Do not equate collected payment volume with merchant revenue, merchant sales with processor revenue, annual gross with net cash, a benchmark gap with attainable savings, or 24-month cohort value with annual revenue.

## Requirements and acceptance gates
| ID | Requirement | Acceptance |
|---|---|---|
| ROS-001 | Portfolio claim governance | All public metrics have consistent definition, timeframe, evidence classification and limitations; 20–30 hours/week estimated actual and 40 target never conflated. |
| ROS-002 | Canonical scenario | Explicit units and validation; coherent volume, attempts, ATV, price, first attempt and final billthrough, VAMP and market mix. No midpoint substituted for exact input. A module override is labeled as a scoped separate scenario. Changing a baseline invalidates dependent findings. |
| ROS-003 | Typed opportunity ledger | Unique ID, measure, amount in cents, time horizon, eligible source population, scenario/version, calculation version, evidence and approval. Duplicate IDs or overlapping populations fail closed. No legacy values silently approved. |
| ROS-004 | Incremental financial bridge | Allocate sequentially against residual eligible pools; do not sum alternative treatments of the same transactions. Reconcile baseline → incremental collections → incremental costs → margin/net cash separately. Preserve negative outcomes. LTV separate; no artificial cap or arbitrary haircut as proof. |
| ROS-005 | Payment method sizing | Use market-specific eligible failed/abandoned checkout, incremental conversion after cannibalization, overlap allocation and fees. Market adoption share is context, not lift. Same market-method ID and result across cards, layer and engine. No amount if missing evidence. |
| ROS-006 | Billthrough/retry | Define first-attempt and final collection separately, apply recovery only to residual declines, reconcile baseline and projected collections and difference. Model baseline and projected retry costs, then incremental net. Sub-options not additive to parent; no LTV plus annual contribution. |
| ROS-007 | Cost of payments | Exact profile volume/ATV and VAMP; coherent mix (sum 100% or explicit normalized basis), zero valid, no overlapping fee/rail effects. Benchmark gap is diagnostic not realizable saving. Document fee basis, geography, effective dates and source confidence. |
| ROS-008 | Other diagnostics | Acquisition, issuer, anomaly, cohort and stack audit individually tested against hand-calculated fixtures. Scope and horizon explicit, no false precision. |
| ROS-009 | Prioritization and capacity | Strategy changes ranking only. Resource plan must use reviewed person-weeks by role and a time horizon; unmet capacity and dependencies result in defer. Distinguish candidate from approved plan. |
| ROS-010 | Presentation and export | Cards, summaries, executive view and CSV consume same ledger; no unsupported ROI, EBITDA, total or FTE; export includes validation and units. Missing data not presented as zero opportunity. |
| ROS-011 | Test and release | Unit/model, integration/browser (all layers, input edits, edge cases, strategy, exports), accessibility/mobile, source/assumption review, staging owner acceptance, rollback recorded. CI must pass; owner approves promotion; verify Pages after deploy. |
| ROS-012 | Evidence/provenance | Catalog sources as user input, synthetic, practitioner assumption, public source or actual measured outcome. Verify benchmark date, region, definition, licensing and citations independently before presenting as current. |

## R0.1 design decision (owner review)
Contain rather than assert a new aggregate. Portfolio candidates are not yet approved, so the financial ledger returns no reportable total. The decision engine ranks relevance/effort without ranking mixed raw dollars. Payment method gaps are not sized absent market-specific evidence. The billthrough gross collections bridge is an illustrative, deterministic first-attempt scenario; its fee, net, and margin model still requires separate validation. Cost volume and VAMP initialize from the profile exactly. Existing module-level estimates remain diagnostic only; capacity and dollar-based ROI/payback are withheld in the candidate view. This temporarily replaces the prior detailed capital allocation UI and speculative executive totals; restore only after validation.

## Definition of done
Each requirement: implementation + reviewed assumptions + fixtures with independent expected values + automated result + browser/manual evidence + product-owner acceptance. A green unit test alone is not business-model approval. See BACKLOG.md and RELEASE_STATUS.md. Never promote to main merely because code compiles.

## R0.1-rc.2 UAT remediation
See UAT_R0.1-rc.1.md for owner acceptance and open blockers. All metric definition changes are proposed pending owner approval. Explicitly separate initial bills (not subscribers), after-retry successful collections, reported payment volume, recognized revenue, net passive churn and finite cohort horizon. Use exact ATV and non-interchangeable reference types. Candidate count and values must restore after input roundtrip for the same set of explicitly evaluated modules. Board/operations/engineering/PSP exports are disabled; only clearly labeled UAT candidate CSV may be exported. Withhold financial aggregation, net fee/EBITDA and unsupported LTV lift. 

## R0.1-rc.3 requirements
See UAT_R0.1-rc.2.md. Require documented payment population, recognition and fees before financial sizing. Retention card/table/chart use end-of-month survival; gross billing at start-month. Profile lifetime is a separate assumption reflected consistently across modules. Cost reference gaps remain bps comparisons only and all Layer4 interventions unsized. Explicit shared intervention families group source diagnostics, carry provenance, count once and cannot aggregate independently. Business exports disabled; UAT CSV staging only. Owner acceptance and other economic overlap validation remain required.

## RC4 synthetic scope and cash bridge
- Default canonical scenario: one fixed-price bill per event; successful volume = initial bills × ticket × [initial collection rate + residual failure rate × retry recovery] × 12. Baseline 1.2M monthly bills, $14, 88% first attempt, 35% recovery. $185.8752M synthetic annual collections. No merchant accounting claim; recognized revenue optional, separate and blank by default. Reported mode retains $180M / $50M / 15 months with disclosed unreconciled gap; net cash not sized.
- Retry attempts averaged across all initial failed bills including zero; recovered bills are unique, at most one successful collection per bill. Success fee = rate × ticket + fixed; failed fee = success fee × explicit multiplier. Projected minus baseline fees (negative allowed). Cash change = incremental gross minus incremental payment fees; illustrative contribution = cash change minus incremental other variable cost. Not recognized revenue/EBITDA; no annual/lifetime addition. No candidate sizes approved.
- Churn uses mutually exclusive voluntary and net passive loss; canonical expected lifetime = reciprocal total monthly churn (unbounded if zero). Finite gross cohort billings separate. Detailed CoP fee stack is a distinct illustrative fee scenario; not combined with canonical bridge. Independent reported-data and cohort reconciliation gates remain open.
- Fixture: 1,000 bills × $10, 80%→90%, 50% recovery, two retries per initial failure, 2% + $0.30, half-rate failure fees, $3 other variable cost: $500 gross delta, −$37.50 fee delta, $537.50 after fees, $387.50 illustrative contribution. Default 88%→92%: $436,800 gross, $22,027.20 fee delta, $414,772.80 after fees, $283,732.80 contribution per month. Annualization assumes constant monthly model, not forecast.
