# External processing reference implementation

Independent synthetic example; no live AI, original enterprise skills or client data. Read `operational-design-spec.md` and `design-config.json` first. `skill-contracts.md` describes the illustrative automation boundaries.

Run from this folder:

```sh
python -m unittest -v
python run_pipeline.py
```

The tests use temporary directories. The pipeline replays the three supplied full snapshots, writes immutable dated outputs and replaces the external reporting JSON only after successful processing. A failed third run leaves the second accepted result current; inspect the run checks and escalation owner. Dated outputs must be identical on replay; changes require a new approved snapshot. The browser reads the external JSON when hosted; the embedded snapshot is an offline copy of this release and is not regenerated automatically by the Python script. No scheduler, connectors, concurrent writers, live notifications or production permission system are implemented. Dates are illustrative. `test-results.txt` records the local test run.
