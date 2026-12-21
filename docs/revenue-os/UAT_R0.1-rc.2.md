# R0.1-rc.2 UAT — 2026-12-21
Evidence source: product-owner UAT feedback in conversation, not independently reproduced in this record.
Decision: do not promote production. Keep staging-only UAT CSV.

| Owner-reported check | Result |
|---|---|
| Exact $14 ATV: 504 bps Stripe, 527 bps CoP; $20: 440/463 bps | PASS |
| 215 business/volume reference vs 200 strategy target vs 320 illustrative PSP reference | PASS (provenance still unverified) |
| Candidate repeated sequence and strategy roundtrip identical | PASS |
| Strategic relevance copy; no payback; return to production | PASS |
| Prior rc1 containment and cascade | PASS |
| Annual $185.8752M after-retry modeled collections vs $180M successful volume; $50M recognized revenue unexplained | OPEN ROS-002/006 |
| Profile net passive churn 6.5%; cohort modeled ~8.7 billable months vs profile 15; Layer2 lifetime 8 | OPEN ROS-002/008 |
| UAT candidate CSV retained, not business export | ACCEPTED for UAT only |
| Layer2 target displays 82% while output clamps to 88% | DEFECT ROS-006/010 |
| CoP reference gap pictured as annual overpayment; standalone dollars | DEFECT ROS-007/010 |
| Tokenization variants overlap | DEFECT ROS-003/007/010 |
| Cohort table 29% vs end-month retention 25.7% | DEFECT ROS-008/010 |

## R0.1-rc.3 design decisions (proposed for owner acceptance)
- Require financial population/recognition/fee reconciliation, not labeling alone, before promoting a financially sized model. Do not overwrite synthetic profile defaults to manufacture equality.
- Monthly initial bills are unique billing events (not people or retries). With 1.2M bills, $14, 88% initial rate and 35% residual recovery, annual face value $201.6M, first collected $177.408M, recovered $8.4672M, uncollected $15.7248M, final $185.8752M. Difference from reported $180M is +$5.8752M. Recognized revenue $50M is a separate accounting input; no implicit conversion, take rate, or assumed revenue recognition. Equal values would not prove population equivalence.
- Profile subscriber lifetime remains an independent, unverified assumption (15 months), propagated into Layer2 read-only. Under disjoint net passive (6.5%) and voluntary (4.2%) losses, 10.7% monthly total churn implies 9.3458 months uncapped expected lifetime; 24-month billable-month sum 8.7277, $122.19 undiscounted gross face value per acquired subscriber; not actual LTV/margin. Month 12 end retention 25.7168%; start-of-month billings use 28.7982% survival. Cohort table/card/chart use end-month retention; no recovery valuation until matched cohort data are available.
- Layer2 target default follows current rate; user may set a higher target; displayed slider and calculation use the same constrained effective target, with requested target retained when baseline temporarily exceeds it.
- CoP bps gap is a diagnostic only; no annual overpayment, standalone saving, ROI ranking or estimated dollar impact for its unvalidated candidates. All locally triggered interventions use a stable review list, not top five dollar-ranked rows.
- Network tokenization/account updater/COF fee exposure are one unsized credential-lifecycle candidate family across layers, source diagnostic IDs retained. Alternative or bundled effects are not summed; approved duplicate family in same scenario/horizon fails closed. Other overlap families and residual allocation still need proof.
- UAT CSV is only available on staging (or source file for automated tests); no board/business exports. CSV includes grouped IDs and provenance, not unapproved financial amounts. Production root unchanged.
