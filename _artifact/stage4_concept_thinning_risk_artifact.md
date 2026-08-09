# Stage 4 (4-DIAG) — ConceptThinningRisk Artifact

## Frame

*Produced by `whole_system_audit` (E9) as a swept dimension of the same set-level all-pairs orchestration,
fed by the `skill_gap_computation` (E5) shortfall signal and the `constraint_checking` (E7) containment
conditions. Landed by `artifact_landing` (E10).*

**The risk this artifact names.** *Concept thinning* is what happens when a broad parent is skillized
**first**: its skill surface quietly swallows a child whose surface was independently justified, and the
child never gets minted at all. Nothing fails loudly — the parent's closure looks complete, and the child
simply stops existing as a concept. The whole point of diagnosing before minting is to catch this while it
is still only a risk.

**Frame: SIMULATION.** The risk is assessed over the surfaces `concept_to_skill` WOULD produce.
`concept_to_skill` was not run and no closure was created; this artifact records a risk, not an outcome.

**Inputs read (finalized, then read):**

- `stage4_duplicate_and_containment_diagnosis_artifact.md` → `## AllPairsSweep` (32 `C→` + 5 `O→`
  verdicts over 190 pairs) and `## PartitionAggregation`.
- `stage4_agent_assignment_draft_artifact.md` → `## ShortfallSignal` (the E5 gap report).

---

## ThinningRiskRule

`ConceptThinningRisk(parent, child)` holds iff:

1. **(reach)** `SkillContains(parent, child)` or `OverBroadParent(parent, child)` holds — the parent's
   surface reaches the child; **and**
2. **(independence)** the child's surface is **independently justified in the sealed Stage-1/2/3 bytes** —
   it carries its own stated role, its own write surface, or an explicit Stage-2 distinguishing reason;
   **and**
3. **(ordering)** minting the parent **first** would make the child's `skill_action` a sub-step of an
   already-minted surface, leaving no residue for the child's own closure.

Condition (2) is what separates thinning **risk** from mere absorption: a child with no independent
justification is genuinely absorbed and is not a loss. A child **with** independent justification that gets
swallowed **is** the loss this artifact exists to prevent.

**Corroborating signal.** The E5 shortfall report is the independent fingerprint of condition (1): nine
candidates carry a non-zero gap, and every one of those gaps is a **shared-write / cross-candidate-write**
shortfall — a role writing another candidate's primary state. **Eight of those nine sit on the parent side
below.** The two derivations agree.

**Routing, as the composite fixes it:** parent → `BoundaryFeedbackSet`; child →
`PreservedChildSkillCandidateSet`.

---

## RiskPairs

**37 risk pairs** — all 32 `SkillContains` pairs and all 5 `OverBroadParent` pairs. Condition (2) holds on
every one of them, because the `absorb` partition is empty this run: every child in U4 passed Stage 2's
`FragmentationNeed` gate with a stated role of its own. Grouped by parent.

### Parent `playthrough` — 12 at-risk children

`battle`, `turn`, `turn_boundary`, `resolution_order`, `capacity`, `harm`, `guard`, `lingering_effect`,
`life`, `opponent_order`, `announcement`, `win_condition`.

Minting "run three contests in sequence" first would leave no residue for any of them — the whole rule lane
would arrive as sub-steps of one session skill. This is the single largest thinning exposure in U4.

### Parent `battle` — 11 at-risk children

`turn`, `turn_boundary`, `resolution_order`, `capacity`, `harm`, `guard`, `lingering_effect`, `life`,
`opponent_order`, `announcement`, `win_condition`.

"Conduct one contest to termination" reaches every operational concept scoped to the contest. Stage-2's own
description of C-01 — "the central closed unit **everything else is scoped to**" — is exactly the shape
that thins.

### Parent `turn` — 2 at-risk children

| child | how it would be swallowed | why it must survive |
|---|---|---|
| `capacity` | `C→` (Stage-3 P-07 *scopes*): carrying out a span necessarily allots and spends | C1 row 5: "returning and never accumulating" is a rule about the amount, not about the span; Stage 2 tested and cleared `AliasOvermerge` on C-05 |
| `turn_boundary` | `O→` (Stage-3 P-08 *bounded-by*): a `turn` skill authored as "the whole turn including its end" absorbs the settling instant | the sealed Stage-2 verdict for `S2-turn` says the span is "**explicitly distinct from the boundary**" — the upstream bytes already refuse this merge |

### Parent `turn_boundary` — 4 at-risk children

| child | how it would be swallowed | why it must survive |
|---|---|---|
| `resolution_order` | `C→` (P-09 *governs*) | C1 row 4: "one named order, the tie case is its consequence" — the order is reusable and named independently of where it is applied |
| `announcement` | `C→` (P-10 *invokes*) | C1 row 10: the declaration binds; its honouring rule is its own, not the instant's |
| `lingering_effect` | `C→` (P-11 *invokes*) | C1 row 8: "not stopped by guard" — an interception rule the settling instant does not carry |
| `life` | `C→` (transitive) | the authoritative total must not become a field of the instant that happens to write it |

### Parent `resolution_order` — 1 at-risk child

| child | how it would be swallowed | why it must survive |
|---|---|---|
| `harm` | `O→` (P-12 *governs*): a `resolution_order` skill authored as "resolve everything at the instant, in order" absorbs the subtraction | C1 row 6: the floored subtraction is "what the whole game is counted in" — the arithmetic is not the schedule |

### Parent `harm` — 2 at-risk children

| child | how it would be swallowed | why it must survive |
|---|---|---|
| `guard` | `C→` (P-13): applying arriving harm correctly runs the absorber first | C1 row 7: its own counter, its own clock, standing "in place of life"; absorbing it would hide the expiry rule |
| `life` | `C→` (P-14): applying harm writes the total | C1 row 9: the total is the confluence of **every** reduction route; owning it from one route makes it non-authoritative |

**Additional recorded risk, not a pair verdict.** `harm` authored at maximum breadth — "all reduction of
the total" — would also swallow `lingering_effect`, even though R2 correctly returns
IndependentSkillSurface on pair 8–10 (different trigger, different interception). This is registered here
as a **latent** thinning exposure so a later authoring pass does not widen `harm` into it. `harm` is
already in `BoundaryFeedbackSet`, so the feedback carries.

### Parent `lingering_effect` — 1 at-risk child

| child | how it would be swallowed | why it must survive |
|---|---|---|
| `life` | `C→` (P-16 *reduces*) | same reason as above: the total is shared, not owned by one route |

### Parent `opponent_order` — 1 at-risk child

| child | how it would be swallowed | why it must survive |
|---|---|---|
| `announcement` | `C→` (P-19 *determines*) | C1 row 10 vs row 11: the sequence is *what is walked*; the declaration is *what binds*. Collapsing them would lose the binding rule and its one exception. |

### Parent `announcement` — 2 at-risk children

| child | how it would be swallowed | why it must survive |
|---|---|---|
| `preparation_multi_turn_act` | `O→` (P-20 *licenses*): an announcement skill authored as "govern declared acts" absorbs the registration, the tick and the firing | C1 row 12: "fixing a number **and** a deadline at once" — a maturation surface spanning several spans, which a per-span declaration cannot carry |
| `cancellation` | `O→` (P-21 *defines-exception-to*) | C1 row 13: "the **one exception**… gone rather than deferred" — an exception folded into the rule it excepts stops being checkable |

### Parent `win_condition` — 1 at-risk child

| child | how it would be swallowed | why it must survive |
|---|---|---|
| `restart` | `O→` (P-18 *produces*): a terminator skill authored as "settle the end of the contest and what follows" absorbs the return | C1 row 15: "total and free" — the widest write set in U4 (six state surfaces), which a predicate that reads two totals plainly does not have |

**Risk-pair census: 12 + 11 + 2 + 4 + 1 + 2 + 1 + 1 + 2 + 1 = 37**, matching 32 `C→` + 5 `O→` exactly.

---

## BoundaryFeedbackSet

*The **parents**. Each is a candidate whose stated surface reaches past its own boundary. Its boundary must
be re-drawn before it can be minted atomically, and that re-drawing is the feedback this run sends
downstream. **Excluded from `AdmittedAtomicSkillSet`.***

| # | parent | children at risk | feedback: what must be re-drawn |
|---|---|---|---|
| 1 | `playthrough` | 12 | Narrow to *sequencing three contests* — the run's own act — and let each contest's conduct sit outside it. |
| 2 | `battle` | 11 | Narrow to *opening, alternating span-and-instant, and closing on the terminator* — a conductor that delegates rather than performs. |
| 3 | `turn` | 2 | Narrow to the **interior span only**, holding the Stage-2 distinction from the boundary, and stop owning the per-span amount. |
| 4 | `turn_boundary` | 4 | Narrow to *the settling instant as a place*, invoking the three members that fire there rather than performing them. |
| 5 | `resolution_order` | 1 | Narrow to *the schedule*, never the operations it schedules. |
| 6 | `harm` | 2 (+1 latent) | Narrow to *the floored subtraction itself*; the absorber and the total are separate holders it hands to. |
| 7 | `lingering_effect` | 1 | Narrow to *the per-instant tick and its bypass rule*; the total is written through the ledger, not owned. |
| 8 | `opponent_order` | 1 | Narrow to *walking and wrapping the fixed sequence*; publishing a binding declaration is a different act. |
| 9 | `announcement` | 2 | Narrow to *declare and honour*; the multi-span maturation and the erasure are separate surfaces. |
| 10 | `win_condition` | 1 | Narrow to *the predicate and its verdict*; what follows a verdict is a separate act. |

**BoundaryFeedbackSet = 10 members.**

---

## PreservedChildSkillCandidateSet

*The **children**. Each is an independently justified surface that a broad parent would have swallowed, and
each is preserved as its own skill candidate. **Admitted** (subject to the collision rule below).*

| # | child | swallowed by | independent justification, in the sealed bytes |
|---|---|---|---|
| 1 | `capacity` | `turn`, `battle`, `playthrough` | C1 row 5 — "the fixed amount spent each turn, **returning and never accumulating**"; sole writer of `capacity_pool`; Stage 2 cleared `AliasOvermerge` on C-05 |
| 2 | `guard` | `harm`, `battle`, `playthrough` | C1 row 7 — an absorber with its own counter and its own expiry clock, standing "in place of life" |
| 3 | `life` | `harm`, `lingering_effect`, `turn_boundary`, `battle`, `playthrough` | C1 row 9 — the single authoritative total, "the confluence of every reduction route and what the terminator measures" |
| 4 | `preparation_multi_turn_act` | `announcement` | C1 row 12 — "an act fixing a number **and** a deadline at once"; Stage 2 cleared `AliasOvermerge` on C-14 |
| 5 | `cancellation` | `announcement` | C1 row 13 — "the one exception to the honoured announcement: the act is **erased**", gone rather than deferred |
| 6 | `restart` | `win_condition` | C1 row 15 — "total and free" return to the opening state; the widest write set in U4 |

**PreservedChildSkillCandidateSet = 6 members.**

---

## CollisionResolution

**Nine candidates appear on BOTH sides** — each is an at-risk child of a broader parent *and* itself the
parent of a narrower child:

`battle`, `turn`, `turn_boundary`, `resolution_order`, `harm`, `lingering_effect`, `opponent_order`,
`announcement`, `win_condition`.

**Resolution: the parent role wins; each resolves to `BoundaryFeedbackSet` and is EXCLUDED from
`AdmittedAtomicSkillSet`.**

The reason is not a tie-break of convenience. Preserving a candidate as a child is a claim that *its
surface is settled and must survive*. A candidate that is itself over-broad has, by this run's own
diagnosis, an **unsettled** surface — so the claim that would preserve it is unavailable. Its boundary is
the thing in question, and re-drawing it is exactly the feedback `BoundaryFeedbackSet` carries. This is the
**collisions** exclusion named by `AdmitAtomicSkill`.

### Final routing census over U4

| routing | count | members |
|---|---|---|
| parent-only (BoundaryFeedbackSet) | 1 | `playthrough` |
| both parent and child → BoundaryFeedbackSet by the collision rule | 9 | `battle`, `turn`, `turn_boundary`, `resolution_order`, `harm`, `lingering_effect`, `opponent_order`, `announcement`, `win_condition` |
| child-only (PreservedChildSkillCandidateSet) | 6 | `capacity`, `guard`, `life`, `preparation_multi_turn_act`, `cancellation`, `restart` |
| neither (no thinning exposure at all — the `owner` partition) | 4 | `no_drawing_point`, `origin_of_visual_material`, `usage_terms`, `typeface` |
| **total** | **20** ✓ | every member of U4 routed exactly once |

**BoundaryFeedbackSet = 1 + 9 = 10. PreservedChildSkillCandidateSet = 6. Untouched owners = 4.**
These reconcile exactly with the `split` (10), `preserve` (6) and `owner` (4) partitions of the
DuplicateAndContainment diagnosis — the two swept dimensions agree.

**Landed** by `artifact_landing` (E10) at
`C:\Users\jung\Desktop\demo_play_puzzle_battle_game\_artifact\stage4_concept_thinning_risk_artifact.md`
and read back.
