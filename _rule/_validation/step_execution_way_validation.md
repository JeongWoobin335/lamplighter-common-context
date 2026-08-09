# Conformance check — rule step_execution_way (stage-4 validation)

verdict: PASS

## Per-obligation walk (re-readable evidence body)

standard: the stage-2 contract at `_rule/_contract/step_execution_way_contract.md` — its `## Binding` section, 8 obligations
subject: the LANDED artifact at `_rule/_artifact/step_execution_way_artifact.md`
evidence basis: the run-grounded byte-diff outcome record produced for rule step_execution_way by this authoring run's stage-4 contracted machine run, read only from the run's artifacts against its ten-item contract (exit status 0 = diff computed over all six points and account written in full); the check never re-ran or re-derived the diff. That account landed under the run's environmentally bound runRoot outside the vault and is deliberately NOT cited by path or linked -- this self-contained vault carries no live filesystem dependency on it; its six-point results stand transcribed in full in the block-form section below, which is this verdict's re-readable evidence.

- obligation 1 — `MUST declare into the script way every step whose correct output is fully fixed by its declared inputs - no judgment of meaning anywhere inside - AND whose value depends on byte-level exactness; both halves required, and this two-halved test is the sole way-membership criterion.`: conforms — carried in the landed block as binding-position line 1, byte-equal to the contract line (account: "binding line 1: byte-equal"), immediately followed by its frozen why-line whose payload byte-matches the stage-1 applies payload (account points (ii)/(iii): MATCH, 8/8).
- obligation 2 — `MUST declare into the reasoning way every step failing either half - meaning judgment, design, and concept evaluation stay agent reasoning; scripting such a step is a category error no rerun could check.`: conforms — carried as binding-position line 2, byte-equal (account: "binding line 2: byte-equal"), why-line attached in the frozen rendering, payload byte-match.
- obligation 3 — `MUST settle each step's way-eligibility at the eligibility gate, before the step is bound, and never revisit it afterward.`: conforms — carried as binding-position line 3, byte-equal (account: "binding line 3: byte-equal"), why-line attached in the frozen rendering, payload byte-match.
- obligation 4 — `MUST treat the persisted unit as minted at discharge, at the contract's declared path - persistence is never a membership condition; a step is script-way by the two-halved test alone.`: conforms — carried as binding-position line 4, byte-equal (account: "binding line 4: byte-equal"), why-line attached in the frozen rendering, payload byte-match.
- obligation 5 — `MUST NOT present judgment-carried work as deterministic or machine-run - a machine-run claim must be grounded in a contracted machine run's own artifacts, never asserted.`: conforms — carried as binding-position line 5, byte-equal (account: "binding line 5: byte-equal"), why-line attached in the frozen rendering, payload byte-match.
- obligation 6 — `MUST NOT admit a script-declared step's completion through agent-carried execution - a script-declared step is discharged only through a contracted machine run.`: conforms — carried as binding-position line 6, byte-equal (account: "binding line 6: byte-equal"), why-line attached in the frozen rendering, payload byte-match.
- obligation 7 — `STOP while any step of the procedure has no execution way declared - never defaulting an unsettled step to either way.`: conforms — carried as binding-position line 7, byte-equal (account: "binding line 7: byte-equal"), why-line attached in the frozen rendering, payload byte-match.
- obligation 8 — `STOP when any reached step is carried by a way other than its declared execution way - a script-declared step carried by agent reasoning, or a reasoning-declared step carried by machine execution.`: conforms — carried as binding-position line 8, byte-equal (account: "binding line 8: byte-equal"), why-line attached in the frozen rendering, payload byte-match.

## Block-form results (six-point scope, carried in the evidence basis)

- point (i) binding lines byte-match the contract's binding lines, in original order, each exactly once: MATCH (sequence equality True, 8 of 8 byte-equal, each-exactly-once True)
- point (ii) each binding line immediately followed by its why-line in the frozen rendering (two spaces + `why -> ` + payload, nothing else): MATCH
- point (iii) each why-payload byte-matches the stage-1 `applies -> ` payload: MATCH (8/8)
- point (iv) `## Binding` heading exactly once with its one blank line: MATCH (count 1 at index 0, line 2 blank)
- point (v) final line is the exact plain-text string `contract: step_execution_way_contract`: MATCH (byte-equal)
- point (vi) whole-block totality — the landed file is exactly the heading + blank line, the binding/why-line pairs, and the closing citation: MATCH (19 lines expected, 19 found, byte-equal as a whole)

All 8 contract obligations are met and all 6 block-form results are MATCH; no non-conformance found, nothing excused, nothing rounded to good-enough.
