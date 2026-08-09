# Stage5NextRunSeedPacket

*Authored by Stage 5 COMPOSITE 2 (`stage_5_feedback_patch_seed_finalization_skill`) at member 8
(`seed_packet_authoring`), behind the E7 presence gate, and landed under runRoot by member 9
(`artifact_landing`). **Corrections-only.** Every correction is carried as a REFERENCE — file plus
`PatchInstructionID` — never as a forked copy of the directive text. Human-review items are separated
out and are NOT corrections. This packet carries NO candidate roster: Stage 5 never manipulates the
candidate population, and the candidate channel is the separate Stage-4
[`stage4_stage5_handoff_packet_artifact.md`](stage4_stage5_handoff_packet_artifact.md), which crosses
Stage 5 unmutated and is neither merged into this packet nor modified by it.*

- **runRoot**: `C:\Users\jung\Desktop\demo_play_puzzle_battle_game`
- **source ledger** (consumed READ-ONLY, byte-for-byte unchanged): [`stage5_feedback_ledger.md`](stage5_feedback_ledger.md)
- **presence gate (E7)**: satisfied — the completed ledger and ALL FOUR finalized per-stage patch
  instruction files were read before this content was authored; nothing was guessed.
- **this is a CORRECTIONS seed, not a no-change seed**: 3 directives stand across 2 of the 4 stages.

---

## ApplicationOrder

Corrections are applied **Stage 1 -> Stage 2 -> Stage 3 -> Stage 4**, and within a stage in the order the
stage's own file states.

| position | stage | file | directives | `PatchInstructionID`s in file order |
|---|---|---|---|---|
| 1 | Stage 1 | [`stage5_stage1_patch_instruction.md`](stage5_stage1_patch_instruction.md) | 0 | *(explicitly empty, evidence-backed)* |
| 2 | Stage 2 | [`stage5_stage2_patch_instruction.md`](stage5_stage2_patch_instruction.md) | 1 | `PI-S2-001` |
| 3 | Stage 3 | [`stage5_stage3_patch_instruction.md`](stage5_stage3_patch_instruction.md) | 0 | *(explicitly empty, evidence-backed)* |
| 4 | Stage 4 | [`stage5_stage4_patch_instruction.md`](stage5_stage4_patch_instruction.md) | 2 | `PI-S4-001`, then `PI-S4-002` |

An empty position is still walked, and its file still read: the emptiness is a recorded, evidence-backed
result, not an omission.

---

## Corrections

Three corrections, each a reference into its stage's file. **The directive text is NOT copied here** — the
file plus its `PatchInstructionID` is the whole reference, so there is exactly one authoritative statement
of each correction.

### 1. `PI-S2-001` — Stage 2

- **reference**: [`stage5_stage2_patch_instruction.md`](stage5_stage2_patch_instruction.md) -> `PI-S2-001`
- **one line**: the `FragmentationNeed` gate must not return a bare `KEEP` for a surface that reaches past
  its own boundary — it must narrow, and carry the narrowing forward as a stated obligation.
- **consolidated from**: repeat group R1 (9 ledger entries), Stage-2 limb.
- **applies to**: the Stage-2 machinery for the NEXT run. Not to this run's sealed artifacts.

### 2. `PI-S4-001` — Stage 4

- **reference**: [`stage5_stage4_patch_instruction.md`](stage5_stage4_patch_instruction.md) -> `PI-S4-001`
- **one line**: drive the 4-EXEC pass over 4-DIAG's `AdmittedAtomicSkillSet`, not over Stage 3's full
  roster, and make membership a checkable obligation of 4-EXEC's PASS contract — so a diagnostic exclusion
  has a gate.
- **consolidated from**: repeat group R1 (the same 9 ledger entries), Stage-4 limb.
- **applies to**: the Stage-4 machinery for the NEXT run. Not to this run's sealed artifacts.

### 3. `PI-S4-002` — Stage 4

- **reference**: [`stage5_stage4_patch_instruction.md`](stage5_stage4_patch_instruction.md) -> `PI-S4-002`
- **one line**: fix ONE closure-path form as a shared Stage-4 constant, derive `ExpectedClosureManifest`
  from it, and add an obligation that reconciles the listed paths against what was actually minted.
- **consolidated from**: repeat group R2 (8 ledger entries).
- **applies to**: the Stage-4 machinery for the NEXT run. Not to this run's sealed artifacts.

### Duplicates collapsed by reference

Seventeen of the twenty ledger entries render a corrective decision, and they collapse to **three**
directives — nine into the two limbs of one problem, eight into one more. No correction is stated twice
and no directive was minted per raw duplicate. The consolidation ran over the COMPLETE ledger and was
finalized BEFORE any directive was minted.

---

## HumanReviewBlockers

**These are NOT corrections and NOT application targets.** No directive is minted for a
`HUMAN_REVIEW_REQUIRED` item; none of the following may be converted into an executable seed. They are
**prerequisites**: a person must settle them, and until then the corrections above are what the next run
carries out, unchanged.

Three ledger entries render `HUMAN_REVIEW_REQUIRED`. They resolve to **two** distinct open questions, both
held in the sealed Stage-2
[`## ManualReviewSet (MANUAL)`](stage2_identity_fragmentation_artifact.md), and to one shared machinery
observation.

### Blocker 1 — `S2-remaining_count` (`C-27`)

- **the question, as Stage 2 states it**: whether `remaining_count` is its own identity or a shared field
  of `C-09` and `C-14`.
- **why it blocks**: both of those are elements this run minted, and the answer changes their own field
  sets. A boundary narrowing cannot be soundly authored for either while it is unsettled whether the count
  they carry is a separate identity.
- **ledger entries**: [`stage5_feedback_ledger.md`](stage5_feedback_ledger.md) `## Entry 10 -
  lingering_effect`, `## Entry 14 - preparation_multi_turn_act`.
- **who must settle it**: a human. It is a decision about the candidate population, which Stage 5 never
  makes.

### Blocker 2 — `S2-character_coverage` (`C-28`)

- **the question, as Stage 2 states it**: whether `character_coverage` is its own identity or a property of
  `C-25 Typeface`.
- **why it blocks**: `C-25` is an element this run minted and admitted, and the answer changes its field
  set. 4-DIAG's own admission note places "a coverage condition" outside the terms surface without saying
  whether it is inside or outside this element.
- **ledger entry**: [`stage5_feedback_ledger.md`](stage5_feedback_ledger.md) `## Entry 20 - typeface`.
- **who must settle it**: a human, for the same reason.

### Shared observation, recorded and deliberately NOT minted as a directive

All three entries diagnose the same machinery gap: the Stage-2 `## ManualReviewSet` is a **held set with no
owning router**. Stage 2 records that "none was routed to a human here — routing is downstream of Stage 2";
Stage 3 and both halves of Stage 4 then treat the set as compare/reference-only and STOP. So the nine held
rows reached the end of Stage 4 unrouted, and two of them bear on elements that were minted anyway.

This is recorded here as context for the human decision, **not** as a correction: it arrives through
`HUMAN_REVIEW_REQUIRED` entries, and minting a directive from a blocker is exactly what this stage must not
do. If a person judges that the routing gap should be closed in the machinery, that is their call to make
and it belongs to a run that starts after they have made it.

### The other seven held rows

The remaining `## ManualReviewSet` rows — `S2-action`, `S2-opponent`, `S2-solvable_battle`,
`S2-the_visible`, `S2-visual_material`, `S2-winning_ordering`, `S2-nothing_carries_between_battles` — are
equally unrouted, but no ledger entry surfaced them: none names an element of this run's minted set as the
subject whose own boundary is in question. They are noted so the reader knows the set was walked in full,
and they carry no `PatchInstructionID`.

---

## What this packet does NOT carry

| deliberately absent | why |
|---|---|
| any candidate roster, admitted set, or excluded set | Stage 5 never manipulates the candidate population; that channel is the Stage-4 handoff packet, never merged here and never mutated |
| forked copies of directive text | references are file + `PatchInstructionID`; one authoritative statement per correction |
| any directive derived from a `HUMAN_REVIEW_REQUIRED` entry | blockers are not corrections |
| any applied change | Stage 5 writes instructions and applies nothing |
| any per-candidate verdict or re-decision | those are C1's sealed ledger rows, read-only throughout |

---

## Consumption

**This packet is NOT consumed by this run.** The composite ends at this packet and the verified RUN record
beside it. Reading this seed and carrying out `PI-S2-001`, `PI-S4-001` and `PI-S4-002` in the stated
ApplicationOrder is the **NEXT run's pre-step**, owned by the pipeline workflow spec and external to this
composite. Nothing here has been applied to any skill, rule, document or artifact.
