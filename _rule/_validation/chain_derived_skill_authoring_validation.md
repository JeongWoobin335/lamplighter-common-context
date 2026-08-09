# Conformance check — rule chain_derived_skill_authoring (stage-4 validation)

verdict: PASS

## Per-obligation walk (re-readable evidence body)

standard: the stage-2 contract at `_rule/_contract/chain_derived_skill_authoring_contract.md` — its `## Binding` section, 3 obligations
subject: the LANDED artifact at `_rule/_artifact/chain_derived_skill_authoring_artifact.md`
evidence basis: the run-grounded byte-diff outcome record produced for rule chain_derived_skill_authoring by this authoring run's stage-4 contracted machine run, read only from the run's artifacts against its ten-item contract (exit status 0 = diff computed over all six points and account written in full); the check never re-ran or re-derived the diff. That account landed under the run's environmentally bound runRoot outside the vault and is deliberately NOT cited by path or linked -- this self-contained vault carries no live filesystem dependency on it; its six-point results stand transcribed in full in the block-form section below, which is this verdict's re-readable evidence.

- obligation 1 — `MUST derive every atomic skill as the terminus of its own derivation chain (identity -> goal -> task -> knowledge -> method -> skill)`: conforms — carried in the landed block as binding-position line 1, byte-equal to the contract line (account: "binding line 1: byte-equal"), immediately followed by its frozen why-line whose payload byte-matches the stage-1 applies payload (account points (ii)/(iii): MATCH, 3/3).
- obligation 2 — `MUST NOT create a skill file under _skill/ without its sanctioned grounding - the derivation chain for an atomic skill, the sealed workflow entity and composite record pair for a composite, the edge/mode/sync/invocation entity files for a generated edge invocation caller`: conforms — carried as binding-position line 2, byte-equal (account: "binding line 2: byte-equal"), why-line attached in the frozen rendering, payload byte-match.
- obligation 3 — `STOP when the sanctioned grounding does not exist - author the grounding first, then the skill`: conforms — carried as binding-position line 3, byte-equal (account: "binding line 3: byte-equal"), why-line attached in the frozen rendering, payload byte-match.

## Block-form results (six-point scope, carried in the evidence basis)

- point (i) binding lines byte-match the contract's binding lines, in original order, each exactly once: MATCH (sequence equality True, 3 of 3 byte-equal)
- point (ii) each binding line immediately followed by its why-line in the frozen rendering (two spaces + `why -> ` + payload, nothing else): MATCH
- point (iii) each why-payload byte-matches the stage-1 `applies -> ` payload: MATCH (3/3)
- point (iv) `## Binding` heading exactly once with its one blank line: MATCH (count 1 at index 0, line 2 blank)
- point (v) final line is the exact plain-text string `contract: chain_derived_skill_authoring_contract`: MATCH (byte-equal)
- point (vi) whole-block totality — the landed file is exactly the heading + blank line, the binding/why-line pairs, and the closing citation: MATCH (9 lines expected, 9 found, byte-equal as a whole)

All 3 contract obligations are met and all 6 block-form results are MATCH; no non-conformance found, nothing excused, nothing rounded to good-enough.
