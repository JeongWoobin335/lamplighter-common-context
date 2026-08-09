# Conformance check — rule context_boundary_handoff_payload (stage-4 validation)

verdict: PASS

## Per-obligation walk (re-readable evidence body)

standard: the stage-2 contract at `_rule/_contract/context_boundary_handoff_payload_contract.md` — its `## Binding` section, 9 obligations
subject: the LANDED artifact at `_rule/_artifact/context_boundary_handoff_payload_artifact.md`
evidence basis: the run-grounded byte-diff outcome record produced for rule context_boundary_handoff_payload by this authoring run's stage-4 contracted machine run, read only from the run's artifacts against its ten-item contract (exit status 0 = diff computed over all six points and account written in full); the check never re-ran or re-derived the diff. That account landed under the run's environmentally bound runRoot outside the vault and is deliberately NOT cited by path or linked -- this self-contained vault carries no live filesystem dependency on it; its six-point results stand transcribed in full in the block-form section below, which is this verdict's re-readable evidence.

- obligation 1 — `MUST fix the payload contract - the required fields and the format - for each dependency edge BEFORE the producer writes; a form derived after the write can only be derived FROM the write and certifies whatever the producer happened to emit.`: conforms — carried in the landed block as binding-position line 1, byte-equal to the contract line (account: "binding line 1: byte-equal"), immediately followed by its frozen why-line whose payload byte-matches the stage-1 applies payload (account points (ii)/(iii): MATCH, 9/9).
- obligation 2 — `MUST name the payload, the producer, the consumer, and the edge for every dependency crossing.`: conforms — carried as binding-position line 2, byte-equal (account: "binding line 2: byte-equal"), why-line attached in the frozen rendering, payload byte-match.
- obligation 3 — `MUST finalize the payload - write, read back, verify complete - before the boundary is crossed.`: conforms — carried as binding-position line 3, byte-equal (account: "binding line 3: byte-equal"), why-line attached in the frozen rendering, payload byte-match.
- obligation 4 — `MUST have the consumer read the finalized payload from disk and admit it against the pre-fixed fields and format before proceeding.`: conforms — carried as binding-position line 4, byte-equal (account: "binding line 4: byte-equal"), why-line attached in the frozen rendering, payload byte-match.
- obligation 5 — `MUST NOT carry dependent state across a context boundary in agent memory; the finalized payload is the only carrier.`: conforms — carried as binding-position line 5, byte-equal (account: "binding line 5: byte-equal"), why-line attached in the frozen rendering, payload byte-match.
- obligation 6 — `STOP when the payload, producer, consumer, or edge is undetermined.`: conforms — carried as binding-position line 6, byte-equal (account: "binding line 6: byte-equal"), why-line attached in the frozen rendering, payload byte-match.
- obligation 7 — `STOP when the payload is missing, partial, or unfinalized.`: conforms — carried as binding-position line 7, byte-equal (account: "binding line 7: byte-equal"), why-line attached in the frozen rendering, payload byte-match.
- obligation 8 — `STOP when the payload violates the pre-fixed fields or format - a malformed payload never passes admission, however complete it looks.`: conforms — carried as binding-position line 8, byte-equal (account: "binding line 8: byte-equal"), why-line attached in the frozen rendering, payload byte-match.
- obligation 9 — `STOP when the payload is not THIS run's artifact - a stale or prior-run file never satisfies the gate.`: conforms — carried as binding-position line 9, byte-equal (account: "binding line 9: byte-equal"), why-line attached in the frozen rendering, payload byte-match.

## Block-form results (six-point scope, carried in the evidence basis)

- point (i) binding lines byte-match the contract's binding lines, in original order, each exactly once: MATCH (sequence equality True, 9 of 9 byte-equal, zero out-of-position occurrences)
- point (ii) each binding line immediately followed by its why-line in the frozen rendering (two spaces + `why -> ` + payload, nothing else): MATCH (9/9 OK)
- point (iii) each why-payload byte-matches the stage-1 `applies -> ` payload: MATCH (9/9)
- point (iv) `## Binding` heading exactly once with its one blank line: MATCH (count 1 at index 0, line 2 blank)
- point (v) final line is the exact plain-text string `contract: context_boundary_handoff_payload_contract`: MATCH (byte-equal, not a resolvable link)
- point (vi) whole-block totality — the landed file is exactly the heading + blank line, the binding/why-line pairs, and the closing citation: MATCH (21 lines expected, 21 found, zero lines outside the schema positions)

All 9 contract obligations are met and all 6 block-form results are MATCH; no non-conformance found, nothing excused, nothing rounded to good-enough.
