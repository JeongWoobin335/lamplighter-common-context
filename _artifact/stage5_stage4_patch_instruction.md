# Stage5Stage4PatchInstruction

*One of the FOUR per-stage patch instruction files finalized by Stage 5 COMPOSITE 2
(`stage_5_feedback_patch_seed_finalization_skill`) at its ASSEMBLY SEAT (member 6, `file_finalization`),
as step 4 of that member's FIXED 4-step static unroll. Landed under runRoot by member 9
(`artifact_landing`) and read back.*

- **runRoot**: `C:\Users\jung\Desktop\demo_play_puzzle_battle_game`
- **target stage**: **Stage 4** — concept-to-skill closure (both halves: 4-DIAG diagnosis and 4-EXEC execution)
- **ApplicationOrder position**: **4 of 4** (Stage 1 -> 2 -> 3 -> 4)
- **source ledger**: [`stage5_feedback_ledger.md`](stage5_feedback_ledger.md) — consumed READ-ONLY
- **directive entries**: **2**

---

## Consolidated problems this file answers

Member 4 (`whole_system_audit`) swept the COMPLETE ledger — all 20 entries, not a sample — and rolled the
cross-candidate repeats up under `RepeatCriterion` BEFORE any directive was minted. Two of the three
formula problems route here.

- **FP-1** (from repeat group R1, the Stage-4 limb): 4-EXEC's element roster was bound to Stage 3's
  `## CandidateSetForStage4` rather than to 4-DIAG's `AdmittedAtomicSkillSet`, so the diagnostic exclusion
  had no gate. **9 raw repeats -> 1 directive** (`PI-S4-001`). The Stage-2 limb of the same group is
  `PI-S2-001` in [`stage5_stage2_patch_instruction.md`](stage5_stage2_patch_instruction.md).
- **FP-3** (from repeat group R2): 4-DIAG's `ExpectedClosureManifest` fixes a closure path form that
  4-EXEC does not produce. **8 raw repeats -> 1 directive** (`PI-S4-002`).

---

## Directive entry 1 of 2

### `PI-S4-001` — bind the execution roster to `AdmittedAtomicSkillSet`, so an exclusion has a gate

- **PatchInstructionID**: `PI-S4-001`
- **target stage**: Stage 4
- **consolidated problem**: FP-1
- **ledger entries consolidated** (9): [`stage5_feedback_ledger.md`](stage5_feedback_ledger.md)
  `## Entry 2 - playthrough`, `## Entry 3 - battle`, `## Entry 4 - turn`, `## Entry 5 - turn_boundary`,
  `## Entry 6 - resolution_order`, `## Entry 8 - harm`, `## Entry 12 - opponent_order`,
  `## Entry 13 - announcement`, `## Entry 16 - win_condition`

**What is wrong.** Stage 4 has two halves. 4-DIAG (`stage_4_skill_surface_diagnosis_skill`) swept all 190
pairs of U4, computed `AdmitAtomicSkill` across seven exclusion channels, and sealed
`AdmittedAtomicSkillSet` = **10** with the other ten excluded and each carrying a stated boundary
re-drawing. 4-EXEC (`stage_4_concept_to_skill_closure_skill`) was then driven over a roster of **20** —
the Stage-3 `## CandidateSetForStage4`, whose rows all read `ProceedToStage4: Yes` — and minted a full
six-file closure for every one of them, including all ten excluded candidates, sealing each PASS.

Nothing failed loudly. Each of the ten excluded candidates has a `## VerifiedRecord` reading PASS 12/12,
because 4-EXEC's twelve obligations ask whether the six files exist and whether the links resolve — and
they do. **No obligation anywhere asks whether the candidate was admitted.** The diagnostic outcome was
computed, sealed, carried in the handoff packet, and then had no effect on what was minted. That is
exactly the concept-thinning outcome 4-DIAG exists to prevent, arrived at through a gap in the wiring
rather than through a wrong judgement.

**What must change in the machinery, for the next run.**

1. Make `AdmittedAtomicSkillSet` — not Stage 3's `CandidateSetForStage4` — the roster the 4-EXEC pass is
   driven over. The order stays Stage 3's, restricted to the admitted set; 4-DIAG's `## InvocationOrder`
   already publishes exactly that restriction and already verifies it is a valid topological order.
2. Add an **admission obligation** to 4-EXEC's per-candidate PASS contract, so the gate is checkable and
   not merely conventional: *this candidate is a member of the sealed `AdmittedAtomicSkillSet`*. On a
   non-member, 4-EXEC must STOP with a failure record rather than mint.
3. State in the Stage-4 workflow spec that 4-DIAG's exclusion is **binding on** 4-EXEC, not advisory. The
   packet already carries `AdmittedAtomicSkillSet` as item 1 of exactly four; what is missing is the
   obligation that reads it.

**EvidenceLinks.**

- [`stage4_stage5_handoff_packet_artifact.md` -> `## AdmitAtomicSkill computation`](stage4_stage5_handoff_packet_artifact.md)
  — seven channels, union = 10 exclusions, `20 - 10 = 10 admitted`.
- [`stage4_stage5_handoff_packet_artifact.md` -> `### The 10 NOT admitted, and the exact reason`](stage4_stage5_handoff_packet_artifact.md)
  — the ten, each with its exclusion channels.
- [`stage4_concept_to_skill_closure_manifest.md`](stage4_concept_to_skill_closure_manifest.md) — 20 rows,
  every one PASS, including all ten excluded candidates; the manifest's own note records "the roster was
  walked front to back to its end".
- [`stage4_candidate_sweep_status_artifact.md`](stage4_candidate_sweep_status_artifact.md) — the pass's
  four GIVENs, showing the roster bound to the Stage-3 `## CandidateSetForStage4`, 20 elements, and the
  status table marking all 20 `minted-PASS`.
- [`stage4_concept_thinning_risk_artifact.md` -> `## BoundaryFeedbackSet`](stage4_concept_thinning_risk_artifact.md)
  — the ten stated re-drawings that the minting bypassed.

**Provenance trail.** ledger entries 2/3/4/5/6/8/12/13/16 -> repeat group R1 -> consolidated problem FP-1
-> `PI-S4-001` -> [`stage5_next_run_seed_packet.md` -> `## Corrections`](stage5_next_run_seed_packet.md).

---

## Directive entry 2 of 2

### `PI-S4-002` — reconcile `ExpectedClosureManifest`'s path form with the closure that is actually minted

- **PatchInstructionID**: `PI-S4-002`
- **target stage**: Stage 4
- **consolidated problem**: FP-3
- **ledger entries consolidated** (8): [`stage5_feedback_ledger.md`](stage5_feedback_ledger.md)
  `## Entry 1 - no_drawing_point`, `## Entry 7 - capacity`, `## Entry 9 - guard`, `## Entry 11 - life`,
  `## Entry 15 - cancellation`, `## Entry 17 - restart`, `## Entry 18 - origin_of_visual_material`,
  `## Entry 19 - usage_terms`

**What is wrong.** 4-DIAG's `ExpectedClosureManifest` lists, per admitted candidate, the six closure files
that *would* be produced, in the form:

```text
_identity/<normalized_name>_identity.md   _goal/<normalized_name>_goal.md
_task/<normalized_name>_task.md           _knowledge/<normalized_name>_knowledge.md
_method/<normalized_name>_method.md       _skill/<normalized_name>_skill.md
```

4-EXEC actually mints, per candidate, the form:

```text
_identity/<NAME>.md          _goal/<normalized_name>_goal.md
_task/<normalized_name>_task.md   _knowledge/<normalized_name>_knowledge.md
_method/<normalized_name>_method.md   _skill/<NAME>/SKILL.md
```

Four of the six agree. The identity file and the skill file do not: the manifest predicts
`_identity/capacity_identity.md` and `_skill/capacity_skill.md`; what exists is `_identity/CAPACITY.md`
and `_skill/CAPACITY/SKILL.md` — a directory-plus-`SKILL.md` for the terminal skill, not a flat file.
Across the ten admitted candidates that is **20 of the 60 listed paths that can never resolve**, by
construction rather than by accident.

Nothing caught it, and the reason is instructive: 4-DIAG's own creation check records "none of the 60
listed paths exists" as the *intended* post-diagnosis state, so the check that would have exposed the
mismatch is satisfied by the very emptiness the mismatch hides behind. 4-EXEC's contract states its six
existence obligations in its own form and never opens the packet, so neither half is ever held against the
other. The consequence is concrete: the packet's manifest cannot be used to verify what was minted, which
is the one job a manifest of expected outputs has.

**What must change in the machinery, for the next run.**

1. Fix ONE closure-path form as a shared Stage-4 constant, read by both halves. The form 4-EXEC mints is
   the one to keep: `_identity/<NAME>.md` and `_skill/<NAME>/SKILL.md` are what the sealed closures and
   all their resolving links actually use, and the terminal skill genuinely needs a directory.
2. Have 4-DIAG derive `ExpectedClosureManifest` from that shared constant rather than restating a form of
   its own.
3. Add a **manifest-reconciliation obligation** to the Stage-4 contract, checkable only after 4-EXEC has
   run: every path listed in `ExpectedClosureManifest` for an admitted candidate exists. Today no
   obligation compares the two halves' path forms at any point, so the check has nowhere to live — give it
   a seat.

**EvidenceLinks.**

- [`stage4_stage5_handoff_packet_artifact.md` -> `## ExpectedClosureManifest`](stage4_stage5_handoff_packet_artifact.md)
  — the 60 listed paths and the creation check that records none of them exists.
- [`stage4_1_no_drawing_point_concept_to_skill_closure_artifact.md` -> `## ConceptToSkillClosure`](stage4_1_no_drawing_point_concept_to_skill_closure_artifact.md)
  — the six-file table in the form actually minted; the same table stands in each of the other seven
  consolidated slices.
- [`stage4_concept_to_skill_closure_manifest.md`](stage4_concept_to_skill_closure_manifest.md) — every row's
  `closure files` column carries the minted form, `6/6`, with resolving links.

**Provenance trail.** ledger entries 1/7/9/11/15/17/18/19 -> repeat group R2 -> consolidated problem FP-3
-> `PI-S4-002` -> [`stage5_next_run_seed_packet.md` -> `## Corrections`](stage5_next_run_seed_packet.md).

---

## Ordering within this file

`PI-S4-001` before `PI-S4-002`. `PI-S4-001` decides **which** candidates are minted; `PI-S4-002` decides
**where** their files land and how that is verified. Reconciling the path form first would leave the
manifest reconciled against a roster the next correction changes.

## DoNotChange scope

- **Do NOT modify** any sealed Stage-4 artifact of THIS run: the six 4-DIAG artifacts, the 20 per-candidate
  closure slices `stage4_1_..._artifact.md` .. `stage4_20_..._artifact.md`, the accumulator
  [`stage4_concept_to_skill_closure_manifest.md`](stage4_concept_to_skill_closure_manifest.md), or
  [`stage4_candidate_sweep_status_artifact.md`](stage4_candidate_sweep_status_artifact.md); nor any sealed
  Stage-1/2/3 artifact; nor this run's ledger. This run's record is history; the corrections apply to the
  MACHINERY for the NEXT run.
- **Do NOT modify** [`stage4_stage5_handoff_packet_artifact.md`](stage4_stage5_handoff_packet_artifact.md)
  — it crosses Stage 5 unmutated, and `PI-S4-002` corrects how a FUTURE packet is derived, never this one.
- **Do NOT** delete, rename, retrofit or re-mint the 140 closure files already under runRoot
  (`_identity/`, `_goal/`, `_task/`, `_knowledge/`, `_method/`, `_skill/`). `PI-S4-002` fixes the
  *predicted* form to match the *minted* form, not the other way round.
- **Do NOT** re-run 4-DIAG or 4-EXEC to apply either directive, and do NOT re-run `concept_to_skill`.
- **Do NOT** mint, revive, drop or re-order identity candidates. `PI-S4-001` gates which admitted
  candidates are minted; it never revives an excluded one and never adds a new one.
- **Do NOT** merge the two halves of Stage 4. 4-DIAG stays diagnostic and mints no closure; 4-EXEC stays
  executive and re-adjudicates no exclusion. `PI-S4-001` adds a **gate** between them, not a fusion.
- **Do NOT** write anything into the clean machinery vault `C:\common_context` at run time.

## Application

**Not applied here.** Stage 5 writes instructions and applies nothing. Consuming this file and carrying out
`PI-S4-001` then `PI-S4-002` is the NEXT run's pre-step, external and downstream of this composite.
