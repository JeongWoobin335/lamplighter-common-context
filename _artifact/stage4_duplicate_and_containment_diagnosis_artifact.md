# Stage 4 (4-DIAG) — DuplicateAndContainmentDiagnosis Artifact

## Frame

*Produced by `whole_system_audit` (E9), the **SET-LEVEL ORCHESTRATOR**, composing `constraint_checking`
(E7, the per-pair rule) and `interlock_check` (E8, the cross-piece relational check) **over ALL PAIRS of
U4** and rolling the results up into duplicate / containment SET PARTITIONS as ONE status. That all-pairs
sweep is member 9's INTERNAL orchestration of its composed primitives, run inside this one owning context —
**not a fan-out, not a join, and not a per-candidate loop.***

**Moment and scope fixed** (as `whole_system_audit` requires): the whole audited is the candidate SET
**U4 = C1 ∪ ProvisionalNodeSet = 20 candidates**, as of the finalized `## InputAdmission` of
`stage4_skill_surface_draft_artifact.md`. The dimensions swept are the four per-pair conditions below,
applied to **every** unordered pair — not a sample.

**Frame: SIMULATION.** The pair verdicts are computed over the SIMULATED skill surfaces that
`concept_to_skill` WOULD produce. `concept_to_skill` was not run and no closure was created.

**Compare-only sets, bound and used as comparison, never admitted:** `ExistingIdentityReferenceSet`
(0 rows this run), `RegistryCollapse` (empty this run), and the sealed Stage-2 `## ManualReviewSet` (9 rows,
ManualReviewOnly). None of them is a member of U4, none receives a pair verdict as a candidate, and none is
minted. They were consulted for cross-candidate comparison only — notably, the nine ManualReviewSet held
questions (`remaining_count` between `lingering_effect` and `preparation_multi_turn_act`;
`character_coverage` under `typeface`; `winning_ordering` under `solvable_battle`) confirm where the
sealed upstream bytes already refuse to settle a boundary, and the sweep respects those refusals rather
than settling them itself.

---

## PairRuleEngine

*`constraint_checking` (E7) states each rule as a definite condition that can come out true or false, and
reads its status off the workspace — the finalized 14-tuples in
`stage4_skill_surface_draft_artifact.md` and the sealed Stage-1/2/3 bytes. The same conditions against the
same workspace yield the same verdicts for anyone who runs them.*

Let `u`, `v` be two distinct members of U4 with simulated surfaces `S(u)`, `S(v)`.

**R1 — DuplicateSkill(u, v)** holds iff `S(u).skill_action` and `S(v).skill_action` are the same act on the
same subject **and** `S(u).skill_writes` = `S(v).skill_writes` **and** neither is distinguished by a
sealed Stage-2 `FragmentationVerdicts` reason. Verdict is symmetric.

**R2 — SkillContains(u, v)** holds iff performing `S(u).skill_action` **in full necessarily performs**
`S(v).skill_action`, **and** `S(u).skill_writes` ⊇ `S(v).skill_writes`. Directed. Transitive: the
condition is closed under composition, so the sweep applies it to the transitive closure, not only to
adjacent pairs.

**R3 — OverBroadParent(u, v)** holds iff **NOT** SkillContains(u, v), **and** a promoted Stage-3 relation
edge or a sealed Stage-2 reason places `v` **directly** under `u`'s stated scope, **and** authoring `u` at
its **stated breadth** would make `S(v).skill_action` a sub-step of `S(u).skill_action`. Directed.
Restricted to a **direct** structural neighbour so the condition stays checkable and cannot be inflated by
transitivity.

**R4 — IndependentSkillSurface(u, v)** holds iff none of R1, R2, R3 holds in either direction. This is the
residual, so every pair receives exactly one verdict and none is left unclassified.

**Violation reporting.** A pair on which R1 or R2 holds is a **registered containment/duplication
violation** against atomic-skill admission — a detected failure, not a soft deviation. R3 is registered as
a **boundary violation risk** and is carried into the ConceptThinningRisk diagnosis.

### Cross-piece check performed first (`interlock_check`, E8)

Before aggregation, the diagnostic pieces were walked against **each other**, over the whole connected set:

- **Every output consumed.** The 20 simulated surfaces (artifact 1) are consumed by the assignment claims
  (artifact 2, 20 rows) and by the artifact-file grounding (artifact 3, 20 rows) — no orphan output.
- **Every input sourced.** Every row of artifacts 2 and 3 sources a real `### S4-` record in artifact 1;
  every `### S4-` record sources a real row of the sealed Stage-2 `## C1 Output Set` — no orphan input.
- **Both ends agree.** Each `NormalizedName` used in artifacts 1, 2 and 3 is byte-identical to the sealed
  Stage-2 `NormalizedName` and to the Stage-3 `StableKeys` descriptor — no direction or form mismatch.
- **Every reference resolves.** All 20 artifact-file justification pointers and all Stage-2/Stage-3 section
  references were followed and land on real, existing targets — **no DANGLING, no PHANTOM** reference.
- **Whole set, not a sample.** All pieces and all connections walked.

**Cross-piece verdict: the diagnostic pieces INTERLOCK CLEANLY. No break of any kind.**

---

## AllPairsSweep

**|U4| = 20. Unordered pairs = C(20,2) = 20 × 19 / 2 = 190. The sweep below is over ALL 190 pairs.**
This is a SET-LEVEL sweep, not a per-candidate one: the unit of judgement is the pair, and the output is a
partition of the set.

Index (Stage-3 `SequenceOrder`, used as the matrix axis):

| i | candidate | | i | candidate |
|---|---|---|---|---|
| 1 | `no_drawing_point` | | 11 | `life` |
| 2 | `playthrough` | | 12 | `opponent_order` |
| 3 | `battle` | | 13 | `announcement` |
| 4 | `turn` | | 14 | `preparation_multi_turn_act` |
| 5 | `turn_boundary` | | 15 | `cancellation` |
| 6 | `resolution_order` | | 16 | `win_condition` |
| 7 | `capacity` | | 17 | `restart` |
| 8 | `harm` | | 18 | `origin_of_visual_material` |
| 9 | `guard` | | 19 | `usage_terms` |
| 10 | `lingering_effect` | | 20 | `typeface` |

Verdict codes: **`I`** = IndependentSkillSurface · **`C→`** = SkillContains (row contains column) ·
**`O→`** = OverBroadParent (row over-broad with respect to column) · **`D`** = DuplicateSkill ·
**`·`** = not a pair (lower triangle, i ≥ j).

### The complete 190-cell upper-triangular verdict matrix

| i \ j | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **1** | I | I | I | I | I | I | I | I | I | I | I | I | I | I | I | I | I | I | I |
| **2** | · | C→ | C→ | C→ | C→ | C→ | C→ | C→ | C→ | C→ | C→ | C→ | I | I | C→ | I | I | I | I |
| **3** | · | · | C→ | C→ | C→ | C→ | C→ | C→ | C→ | C→ | C→ | C→ | I | I | C→ | I | I | I | I |
| **4** | · | · | · | O→ | I | C→ | I | I | I | I | I | I | I | I | I | I | I | I | I |
| **5** | · | · | · | · | C→ | I | I | I | C→ | C→ | I | C→ | I | I | I | I | I | I | I |
| **6** | · | · | · | · | · | I | O→ | I | I | I | I | I | I | I | I | I | I | I | I |
| **7** | · | · | · | · | · | · | I | I | I | I | I | I | I | I | I | I | I | I | I |
| **8** | · | · | · | · | · | · | · | C→ | I | C→ | I | I | I | I | I | I | I | I | I |
| **9** | · | · | · | · | · | · | · | · | I | I | I | I | I | I | I | I | I | I | I |
| **10** | · | · | · | · | · | · | · | · | · | C→ | I | I | I | I | I | I | I | I | I |
| **11** | · | · | · | · | · | · | · | · | · | · | I | I | I | I | I | I | I | I | I |
| **12** | · | · | · | · | · | · | · | · | · | · | · | C→ | I | I | I | I | I | I | I |
| **13** | · | · | · | · | · | · | · | · | · | · | · | · | O→ | O→ | I | I | I | I | I |
| **14** | · | · | · | · | · | · | · | · | · | · | · | · | · | I | I | I | I | I | I |
| **15** | · | · | · | · | · | · | · | · | · | · | · | · | · | · | I | I | I | I | I |
| **16** | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | O→ | I | I | I |
| **17** | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | I | I | I |
| **18** | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | I | I |
| **19** | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | · | I |

**Cell census, reconciled to the pair count.** Row widths 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7,
6, 5, 4, 3, 2, 1 sum to **190** — every unordered pair of U4 has exactly one cell and exactly one verdict.

| verdict | count |
|---|---|
| `D` DuplicateSkill | **0** |
| `C→` SkillContains | **32** |
| `O→` OverBroadParent | **5** |
| `I` IndependentSkillSurface | **153** |
| **total** | **190** ✓ |

Per-row `C→` tallies: row 2 → 12, row 3 → 11, row 4 → 1, row 5 → 4, row 8 → 2, row 10 → 1, row 12 → 1;
sum **32**. Per-row `O→` tallies: row 4 → 1, row 6 → 1, row 13 → 2, row 16 → 1; sum **5**.
190 − 32 − 5 − 0 = **153** independent. **Nothing was dropped, rounded or averaged away.**

### The 32 `C→` SkillContains pairs, itemized with grounding

| # | pair | grounding (R2: performing the parent's action in full necessarily performs the child's; writes ⊇) |
|---|---|---|
| 1 | 2 ⊃ 3 `playthrough` ⊃ `battle` | Stage-3 P-03 *structures*; C1 row 16 "Three contests in sequence" — running the run necessarily conducts the contests |
| 2–12 | 2 ⊃ 4,5,6,7,8,9,10,11,12,13,16 | transitive closure of R2 through `battle`: `turn`, `turn_boundary`, `resolution_order`, `capacity`, `harm`, `guard`, `lingering_effect`, `life`, `opponent_order`, `announcement`, `win_condition` |
| 13 | 3 ⊃ 4 `battle` ⊃ `turn` | Stage-3 P-04 *structures*; C1 row 1 "everything else is scoped to" |
| 14 | 3 ⊃ 5 `battle` ⊃ `turn_boundary` | conducting a contest to termination necessarily reaches the settling instants between its spans (C1 row 3 "the only place state is settled") |
| 15 | 3 ⊃ 8 `battle` ⊃ `harm` | a contest reaches its terminator only through the floored subtraction (C1 row 6, C1 row 14 "no other way") |
| 16 | 3 ⊃ 12 `battle` ⊃ `opponent_order` | Stage-3 P-05 *scopes* |
| 17 | 3 ⊃ 16 `battle` ⊃ `win_condition` | Stage-3 P-06 *defines* — the terminator is tested inside the contest |
| 18–23 | 3 ⊃ 6,7,9,10,11,13 | transitive closure through `turn`, `turn_boundary`, `harm`, `opponent_order` |
| 24 | 4 ⊃ 7 `turn` ⊃ `capacity` | Stage-3 P-07 *scopes*; C1 row 5 "spent each turn" — carrying out a span necessarily allots and spends |
| 25 | 5 ⊃ 6 `turn_boundary` ⊃ `resolution_order` | Stage-3 P-09 *governs*; settling at the instant necessarily applies the fixed five-step order |
| 26 | 5 ⊃ 13 `turn_boundary` ⊃ `announcement` | Stage-3 P-10 *invokes*; C1 row 10 "declared each turn's end and **always performed**" |
| 27 | 5 ⊃ 10 `turn_boundary` ⊃ `lingering_effect` | Stage-3 P-11 *invokes*; C1 row 8 "Acts once at each turn end" |
| 28 | 5 ⊃ 11 | transitive through `lingering_effect` ⊃ `life` |
| 29 | 8 ⊃ 9 `harm` ⊃ `guard` | Stage-3 P-13 *is-absorbed-by*; applying arriving harm correctly necessarily runs the absorber first; writes ⊇ `guard_counter` |
| 30 | 8 ⊃ 11 `harm` ⊃ `life` | Stage-3 P-14 *reduces*; C1 row 9 "What harm reduces" |
| 31 | 10 ⊃ 11 `lingering_effect` ⊃ `life` | Stage-3 P-16 *reduces*; C1 row 8 "not stopped by guard" — it reaches the total directly |
| 32 | 12 ⊃ 13 `opponent_order` ⊃ `announcement` | Stage-3 P-19 *determines*; C1 row 11 the fixed walked sequence is what the declaration is drawn from |

### The 5 `O→` OverBroadParent pairs, itemized with grounding

| # | pair | grounding (R3: not strict containment, but authoring the parent at its stated breadth makes the child a sub-step) |
|---|---|---|
| 1 | 4 → 5 `turn` over `turn_boundary` | Stage-3 P-08 *bounded-by*. R2 fails: the sealed Stage-2 verdict for `S2-turn` says the interior span is "**explicitly distinct from the boundary**", so carrying out the span does not settle it. But a `turn` skill authored as "the whole turn including its end" absorbs the settling instant outright. |
| 2 | 6 → 8 `resolution_order` over `harm` | Stage-3 P-12 *governs*. R2 fails: applying the ORDER sequences resolution, it does not perform the subtraction (Stage-2: "one named order, the tie case is its consequence"). But a `resolution_order` skill authored as "resolve everything at the instant, in order" absorbs the subtraction. |
| 3 | 13 → 14 `announcement` over `preparation_multi_turn_act` | Stage-3 P-20 *licenses*. R2 fails: declaring does not perform the multi-span maturation. But an `announcement` skill authored as "govern declared acts" absorbs the registration, the tick and the firing. |
| 4 | 13 → 15 `announcement` over `cancellation` | Stage-3 P-21 *defines-exception-to*; C1 row 13 "The **one exception** to the honoured announcement". R2 fails: honouring is not erasing. But an announcement skill owning "the declaration and its exceptions" absorbs the erasure. |
| 5 | 16 → 17 `win_condition` over `restart` | Stage-3 P-18 *produces*; C1 row 15 "What a **loss** returns the battle to" — the loss is the terminator's own verdict. R2 fails: testing the terminator does not perform the total return. But a `win_condition` skill authored as "settle the end of the contest and what follows" absorbs the restart. |

### The 153 `I` IndependentSkillSurface pairs — why, by structural reason

Every independent verdict below was read off the workspace, not assumed. Grouped by the reason that
carried it:

1. **The cross-cutting guarantee (19 pairs — all of row 1).** `no_drawing_point` is a determinism claim
   *about* the system, stated as an absence. Its `skill_action` is an audit sweep writing only its own
   register. It contains nothing (auditing cannot perform running), and nothing contains it (Stage-3 P-01
   / P-02 *grounds* is a relation of support, not of composition). Independent against all 19 others.
2. **The two separated lanes (51 pairs).** Stage-3 **H-02 hard-rejected** `battle → typeface` as
   **NoEvidence** and left the backbone in two weakly-connected components. Every pair with one member in
   the rule lane {2..17} and the other in the asset lane {18,19,20} is independent for that reason —
   17 × 3 = 51 pairs, all `I`.
3. **Inside the asset lane (3 pairs).** 18–19: recording an origin at take time does not classify terms on
   three axes (Stage-2 cleared `ParentChildBlend` on both C-23 and C-24; the origin's breadth is "one
   take-time record, three values of **one** axis"). 18–20 and 19–20: governing terms does not install a
   component or verify its coverage — and Stage 2 holds `character_coverage` (C-28) at MANUAL precisely
   because that question is unsettled, so the sweep does not settle it either.
4. **Explicitly negated relations (2 pairs).** 9–10 `guard`–`lingering_effect`: C1 row 8 states the
   negation outright — the lingering effect is "**not stopped by guard**" (Stage-3 **H-04**, NoEvidence).
   8–10 `harm`–`lingering_effect`: different trigger (arrival vs. turn-end) and different interception, so
   R2 fails in both directions — though the OverBroad *risk* from a broadly-authored `harm` is carried into
   the thinning diagnosis.
5. **Relation refused for lack of a direct predicate (1 pair).** 7–8 `capacity`–`harm`: Stage-3 **H-03**
   hard-rejected the edge as NoEvidence because the only route runs through `S2-action`, a ManualReviewSet
   record excluded from the ordered members and refused as a waypoint. No direct grounded predicate holds.
6. **Ledger vs. predicate (1 pair).** 11–16 `life`–`win_condition`: holding a total is not testing a
   terminator. C1 row 14 fixes the terminator as its own — "no other way".
7. **Absorber vs. ledger (1 pair).** 9–11 `guard`–`life`: the absorber stands "**in place of**" the total —
   its stated scope explicitly excludes writing the total, so R3(c) fails and it is not over-broad either.
8. **Erasure vs. maturation (1 pair).** 14–15 `preparation`–`cancellation`: Stage-3 P-22 *is-erasable-by*
   runs from the preparation to the erasure; the preparation's stated breadth ("fixing a number and a
   deadline") does not reach the erasure, so R3(c) fails.
9. **Aftermath outside the unit (3 pairs).** 2–17, 3–17 (`playthrough`/`battle` vs `restart`) and 16–17's
   sibling relations: conducting *one* contest ends at its terminator; the return to the opening state
   begins the next. R2 fails; R3 is not registered here because the promoted Stage-3 edge at this seam is
   the classified **feedback** edge P-25, deliberately off the forward line, and the sweep does not build a
   boundary claim on a back-edge.
10. **The conditional acts (the remaining pairs of rows 2, 3 with 14 and 15).** `preparation` and
    `cancellation` fire only if declared / only if erased; they are not *necessarily* performed by
    conducting a contest or a run, so R2 fails, and R3 is restricted to the direct neighbour
    (`announcement`), which already carries it.
11. **Residual peer pairs (the balance).** All remaining cells are peers on the same lane whose actions do
    not compose: e.g. 6–7, 6–9, 6–11, 7–9, 7–11, 9–16, 10–16, 11–12, 12–14, 13–16, 15–16, 15–17, and so on.
    Each was tested against R1–R3 and each failed all three.

**No DuplicateSkill pair exists this run (0 of 190).** That is consistent with the sealed upstream bytes:
Stage 2 rendered **no Merge verdict**, so no two C1 survivors were ever judged the same unit, and the
`MergeSet` is empty. The nearest candidates — `harm`/`lingering_effect` and `turn`/`turn_boundary` — are
each distinguished by an explicit sealed Stage-2 reason, which R1's third conjunct tests for. Their real
relationship is registered as OverBroad risk, not as duplication.

---

## PartitionAggregation

*`whole_system_audit` (E9) aggregating the 190 pair verdicts into ONE set-level status over the five
partitions. Every result was collected, including the failures.*

**Aggregation rules, applied uniformly:**

- **split** — the candidate is the parent side of at least one `C→` or `O→` verdict. Its stated surface
  reaches past its own boundary, so it cannot be minted atomically until it is split. Registered as a
  containment/boundary violation.
- **duplicate** — the candidate is the non-owner side of a `D` verdict.
- **absorb** — the candidate is the child side of a `C→`/`O→` verdict **and** has no independent
  justification of its own surface in the sealed bytes.
- **preserve** — the candidate is the child side of a `C→`/`O→` verdict **and** its surface **is**
  independently justified in the sealed bytes (so it must be preserved rather than absorbed).
- **owner** — the candidate is on neither side of any `C→`, `O→` or `D` verdict: it owns its whole surface
  and no other candidate reaches into it.

**Collision rule (stated, and it fires this run):** a candidate that is BOTH a parent (`split`) and a child
(`preserve`) resolves to **`split`**. Its own boundary is the thing in question, so it cannot be preserved
as an atomic surface while it is itself unsplit. This is the "collisions" exclusion that `AdmitAtomicSkill`
names.

### The 20 candidates, partitioned — one each, none in two, none left out

| # | candidate | parent of | child of | partition | why |
|---|---|---|---|---|---|
| 1 | `no_drawing_point` | — | — | **owner** | on neither side of any verdict; the cross-cutting guarantee owns its whole surface |
| 2 | `playthrough` | 12 × `C→` | — | **split** | the widest surface in U4; contains the entire rule lane |
| 3 | `battle` | 11 × `C→` | `playthrough` | **split** | parent-side wins the collision; contains 11 candidates |
| 4 | `turn` | `capacity` (C→), `turn_boundary` (O→) | `playthrough`, `battle` | **split** | parent-side wins the collision |
| 5 | `turn_boundary` | 4 × `C→` | `playthrough`, `battle`; O→ from `turn` | **split** | parent-side wins the collision |
| 6 | `resolution_order` | `harm` (O→) | `playthrough`, `battle`, `turn_boundary` | **split** | parent-side wins the collision |
| 7 | `capacity` | — | `playthrough`, `battle`, `turn` | **preserve** | independently justified: C1 row 5 — "spent each turn, **returning and never accumulating**" is its own axis, and Stage 2 tested and cleared `AliasOvermerge` on C-05 |
| 8 | `harm` | `guard`, `life` (C→) | `playthrough`, `battle`; O→ from `resolution_order` | **split** | parent-side wins the collision |
| 9 | `guard` | — | `harm`, `playthrough`, `battle` | **preserve** | independently justified: C1 row 7 — an absorber with its own clock, standing "in place of life"; a distinct write surface (`guard_counter`) |
| 10 | `lingering_effect` | `life` (C→) | `turn_boundary`, `playthrough`, `battle` | **split** | parent-side wins the collision |
| 11 | `life` | — | `harm`, `lingering_effect`, `turn_boundary`, `playthrough`, `battle` | **preserve** | independently justified: C1 row 9 — the single authoritative total, "the confluence of every reduction route and what the terminator measures". Absorbing it into any one route would make the total non-authoritative. |
| 12 | `opponent_order` | `announcement` (C→) | `playthrough`, `battle` | **split** | parent-side wins the collision |
| 13 | `announcement` | `preparation`, `cancellation` (O→) | `turn_boundary`, `opponent_order`, `playthrough`, `battle` | **split** | parent-side wins the collision |
| 14 | `preparation_multi_turn_act` | — | O→ from `announcement` | **preserve** | independently justified: C1 row 12 — "an act fixing a number **and** a deadline at once", a maturation surface the declaration does not carry; Stage 2 tested and cleared `AliasOvermerge` on C-14 |
| 15 | `cancellation` | — | O→ from `announcement` | **preserve** | independently justified: C1 row 13 — a total erasure, "gone rather than deferred"; Stage 2 records the action-table evidence as grounding, "not a second role" |
| 16 | `win_condition` | `restart` (O→) | `playthrough`, `battle` | **split** | parent-side wins the collision |
| 17 | `restart` | — | O→ from `win_condition` | **preserve** | independently justified: C1 row 15 — "total and free" return to the opening state; the widest write set in U4, which no terminator predicate carries |
| 18 | `origin_of_visual_material` | — | — | **owner** | on neither side of any verdict; head of the separated asset lane |
| 19 | `usage_terms` | — | — | **owner** | on neither side of any verdict; its three-axis classification is its own |
| 20 | `typeface` | — | — | **owner** | on neither side of any verdict; a component whose coverage condition sits outside the terms surface |

### Partition census

| partition | count | members |
|---|---|---|
| **owner** | **4** | `no_drawing_point`, `origin_of_visual_material`, `usage_terms`, `typeface` |
| **duplicate** | **0** | *(explicitly empty — no `D` verdict on any of the 190 pairs)* |
| **preserve** | **6** | `capacity`, `guard`, `life`, `preparation_multi_turn_act`, `cancellation`, `restart` |
| **absorb** | **0** | *(explicitly empty — every child in this run has independent justification in the sealed bytes, so no child was absorbed)* |
| **split** | **10** | `playthrough`, `battle`, `turn`, `turn_boundary`, `resolution_order`, `harm`, `lingering_effect`, `opponent_order`, `announcement`, `win_condition` |
| **total** | **20** ✓ | every member of U4 lands in exactly one partition |

**On the two empty partitions.** `duplicate` and `absorb` are **explicitly empty run data**, not omissions.
`duplicate` is empty because Stage 2 rendered no Merge and every near-pair carries an explicit
distinguishing reason in the sealed bytes. `absorb` is empty because every C1 survivor passed Stage 2's
`FragmentationNeed` gate with a stated role of its own, which is exactly the independent justification that
routes a child to `preserve` instead of `absorb`.

---

## SetLevelStatus

**ONE aggregated, reproducible status over the whole set U4, as of the fixed moment.**

| dimension | status |
|---|---|
| Coverage of the sweep | **PASS** — all **190** unordered pairs swept, every pair carrying exactly one verdict; census reconciles to 190 |
| Duplication (R1) | **CLEAN** — 0 duplicate pairs; `duplicate` partition empty |
| Containment (R2) | **32 registered violations** across 7 parent candidates — reported, not waved through |
| Over-broad boundary (R3) | **5 registered risks** across 4 parent candidates — carried into the ConceptThinningRisk diagnosis |
| Independence (R4) | **153 pairs** independent, each with a stated structural reason |
| Cross-piece interlock (E8) | **PASS** — no orphan, no dangling, no phantom, no both-ends mismatch |
| Partition completeness | **PASS** — 4 + 0 + 6 + 0 + 10 = 20; exactly one partition per member |
| Compare-only isolation | **PASS** — `ExistingIdentityReferenceSet` (0), `RegistryCollapse` (empty), Stage-2 `ManualReviewSet` (9) used for comparison only; none admitted, none minted, none given a candidate verdict |
| Closure creation | **NONE** — no `_identity`/`_goal`/`_task`/`_knowledge`/`_method`/`_skill` file created for any candidate |

**Reproducibility.** The four conditions are deterministic and are read off the finalized 14-tuples and the
sealed Stage-1/2/3 bytes. The same set on the same dimensions yields the same status for anyone who runs
it.

**Landed** by `artifact_landing` (E10) at
`C:\Users\jung\Desktop\demo_play_puzzle_battle_game\_artifact\stage4_duplicate_and_containment_diagnosis_artifact.md`
and read back.
