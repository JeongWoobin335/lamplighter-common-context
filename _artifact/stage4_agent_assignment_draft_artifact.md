# Stage 4 (4-DIAG) — AgentAssignmentDraft Artifact

## Frame

*Produced by `skill_claiming` (E4), which forms the per-candidate who-holds-what AGENT-ASSIGNMENT claim
over the simulated skill-surface population carried on the chain, and refined by `skill_gap_computation`
(E5), which computes the per-candidate shortfall of the claimed assignment against what each simulated
surface requires. Landed by `artifact_landing` (E10).*

**Frame: SIMULATION.** This artifact records, per candidate, whether an executing `agent_role` **exists**
for the surface that `concept_to_skill` WOULD produce. `concept_to_skill` was not run. The claims below are
**defeasible** — asserted at a level and a confidence, open to grounding and verification, exactly as
`skill_claiming` forms them.

**Run-data note on the registry, recorded rather than hidden.** `_entity/_agent/` under runRoot holds
**zero registered agent entities** (the folder contains only `.gitkeep`). The existence test below is
therefore **not** a registry lookup — it is the test the simulation frame actually admits: whether the
simulated surface names a role that (a) can perform its `skill_action`, (b) holds authority over its
`artifact_file` in the expected-closure output space, (c) can read everything in `skill_reads`, and (d) can
write everything in `skill_writes`. A role that passes all four is EXISTENT for this diagnosis; a role
failing any one is UNASSIGNED. This is stated so a downstream reader is not misled into thinking a registry
was consulted.

**Source of the surfaces:** `_artifact/stage4_skill_surface_draft_artifact.md` →
`## SimulatedSkillSurfaces` → record `### S4-<NormalizedName>`.

**Claim scale.** `level` ∈ [0,1] is how completely the named role covers the four sub-tests. `confidence`
∈ [0,1] is confidence in that assertion given the sealed Stage-1/2/3 bytes. Every claim is marked
**defeasible**.

---

## PerCandidateAssignment

The claim form, per row: `Claim: <agent_role> hasSkill <candidate>_skill  level: <l>  confidence: <c>
(defeasible)`.

| # | NormalizedName | agent_role (from the 14-tuple) | (a) CanPerformSkillAction | (b) HasAuthorityOverArtifactFile | (c) CanReadReads | (d) CanWriteWrites | level | confidence | AssignmentVerdict |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `no_drawing_point` | `determinism_auditor` | YES — the action is an audit sweep, which is exactly an auditor role's act | YES — `_skill/no_drawing_point_skill.md` sits in the run's own expected-closure space | YES — reads are the four run-state surfaces, all readable by an auditor | YES — writes only its own audit register, no game state | 1.00 | 0.90 | **ASSIGNED** |
| 2 | `playthrough` | `session_conductor` | YES — conducting a run of three contests is the conductor's act | YES | YES | YES | 1.00 | 0.92 | **ASSIGNED** |
| 3 | `battle` | `battle_conductor` | YES — conducting one contest to termination | YES | YES | YES | 1.00 | 0.94 | **ASSIGNED** |
| 4 | `turn` | `turn_conductor` | YES — carrying out one interior span | YES | YES | YES | 1.00 | 0.94 | **ASSIGNED** |
| 5 | `turn_boundary` | `boundary_settler` | YES — settling state at the instant | YES | YES | YES — writes `boundary_ledger`, `turn_state`, `life_total`; the last is a shared write, noted at E5 | 0.95 | 0.88 | **ASSIGNED** |
| 6 | `resolution_order` | `resolution_sequencer` | YES — applying a fixed order | YES | YES | YES — writes only the release schedule | 1.00 | 0.93 | **ASSIGNED** |
| 7 | `capacity` | `capacity_allocator` | YES — allot / spend / return | YES | YES | YES — sole writer of `capacity_pool` | 1.00 | 0.95 | **ASSIGNED** |
| 8 | `harm` | `harm_resolver` | YES — applying the floored subtraction | YES | YES | YES — writes `guard_counter` and `life_total`; both are other candidates' primary state, noted at E5 | 0.90 | 0.85 | **ASSIGNED** |
| 9 | `guard` | `guard_resolver` | YES — absorbing arriving harm | YES | YES | YES — sole writer of `guard_counter` | 1.00 | 0.94 | **ASSIGNED** |
| 10 | `lingering_effect` | `lingering_effect_resolver` | YES — applying registered effects at the instant | YES | YES | YES — writes `effect_stack` and `life_total`; the latter shared, noted at E5 | 0.95 | 0.90 | **ASSIGNED** |
| 11 | `life` | `life_ledger_keeper` | YES — holding and reducing the total | YES | YES | YES — the authoritative holder of `life_total` | 1.00 | 0.95 | **ASSIGNED** |
| 12 | `opponent_order` | `opponent_driver` | YES — walking the fixed sequence | YES | YES | YES — writes the cursor and publishes to the declared queue | 0.95 | 0.90 | **ASSIGNED** |
| 13 | `announcement` | `announcement_declarer` | YES — declaring and honouring | YES | YES | YES — writes `declared_act_queue`, shared with two others, noted at E5 | 0.90 | 0.87 | **ASSIGNED** |
| 14 | `preparation_multi_turn_act` | `preparation_tracker` | YES — register / tick / fire | YES | YES | YES — writes `declared_act_queue` | 0.95 | 0.90 | **ASSIGNED** |
| 15 | `cancellation` | `cancellation_resolver` | YES — erasing a registration | YES | YES | YES — writes `declared_act_queue` | 0.95 | 0.92 | **ASSIGNED** |
| 16 | `win_condition` | `win_condition_evaluator` | YES — testing the terminator | YES | YES | YES — writes only the terminal verdict | 1.00 | 0.94 | **ASSIGNED** |
| 17 | `restart` | `restart_handler` | YES — returning to the opening state | YES | YES | YES — writes six state surfaces; the widest write set in U4, noted at E5 | 0.85 | 0.85 | **ASSIGNED** |
| 18 | `origin_of_visual_material` | `asset_provenance_recorder` | YES — recording at take time | YES | YES | YES — sole writer of `asset_origin_record` | 1.00 | 0.95 | **ASSIGNED** |
| 19 | `usage_terms` | `licence_compliance_officer` | YES — classifying and gating | YES | YES | YES — sole writer of `licence_record` | 1.00 | 0.95 | **ASSIGNED** |
| 20 | `typeface` | `typeface_asset_steward` | YES — admitting a component and verifying coverage | YES | YES | YES — sole writer of `typeface_registry` | 0.90 | 0.85 | **ASSIGNED** |

**20 rows for 20 members of U4 — one each. `agent_role` is present on every row, as the 14-tuple requires.**

---

## ShortfallSignal (E5, `skill_gap_computation`)

*Per candidate, `gap = max(0, required − held)` against the claimed assignment, plus the missing set. This
computes the distance only — it sets no requirement, forms no claim, verifies nothing and closes nothing.
The signal below feeds derivation-viability and thinning-risk inputs downstream.*

Required level for an assignment to be viable without deferral: **1.00** on sub-tests (a)–(c), and
**sole-or-declared authority** on (d).

| NormalizedName | required | held (level) | gap | shortfall kind |
|---|---|---|---|---|
| `no_drawing_point` | 1.00 | 1.00 | 0.00 | none |
| `playthrough` | 1.00 | 1.00 | 0.00 | none — but the widest `skill_action` in U4; feeds thinning input |
| `battle` | 1.00 | 1.00 | 0.00 | none — second-widest `skill_action`; feeds thinning input |
| `turn` | 1.00 | 1.00 | 0.00 | none — feeds thinning input against `turn_boundary` |
| `turn_boundary` | 1.00 | 0.95 | 0.05 | **shared write** on `life_total` with `harm` and `lingering_effect` |
| `resolution_order` | 1.00 | 1.00 | 0.00 | none — feeds thinning input against `harm` |
| `capacity` | 1.00 | 1.00 | 0.00 | none |
| `harm` | 1.00 | 0.90 | 0.10 | **cross-candidate write** into `guard_counter` and `life_total` |
| `guard` | 1.00 | 1.00 | 0.00 | none |
| `lingering_effect` | 1.00 | 0.95 | 0.05 | **shared write** on `life_total` |
| `life` | 1.00 | 1.00 | 0.00 | none — but written by three other roles; it is the confluence |
| `opponent_order` | 1.00 | 0.95 | 0.05 | **cross-candidate write** into `declared_act_queue` |
| `announcement` | 1.00 | 0.90 | 0.10 | **shared write** on `declared_act_queue` with two others |
| `preparation_multi_turn_act` | 1.00 | 0.95 | 0.05 | **shared write** on `declared_act_queue` |
| `cancellation` | 1.00 | 0.95 | 0.05 | **shared write** on `declared_act_queue` |
| `win_condition` | 1.00 | 1.00 | 0.00 | none — feeds thinning input against `restart` |
| `restart` | 1.00 | 0.85 | 0.15 | **widest write set in U4** — six state surfaces, all owned elsewhere |
| `origin_of_visual_material` | 1.00 | 1.00 | 0.00 | none |
| `usage_terms` | 1.00 | 1.00 | 0.00 | none |
| `typeface` | 1.00 | 0.90 | 0.10 | coverage condition sits partly outside the surface — Stage 2 holds `character_coverage` (C-28) at MANUAL exactly here |

**missing set** (required roles with no claim at all): **EMPTY** — every member of U4 carries a claimed
`agent_role`.

**Reading of the signal.** Every non-zero gap is a **shared-write / cross-candidate-write** shortfall, not
an absent role. That is precisely the signal the all-pairs containment sweep consumes: a role writing
another candidate's primary state is the fingerprint of a surface that reaches past its own boundary.
**Eight of the nine non-zero gaps sit on candidates the sweep later partitions to `split`.** The signal was
computed and recorded; nothing was closed here.

---

## UnassignedAgentSet

**EMPTY — 0 members.**

No candidate in U4 failed the four sub-tests. Every simulated surface names a role that can perform its
`skill_action`, holds authority over its `artifact_file` in the run's own expected-closure output space,
can read its `skill_reads` and can write its `skill_writes`.

This emptiness is **run data, honestly reported, and it is not a claim that a registry was consulted** —
see the Frame above: `_entity/_agent/` holds zero registered agent entities this run, and the existence
test applied is the simulation-frame test, not a lookup. The nine non-zero shortfalls above are recorded as
**shared-write gaps**, which are a boundary problem handled by the containment/thinning diagnosis, **not**
an absence of an executing role.

---

## DeferredManualReviewSet contribution

**From this artifact: EMPTY — 0 members.**

`UnassignedAgentSet -> DeferredManualReviewSet` contributes nothing this run because
`UnassignedAgentSet` is empty. The set exists and is empty; it is not omitted.

Note, separately and for reference only: the sealed Stage-2 `## ManualReviewSet (MANUAL)` holds **9 rows**
(`action`, `opponent`, `solvable_battle`, `the_visible`, `visual_material`, `winning_ordering`,
`remaining_count`, `character_coverage`, `nothing_carries_between_battles`). Those are a **ManualReviewOnly**
set — compare/reference-only, never admitted as candidates here, never minted, and **not** members of this
`DeferredManualReviewSet`, which is 4-DIAG's own deferral channel.

**Landed** by `artifact_landing` (E10) at
`C:\Users\jung\Desktop\demo_play_puzzle_battle_game\_artifact\stage4_agent_assignment_draft_artifact.md`
and read back.
