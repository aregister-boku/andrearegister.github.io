# R0.1-rc.1 staging UAT — 2026-12-21
Source: product owner feedback in conversation; user-reported results, not independently retested here.
Decision: staging environment accepted for UAT; model NOT approved for production.

| Owner-reported check | Result |
|---|---|
| No summed $42.6M verdict; candidate count and not validated disclosure | Pass |
| Brazil + Germany: five unsized candidates across layers and engine; deselect clears | Pass |
| Hardcoded 2.9x ROI removed | Pass |
| $180M to $250M volume propagation; VAMP matches | Pass |
| Staging warning and storage isolation; test entry removed | Pass |
| $201.6M bill face value vs $180M volume and $50M revenue | Blocker ROS-002/006: initial bill, payment and recognition definitions |
| Cohort churn and horizon mismatch | Blocker ROS-002/008 |
| Exact ATV and fixed fee bps | Blocker ROS-007 |
| Three distinct CoP targets / references mislabeled | Blocker ROS-007/012 |
| Candidate count 15 → 16 → 16 on volume roundtrip | Blocker ROS-002/010 |
| Revenue-ranking/payback copy and business exports | Blocker ROS-009/010 |
| Missing staging return link | Usability ROS-011 |

## RC2 definition proposals (not owner approved)
- Monthly unique initial bills exclude retries; not subscriber count. Annual gross bill face amount = initial bills × monthly price × 12. Successful payment volume and recognized revenue are separate reported measures: no implied equality. Compare first-attempt and post-retry collections explicitly; no financial sizing until scope is reconciled.
- Treat profile passive churn as net monthly loss after recoveries (confirm with owner); use the same rate in cohort, avoid applying retries again. Voluntary and passive net churn are assumed disjoint. 24-month illustrative gross cohort value (not actual LTV) vs separate assumed profile lifetime; no payment-driven cohort gain until eligible failed renewal and recovery data exist.
- Exact profile ATV drives fee bps. Strategy target, business-volume reference, and PSP illustrative reference are distinct; provenance unverified. Reference gaps not savings.
- Explicit module activation, roundtrip test of complete candidate records; no production promotion.
- Business export disabled; explicitly labeled UAT candidate CSV only, unsized/unapproved, not a board brief.
- Gross billthrough remains synthetic; net, EBITDA, and churn value withheld. Other legacy estimates and complete overlap proof remain open.
