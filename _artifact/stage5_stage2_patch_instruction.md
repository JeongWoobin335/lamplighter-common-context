# Stage5Stage2PatchInstruction

*One of the FOUR per-stage patch instruction files finalized by Stage 5 COMPOSITE 2
(`stage_5_feedback_patch_seed_finalization_skill`) at its ASSEMBLY SEAT (member 6, `file_finalization`),
as step 2 of that member's FIXED 4-step static unroll. Landed under runRoot by member 9
(`artifact_landing`) and read back.*

- **runRoot**: `C:\Users\jung\Desktop\demo_play_puzzle_battle_game`
- **target stage**: **Stage 2** — identity fragmentation
- **ApplicationOrder position**: **2 of 4** (Stage 1 -> 2 -> 3 -> 4)
- **source ledger**: [`stage5_feedback_ledger.md`](stage5_feedback_ledger.md) — consumed READ-ONLY
- **directive entries**: **1**

---

## Consolidated problem this file answers

Member 4 (`whole_system_audit`) swept the COMPLETE ledger — all 20 entries, not a sample — and rolled
the cross-candidate repeats up under `RepeatCriterion` BEFORE any directive was minted.

**Repeat group R1** — nine entries (2 `playthrough`, 3 `battle`, 4 `turn`, 5 `turn_boundary`,
6 `resolution_order`, 8 `harm`, 12 `opponent_order`, 13 `announcement`, 16 `win_condition`) each render
`FEEDBACK_TO_MULTIPLE_STAGES` over the same two-limbed cause. The group consolidates into **two** formula
problems, one per routed stage, because a directive entry is recorded INTO the routed stage's file:

- **FP-2 (this file, Stage 2)** — Stage 2's `FragmentationNeed` gate returned a bare `KEEP` for surfaces
  that reach past their own boundary, so ten over-broad parents left Stage 2 un-narrowed and arrived at
  Stage 4 intact.
- **FP-1 (Stage 4)** — see [`stage5_stage4_patch_instruction.md`](stage5_stage4_patch_instruction.md),
  `PI-S4-001`.

Nine raw repeats, **one** directive here — never one per raw duplicate.

---

## Directive entry

### `PI-S2-001` — the fragmentation gate must narrow an over-broad surface, not merely keep it

- **PatchInstructionID**: `PI-S2-001`
- **target stage**: Stage 2
- **consolidated problem**: FP-2
- **ledger entries consolidated** (9): [`stage5_feedback_ledger.md`](stage5_feedback_ledger.md)
  `## Entry 2 - playthrough`, `## Entry 3 - battle`, `## Entry 4 - turn`, `## Entry 5 - turn_boundary`,
  `## Entry 6 - resolution_order`, `## Entry 8 - harm`, `## Entry 12 - opponent_order`,
  `## Entry 13 - announcement`, `## Entry 16 - win_condition`

**What is wrong.** Stage 2's fragmentation verdict has three outcomes — `KEEP`, `SPLIT`, `MERGE` — and a
surface that *reaches past its own boundary but is not a duplicate and has no clean split point* falls
through to `KEEP` with no obligation attached. Ten candidates left Stage 2 that way. Stage 4's diagnostic
half then had to catch every one of them as `OverBroad` / `ConceptThinningRisk` and write ten separate
re-drawings, and by the time it did so the candidates were already on the Stage-3 roster with
`ProceedToStage4: Yes`. The narrowing was available at Stage 2 and was not applied there.

The sharpest instance is `turn`: the sealed Stage-2 verdict for `S2-turn` already states the span is
"explicitly distinct from the boundary" — Stage 2 had drawn the distinction in prose and still emitted a
bare `KEEP`, so nothing carried the distinction forward as an obligation.

**What must change in the machinery, for the next run.**

1. Add a **boundary-reach test** to the `FragmentationNeed` gate, evaluated on every `KEEP` candidate:
   does this candidate's stated surface reach a sibling candidate's stated surface (contains it, or is
   over-broad against it)? The test already exists downstream as Stage 4's `SkillContains` /
   `OverBroadParent` relation — the correction is to run it at Stage 2, where the fragmentation verdict
   is owned, and not only at Stage 4, where minting is about to happen.
2. When the test holds, the verdict may **not** be a bare `KEEP`. Require one of: a `SPLIT`, or a
   `KEEP`-with-narrowing that records the narrowed surface as a stated obligation carried on the row.
3. Carry that narrowing forward as a field on the Stage-2 row, so Stage 3's roster and Stage 4's
   admission both read the narrowed surface rather than re-deriving it.

**EvidenceLinks.**

- [`stage4_concept_thinning_risk_artifact.md` -> `## BoundaryFeedbackSet`](stage4_concept_thinning_risk_artifact.md)
  — the ten parents and, for each, the exact re-drawing owed. These ten stated narrowings are the content
  a Stage-2-side narrowing would have produced.
- [`stage4_concept_thinning_risk_artifact.md` -> `## ThinningRiskRule` and `## RiskPairs`](stage4_concept_thinning_risk_artifact.md)
  — 37 risk pairs, and condition (2) holding on every one of them because the `absorb` partition is empty:
  every child passed Stage 2's own `FragmentationNeed` gate with a stated role of its own.
- [`stage4_concept_thinning_risk_artifact.md` -> `## CollisionResolution`](stage4_concept_thinning_risk_artifact.md)
  — nine of the ten are *also* preserved children, and the parent role wins precisely because their own
  boundary is unsettled. That is the fingerprint of a gate that kept without narrowing.
- [`stage2_identity_fragmentation_artifact.md` -> `## C1 Output Set`](stage2_identity_fragmentation_artifact.md)
  — the 20 surviving rows, including all ten over-broad parents.
- [`stage4_stage5_handoff_packet_artifact.md` -> `## AdmitAtomicSkill computation`, channels 3 and 6](stage4_stage5_handoff_packet_artifact.md)
  — `OverBroad` and `ConceptThinningRisk` coincide exactly this run at ten members.

**Provenance trail.** ledger entries 2/3/4/5/6/8/12/13/16 -> repeat group R1 -> consolidated problem FP-2
-> `PI-S2-001` -> [`stage5_next_run_seed_packet.md` -> `## Corrections`](stage5_next_run_seed_packet.md).

---

## DoNotChange scope

- **Do NOT modify** the sealed Stage-2 artifact of THIS run,
  [`stage2_identity_fragmentation_artifact.md`](stage2_identity_fragmentation_artifact.md), or any other
  sealed Stage-1/2/3/4 artifact, the six 4-DIAG artifacts, the 20 Stage-4 closure slices, the Stage-4
  manifest, the Stage-4 sweep status table, or this run's ledger. This run's record is history; the
  correction applies to the MACHINERY for the NEXT run.
- **Do NOT modify** [`stage4_stage5_handoff_packet_artifact.md`](stage4_stage5_handoff_packet_artifact.md)
  — it crosses Stage 5 unmutated.
- **Do NOT** re-run Stage 1-4 or `concept_to_skill` to apply this; do NOT retrofit the 20 closures already
  minted under runRoot, and do NOT delete or rewrite them.
- **Do NOT** touch the nine `## ManualReviewSet` rows or the `## ExistingIdentityReferenceSet` /
  `RegistryCollapse` channels under this directive — those are held items and human-review blockers, out
  of this directive's scope.
- **Do NOT** mint, revive, drop or re-order identity candidates. `PI-S2-001` changes how a verdict is
  *qualified*, never which candidates exist.
- **Do NOT** write anything into the clean machinery vault `C:\common_context` at run time.

## Application

**Not applied here.** Stage 5 writes instructions and applies nothing. Consuming this file and carrying
out `PI-S2-001` is the NEXT run's pre-step, external and downstream of this composite.
