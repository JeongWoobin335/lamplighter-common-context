# Conformance check — rule invocation_read_write_scope_binding (stage-4 validation)

verdict: PASS

## Per-obligation walk (re-readable evidence body)

standard: the stage-2 contract at `_rule/_contract/invocation_read_write_scope_binding_contract.md` — its `## Binding` section, 6 obligations
subject: the LANDED artifact at `_rule/_artifact/invocation_read_write_scope_binding_artifact.md`
evidence basis: the run-grounded byte-diff outcome record produced for rule invocation_read_write_scope_binding by this authoring run's stage-4 contracted machine run, read only from the run's artifacts against its ten-item contract (exit status 0 = diff computed over all six points and account written in full); the check never re-ran or re-derived the diff. That account landed under the run's environmentally bound runRoot outside the vault and is deliberately NOT cited by path or linked -- this self-contained vault carries no live filesystem dependency on it; its six-point results stand transcribed in full in the block-form section below, which is this verdict's re-readable evidence.

- obligation 1 — `MUST declare, before launch, the invocation's consumed read set, its write scope, and its landing surfaces.`: conforms — carried in the landed block as binding-position line 1, byte-equal to the contract line (account: "binding line 1: byte-equal"), immediately followed by its frozen why-line whose payload byte-matches the stage-1 applies payload (account points (ii)/(iii): MATCH, 6/6).
- obligation 2 — `MUST NOT read outside the declared read set or write outside the declared write scope.`: conforms — carried as binding-position line 2, byte-equal (account: "binding line 2: byte-equal"), why-line attached in the frozen rendering, payload byte-match.
- obligation 3 — `MUST NOT land a result outside the declared landing surfaces - an in-scope write at an undeclared landing path is still a violation.`: conforms — carried as binding-position line 3, byte-equal (account: "binding line 3: byte-equal"), why-line attached in the frozen rendering, payload byte-match.
- obligation 4 — `STOP before launch when the read set, write scope, or landing surfaces are undeclared - undeclared is a STOP, never a launch.`: conforms — carried as binding-position line 4, byte-equal (account: "binding line 4: byte-equal"), why-line attached in the frozen rendering, payload byte-match.
- obligation 5 — `STOP when any observed read or write lands outside the declared scope - the result is not admitted.`: conforms — carried as binding-position line 5, byte-equal (account: "binding line 5: byte-equal"), why-line attached in the frozen rendering, payload byte-match.
- obligation 6 — `STOP when any observed landing is at an undeclared surface or any required declared landing is absent - the result is not admitted.`: conforms — carried as binding-position line 6, byte-equal (account: "binding line 6: byte-equal"), why-line attached in the frozen rendering, payload byte-match.

## Block-form results (six-point scope, carried in the evidence basis)

- point (i) binding lines byte-match the contract's binding lines, in original order, each exactly once: MATCH (sequence equality True, 6 of 6 byte-equal)
- point (ii) each binding line immediately followed by its why-line in the frozen rendering (two spaces + `why -> ` + payload, nothing else): MATCH
- point (iii) each why-payload byte-matches the stage-1 `applies -> ` payload: MATCH (6/6)
- point (iv) `## Binding` heading exactly once with its one blank line: MATCH (count 1 at index 0, line 2 blank)
- point (v) final line is the exact plain-text string `contract: invocation_read_write_scope_binding_contract`: MATCH (byte-equal)
- point (vi) whole-block totality — the landed file is exactly the heading + blank line, the binding/why-line pairs, and the closing citation: MATCH (15 lines expected, 15 found, byte-equal as a whole)

All 6 contract obligations are met and all 6 block-form results are MATCH; no non-conformance found, nothing excused, nothing rounded to good-enough.
