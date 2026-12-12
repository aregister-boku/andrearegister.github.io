# Example skill contracts · independent reference design

These are illustrative contracts for the synthetic workflow, not original enterprise skills or executable Claude integrations. Attach the approved Operational Design Specification and design-config.json to every skill. A skill may only use the inputs and outputs it is authorized to access. Never invent missing rules, rewrite source records, or bypass failed gates. Report the run date, specification version, input paths, output paths, row counts, checks, exceptions and decision owner.

| Skill | Inputs | Output and gate | Failure handling |
|---|---|---|---|
| Intake | Expected dated regional CSVs and schema | Validated rows; R-01/R-02 | Stop; notify designated data owner in production |
| Compile | Validated rows | Latest record per ID and exclusions; R-03 | Stop on conflicting revision; route to data owner and lead |
| Status | Compiled ledger and rules | Status, overdue flags, exception subset; R-04 | Stop on invalid rule; request program-owner decision |
| Reconcile | Input/exclusion/ledger counts and totals, saved candidate outputs | R-05/R-06 readback results | Stop; route discrepancy to data and program owners |
| Publish | Passed gates and candidate artifacts | Immutable dated CSVs and external reporting JSON; R-07 | Preserve last accepted result; route technical issue |

The chain orchestrator should require a recorded pass from each dependency before invoking the next. An authorized manual run must use the same chain and rules as a scheduled run. The runnable example models this sequencing in Python; configuring a live Claude environment is a separate deployment task.
