# Conformance check — rule durable_run_state_resumption (stage-4 validation)

verdict: PASS

## Per-obligation walk (re-readable evidence body)

standard: the stage-2 contract at `_rule/_contract/durable_run_state_resumption_contract.md` — its `## Binding` section, 5 obligations
subject: the LANDED artifact at `_rule/_artifact/durable_run_state_resumption_artifact.md`
evidence basis: the run-grounded byte-diff outcome record produced for rule durable_run_state_resumption by this authoring run's stage-4 contracted machine run, read only from the run's artifacts against its ten-item contract (exit status 0 = diff computed over all six points and account written in full); the check never re-ran or re-derived the diff. That account landed under the run's environmentally bound runRoot outside the vault and is deliberately NOT cited by path or linked -- this self-contained vault carries no live filesystem dependency on it; its six-point results stand transcribed in full in the block-form section below, which is this verdict's re-readable evidence.

- obligation 1 — `MUST resume by reading the run record, then, for EVERY pending step, every verified finalized file that step depends on - on a serial line the last verified finalized file, at a pending join the last verified finalized file of every feeding branch, across parallel branches each pending step's own feeding files - then each pending step's own inputs, and continue only if all required input links still exist.`: conforms — carried in the landed block as binding-position line 1, byte-equal to the contract line (account: "binding line 1: byte-equal"), immediately followed by its frozen why-line whose payload byte-matches the stage-1 applies payload (account points (ii)/(iii): MATCH, 5/5).
- obligation 2 — `MUST NOT restart from memory - the resume frontier is the applicable set of last verified finalized files for the pending step or steps, never remembered conversation state.`: conforms — carried as binding-position line 2, byte-equal (account: "binding line 2: byte-equal"), why-line attached in the frozen rendering, payload byte-match.
- obligation 3 — `STOP when a source entity this run consumed no longer matches the durable content reference this run recorded when consuming it - a recorded content hash or a byte-faithful snapshot, content compared against content - stop and ask whether to recompute from the earliest affected step or branch instead of resuming onto stale ground.`: conforms — carried as binding-position line 3, byte-equal (account: "binding line 3: byte-equal"), why-line attached in the frozen rendering, payload byte-match.
- obligation 4 — `STOP when no consumption-time durable content reference exists for a consumed source or the comparison cannot complete - a modification time or any other mutable metadata can signal that change may have occurred but can never establish unchanged, and absent content-bound evidence is never read as unchanged; stop and ask on the same terms as a shown change.`: conforms — carried as binding-position line 4, byte-equal (account: "binding line 4: byte-equal"), why-line attached in the frozen rendering, payload byte-match.
- obligation 5 — `MUST treat a run that cannot be resumed on these terms as ended - any further attempt is a NEW run with its own run identity and record, never a continuation of the stopped one.`: conforms — carried as binding-position line 5, byte-equal (account: "binding line 5: byte-equal"), why-line attached in the frozen rendering, payload byte-match.

## Block-form results (six-point scope, carried in the evidence basis)

- point (i) binding lines byte-match the contract's binding lines, in original order, each exactly once: MATCH (sequence equality True, 5 of 5 byte-equal)
- point (ii) each binding line immediately followed by its why-line in the frozen rendering (two spaces + `why -> ` + payload, nothing else): MATCH
- point (iii) each why-payload byte-matches the stage-1 `applies -> ` payload: MATCH (5/5)
- point (iv) `## Binding` heading exactly once with its one blank line: MATCH (count 1 at index 0, line 2 blank)
- point (v) final line is the exact plain-text string `contract: durable_run_state_resumption_contract`: MATCH (byte-equal)
- point (vi) whole-block totality — the landed file is exactly the heading + blank line, the binding/why-line pairs, and the closing citation: MATCH (13 lines expected, 13 found, byte-equal as a whole)

All 5 contract obligations are met and all 6 block-form results are MATCH; no non-conformance found, nothing excused, nothing rounded to good-enough.
