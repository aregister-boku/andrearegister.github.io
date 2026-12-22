# R0.1-rc.5.1 manual UAT — product-owner-provided feedback
Date recorded: 2026-12-21. Hosted release R0.1-rc.5.1. This is reported UAT evidence, not independent financial approval.

## Passed per user-provided review
- Downloaded staging CSV: STAGING-payments-candidates-uat.csv; explicit UAT-only warning, all 21 rows unapproved/not sized, no dollar amounts.
- Acquisition independent synthetic funnel; stale lifetime and sizing removed; cascade does not alter independent inputs; arithmetic verified.
- Issuer and anomaly fixture labeling, filtered counts and header exposure gates.
- No summed verdict, distinct CoP benchmark categories, 527 bps CoP, 93.9% slider, credential-lifecycle deduplication, canonical/reported volume mode restoration and lifetime arithmetic.

## Promotion blockers
| Feedback | Requirement | RC6 acceptance |
|---|---|---|
| Same visible inputs yielded 0/10/16/21 candidates depending on navigation | ROS-002/003/009/010 | Candidate activation is an explicit visible input; no layer navigation activates review; identical complete scenario controls => identical candidate IDs/measure/amount/status regardless of order, fresh process or reset. Baseline to slider target and back restores candidate set. |
| Unknown current US stack treated as missing card methods | ROS-005 | Scope availability by market; prompt for complete inventory confirmation; unknown != absent; changing inventory invalidates confirmation and drops candidates. Explicit confirmed empty distinct from unconfirmed. |
| Add ACH and promote ACH simultaneously | ROS-003/005/007 | Promote US ACH only when confirmed present and US cost scenario eligible; add only when confirmed absent; no promotion for unconfirmed inventory or inconsistent geography. No sizing. |
| Anomaly Live label, item dollar exposure and assertive fictional claims | ROS-008/010 | Static fictional fixtures, no dollar exposure or actual named issuer attribution, triage hypotheses not instructions, no candidate leakage; detail panel consistent with filters. |
| Wells Fargo MoM inconsistent with last two trend points | ROS-008/010 | Last two values 85.1/85.1 => 0.0pp, first to last 87.2/85.1 => -2.1pp. Derive all supplied timeline MoM; withhold absent history. |
| Profile cascade claims all modules | ROS-002/010 | Explicit shared billing/cohort/CoP vs independent planner, acquisition, issuer/anomaly scopes. |

## Decision
Not promotable; complete rc6 testing, owner review. Candidate diagnostics must remain unsized until causal eligibility, cross-intervention overlap, margin and fee economics are independently validated.
