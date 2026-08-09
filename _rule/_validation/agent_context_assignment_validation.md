# Conformance check — rule agent_context_assignment (stage-4 validation)

verdict: PASS

## Per-obligation walk (re-readable evidence body)

standard: the stage-2 contract at `_rule/_contract/agent_context_assignment_contract.md` — its `## Binding` section, 9 obligations
subject: the LANDED artifact at `_rule/_artifact/agent_context_assignment_artifact.md`
evidence basis: the run-grounded byte-diff outcome record produced for rule agent_context_assignment by this authoring run's stage-4 contracted machine run, read only from the run's artifacts against its ten-item contract (exit status 0 = diff computed over all six points and account written in full); the check never re-ran or re-derived the diff. That account landed under the run's environmentally bound runRoot outside the vault and is deliberately NOT cited by path or linked -- this self-contained vault carries no live filesystem dependency on it; its six-point results stand transcribed in full in the block-form section below, which is this verdict's re-readable evidence.

- obligation 1 — `MUST default to agent-per-step - each step carried by a FRESH agent context of its own, never an agent reused from any other step, the next step a new agent reading from disk - choosing it only where every dependent step can continue from finalized artifacts alone - required state completely externalized and verified.`: conforms — carried in the landed block as binding-position line 1, byte-equal to the contract line (account: "binding line 1: byte-equal"), immediately followed by its frozen why-line whose payload byte-matches the stage-1 applies payload (account points (ii)/(iii): MATCH, 9/9).
- obligation 2 — `MUST NOT choose agent-per-run except where essential accumulated state cannot be completely externalized and is genuinely required - never a speed or convenience choice.`: conforms — carried as binding-position line 2, byte-equal (account: "binding line 2: byte-equal"), why-line attached in the frozen rendering, payload byte-match.
- obligation 3 — `MUST NOT equate the context assignment with the execution flow or with a step's execution way - the three axes stay distinct judgments.`: conforms — carried as binding-position line 3, byte-equal (account: "binding line 3: byte-equal"), why-line attached in the frozen rendering, payload byte-match.
- obligation 4 — `MUST inform the assignment judgment with dependency structure and state-transfer requirements - independent work may fan out, and a serial data-dependency stays within one context unless every crossed edge carries a complete pre-fixed payload contract and an enforced finalize-read-admit sync handoff guarantee with the required accumulated state completely externalized and verified; where that completeness cannot be shown, the chain is not split.`: conforms — carried as binding-position line 4, byte-equal (account: "binding line 4: byte-equal"), why-line attached in the frozen rendering, payload byte-match.
- obligation 5 — `MUST express a run whose parts genuinely need different assignments as nested sub-executions, each nested scope declaring exactly one of the two assignments for its own extent - never a third assignment mode.`: conforms — carried as binding-position line 5, byte-equal (account: "binding line 5: byte-equal"), why-line attached in the frozen rendering, payload byte-match.
- obligation 6 — `MUST settle each step's owning context before execution and write the declared policy and each step's planned owner - directly, or by derivation from a declared run-level assignment - into the run's declared plan before the first step runs.`: conforms — carried as binding-position line 6, byte-equal (account: "binding line 6: byte-equal"), why-line attached in the frozen rendering, payload byte-match.
- obligation 7 — `MUST NOT present the declared policy or a planned owner as evidence of actual execution - who executed is observed at the run record's observed seat.`: conforms — carried as binding-position line 7, byte-equal (account: "binding line 7: byte-equal"), why-line attached in the frozen rendering, payload byte-match.
- obligation 8 — `MUST treat a run carried whole in one single owning context as a complete context assignment - the declared single context IS the assignment for every member, each step's planned owner DERIVING from that run-level declaration with no separate per-member authoring owed.`: conforms — carried as binding-position line 8, byte-equal (account: "binding line 8: byte-equal"), why-line attached in the frozen rendering, payload byte-match.
- obligation 9 — `STOP when neither assignment can be justified before execution - the execution design is incomplete.`: conforms — carried as binding-position line 9, byte-equal (account: "binding line 9: byte-equal"), why-line attached in the frozen rendering, payload byte-match.

## Block-form results (six-point scope, carried in the evidence basis)

- point (i) binding lines byte-match the contract's binding lines, in original order, each exactly once: MATCH (sequence equality True, 9 of 9 byte-equal, no duplicate binding line)
- point (ii) each binding line immediately followed by its why-line in the frozen rendering (two spaces + `why -> ` + payload, nothing else): MATCH (9/9, alternation intact)
- point (iii) each why-payload byte-matches the stage-1 `applies -> ` payload: MATCH (9/9)
- point (iv) `## Binding` heading exactly once with its one blank line: MATCH (count 1 at index 0, line 2 blank)
- point (v) final line is the exact plain-text string `contract: agent_context_assignment_contract`: MATCH (byte-equal)
- point (vi) whole-block totality — the landed file is exactly the heading + blank line, the binding/why-line pairs, and the closing citation: MATCH (21 lines expected, 21 found, byte-equal as a whole)

All 9 contract obligations are met and all 6 block-form results are MATCH; no non-conformance found, nothing excused, nothing rounded to good-enough.
