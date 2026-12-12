# Operational Design Specification

**Version 1.0 · Independent reference implementation · Fictional equipment renewal program**

## 1. Purpose and boundaries

A program owner needs one consistent view of deployment progress, file processing, exceptions and outputs. Automated skills run outside the reporting interface. Source files and approved external records are authoritative; the HTML is a read-only projection. This specification supplies operating context to humans and automation. The professional implementation uses Claude skills; this example uses deterministic Python, without a live scheduler, connectors, enterprise authentication or original client materials.

## 2. Business context and success measures

Track equipment renewal batches across four fictional regions. Regional leads submit full snapshots; the program owner uses accepted progress and exceptions to prioritize delivery. Success means every expected file is accounted for, one current record per batch, published outputs reconcile, failures leave the last accepted result available, and every unresolved discrepancy has an owner. Completion = sum of completed units / sum of planned units, not the average of site percentages. Operational savings and stakeholder product quality should be tracked separately; demo results are not measured enterprise benefits.

## 3. Source and file inventory

| Artifact | Location (relative to workflow-example) | Authority / owner |
|---|---|---|
| Regional full snapshots | inputs/YYYY-MM-DD/{region}-results.csv | Regional delivery leads / data owner |
| Machine-readable design configuration | design-config.json | Program owner approves; automation owner maintains |
| Compiled register | published/YYYY-MM-DD/compiled-register.csv | Derived record; data owner validates |
| Exception register | published/YYYY-MM-DD/exception-register.csv | Derived record; regional leads act |
| Reporting snapshot and run history | published/reporting-snapshot.json | Derived publication; automation owner |
| Reporting interface | ../control-center-demo.html | Read-only presentation |

Expected source files: east-results.csv, north-results.csv, south-results.csv, west-results.csv. All dates and names are synthetic. A run date identifies a full snapshot; it does not imply a real schedule. Missing or unexpected CSVs fail intake. A dated output is immutable; exact reruns may be accepted. Corrections require an approved new snapshot date in this example. No actual file paths, credentials, employee identities or client naming conventions are supplied.

## 4. Data model and business rules

| Field | Definition / validation |
|---|---|
| work_id | Required stable batch identifier; deduplication key |
| site, region, owner | Required facility label, region matching source filename, fictional accountable role |
| due_date | Required ISO calendar date |
| planned, completed | Integers; planned > 0; 0 ≤ completed ≤ planned |
| blocker | Text; blank means no reported blocker |
| updated_date | ISO revision date, not later than the snapshot date |
| status, overdue | Derived by processing; never written back to source files |

Latest revision date wins. Exact duplicate rows are excluded; conflicting same-date revisions are rejected even if a later revision exists. Complete takes precedence when completed equals planned; otherwise a blocker means Blocked, positive completed means In progress, and zero completed without a blocker means Not started. Overdue means not Complete and due date earlier than the snapshot date. Exceptions are blocked or overdue batches (one row per batch). Inputs represent full snapshots, not incremental deltas.

## 5. Automation strategy and skill dependencies

| Stage | Input → output | Gate |
|---|---|---|
| Intake | Four expected files → validated rows | R-01, R-02 |
| Compilation | Validated rows → canonical ledger + excluded rows | R-03 |
| Status and exceptions | Ledger → classified batches and exception subset | R-04 |
| Reconciliation | Candidate files → independent readback and controls | R-05, R-06 |
| Publication | Validated candidate → immutable dated files and reporting snapshot | R-07 |
| Reporting | External JSON → HTML view | R-08 |

Production design would use an approved scheduler or authorized manual trigger, shared storage and access-controlled skills. Each skill reads the same approved specification and configuration; do not infer missing rules. A failed gate stops dependent stages. Candidate files are written outside the final output directory and checked before publication. Publication must not modify upstream records. The example regenerates the report from the supplied three fixture folders; the complete historical input set is required. Single-writer operation is assumed; concurrent runs are not supported.

## 6. Reconciliation and automated test requirements

| Requirement | Acceptance criterion |
|---|---|
| R-01 | Expected regional file set matches exactly |
| R-02 | Required columns, rows, regions, dates and quantities validate |
| R-03 | One latest record per ID; any conflicting same-date revision stops the run |
| R-04 | Status and overdue rules determine exception subset |
| R-05 | Input count = retained + actual excluded rows; input planned/completed totals minus excluded totals = retained totals |
| R-06 | Read saved ledger and exception files back; every field matches expected records with zero tolerance |
| R-07 | Publish only after validation; identical replay is safe; differing same-date outputs rejected |
| R-08 | Last accepted report remains available when a later run fails; HTML never writes source files |

Regression fixtures in test_pipeline.py cover baseline, missing/wrong-region input, invalid units, future dates, conflicting revisions, status, readback corruption, replay, same-date protection, latest failure and absence of accepted runs. Run `python -m unittest -v` before approving a change. The machine-readable reporting snapshot includes gate IDs, results, output hashes and escalation ownership. The test log documents a local reference-implementation run, not enterprise test evidence.

## 7. Team, ownership and decision rights

| Issue / decision | Accountable role | Required response |
|---|---|---|
| Missing files, invalid fields, schema changes | Data owner | Confirm source; obtain corrected file |
| Same-date conflict | Data owner with regional delivery lead | Confirm authoritative record; no AI tie-break |
| Reconciliation discrepancy | Data owner and program owner | Investigate variance; approve correction before publication |
| Blocked or overdue batch | Regional delivery lead | Own action and communicate resolution |
| Rule, threshold or scope change | Program owner | Approve updated specification, configuration and tests |
| Technical failure | Automation owner | Diagnose, restore and rerun approved inputs |
| Backup and continuity | Program owner designates backup automation owner | Validate recovery and handoff |

AI may surface and explain discrepancies; it does not invent business rules or authorize exceptions. The demonstration shows escalation roles but does not send notifications or enforce enterprise permissions.

## 8. Operational readiness and change control

Version the specification, configuration, scripts and regression fixtures together. Record the reason, owner, approval, and test evidence for every change. Before release, confirm source access and ownership, reconcile sample outputs, exercise failure and recovery, review data handling, confirm backup owner and operating costs, and verify reporting on the hosted environment. Preserve inputs, generated outputs and run evidence; restore by replaying approved full snapshots. Protect human decisions in an external decision log in a production implementation; the demo does not implement that log. No automatic retries or overrides. On failure, investigate, correct inputs under owner approval, rerun and verify before treating results as current.

## 9. Automation economics and limits

Record recurring manual time, run frequency, AI and compute consumption, maintenance and rework. Compare net time/cost saved and output quality to the baseline; assess whether additional automation is justified. Actual professional outcome (reported): approximately 40 hours of recurring manual work removed weekly, equivalent to one FTE, alongside improved client deliverables. The fictional sample does not prove those savings. Production permissions, scheduling, credential handling, source connectors, monitoring, concurrent processing and independent owner signoff remain outside this demonstration.
