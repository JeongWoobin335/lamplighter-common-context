# Stage 4 (4-DIAG) — SkillSurfaceDraft Artifact

**Composite:** `stage_4_skill_surface_diagnosis_skill` (4-DIAG, DIAGNOSTIC). Run ONCE, unchanged, as ONE
owning context, SET-LEVEL totally-ordered linear serial single-pass over the whole set U4, E1..E11.

**This is a SIMULATION / VIRTUAL DERIVATION FROM the concept_to_skill perspective.** Every row below is a
prediction of what `concept_to_skill` WOULD produce for that candidate. `concept_to_skill` was NOT run; it
is not a member of this composite and there is no edge to or from it. The 14 fields are SIMULATED and
RECORDED by the runner, admitted by `input_admission` (E1) and form-fixed by
`artifact_form_specification` (E2) — **no member DERIVES them for real.** Nothing here is a
"concept_to_skill execution result" and nothing here is a dry run (`concept_to_skill` has no dry-run mode).

**No closure file was created for any candidate.** The closure files named in the `artifact_file` field and
in the ExpectedClosureManifest are LISTED, never created.

---

## InputAdmission

*E1 producer half: `input_admission_skill`, admitting and binding the Stage-4 candidate SET at the
diagnostic boundary. Classify/bind only — nothing produced, nothing persisted as a closure, nothing
verified.*

### The admitted unit and its kind

| supplied unit | kind | admitted? | binding |
|---|---|---|---|
| `U4 = C1 union ProvisionalNodeSet` | caller-supplied interface input (composite-local; the upstream Stage is done) | **ADMITTED** — the WHOLE SET, in one pass | bound into the input role as the population every downstream member reads |
| `ExistingIdentityReferenceSet` | comparison/reference-only binding | **NOT admitted as a candidate** | bound for cross-candidate comparison only; never minted |
| `RegistryCollapse` | comparison/reference-only binding | **NOT admitted as a candidate** | bound for cross-candidate comparison only; never minted |
| Stage-2 `ManualReviewSet` | ManualReviewOnly set (non-concept placeholder channel) | **NOT admitted as a candidate** | STOPs — compare/reference-only, never minted |

`runRoot` is **not** an input. It is a landing-path concern:
`C:\Users\jung\Desktop\demo_play_puzzle_battle_game`. No literal `<run_name>` folder was created and no run
folder was invented. The clean machinery vault `C:\common_context` was NOT written to.

### C1 — read off the sealed Stage-2 artifact, verbatim heading

Source: `C:\Users\jung\Desktop\demo_play_puzzle_battle_game\_artifact\stage2_identity_fragmentation_artifact.md`,
section `## C1 Output Set (KEEP + SPLIT + MERGE survivors)` (line 506). **20 rows**, each
`fragmentationAction` KEEP / `Stage2Status` KEEP. The sealed bytes govern; the set was read off them, not
assumed.

### ProvisionalNodeSet

**Bound to the EMPTY SET this run.** It is possibly-empty RUN DATA with no producer among Stages 1/2/3.
Its emptiness is carried forward deliberately; no rows were fabricated to populate it.

### The admitted SET U4

`U4 = C1 (20) union ProvisionalNodeSet (0)` = **20 candidates**, listed in the Stage-3 `SequenceOrder` that
this run reflects in `InvocationOrder`:

| # | FinalIdentityNAME | NormalizedName | Stage2CandidateID | Stage3SequenceID |
|---|---|---|---|---|
| 1 | No drawing point | `no_drawing_point` | `S2-no_drawing_point` | `S3-no_drawing_point` |
| 2 | Playthrough | `playthrough` | `S2-playthrough` | `S3-playthrough` |
| 3 | Battle | `battle` | `S2-battle` | `S3-battle` |
| 4 | Turn | `turn` | `S2-turn` | `S3-turn` |
| 5 | Turn boundary | `turn_boundary` | `S2-turn_boundary` | `S3-turn_boundary` |
| 6 | Resolution order | `resolution_order` | `S2-resolution_order` | `S3-resolution_order` |
| 7 | Capacity | `capacity` | `S2-capacity` | `S3-capacity` |
| 8 | Harm | `harm` | `S2-harm` | `S3-harm` |
| 9 | Guard | `guard` | `S2-guard` | `S3-guard` |
| 10 | Lingering effect | `lingering_effect` | `S2-lingering_effect` | `S3-lingering_effect` |
| 11 | Life | `life` | `S2-life` | `S3-life` |
| 12 | Opponent order | `opponent_order` | `S2-opponent_order` | `S3-opponent_order` |
| 13 | Announcement | `announcement` | `S2-announcement` | `S3-announcement` |
| 14 | Preparation (multi-turn act) | `preparation_multi_turn_act` | `S2-preparation_multi_turn_act` | `S3-preparation_multi_turn_act` |
| 15 | Cancellation | `cancellation` | `S2-cancellation` | `S3-cancellation` |
| 16 | Win condition | `win_condition` | `S2-win_condition` | `S3-win_condition` |
| 17 | Restart | `restart` | `S2-restart` | `S3-restart` |
| 18 | Origin of visual material | `origin_of_visual_material` | `S2-origin_of_visual_material` | `S3-origin_of_visual_material` |
| 19 | Usage terms | `usage_terms` | `S2-usage_terms` | `S3-usage_terms` |
| 20 | Typeface | `typeface` | `S2-typeface` | `S3-typeface` |

**|U4| = 20. Read off the SET; no cardinality was fixed in advance.**

### Optional read-only cross-check of the per-run VALUE

The sealed Stage-3 artifact's `## CandidateSetForStage4` (line 612 of
`stage3_knowledge_chain_ordering_artifact.md`) holds 20 rows whose `NormalizedName` values are exactly the
20 C1 names above. Because `ProvisionalNodeSet` is empty this run, `U4` **equals that roster as a per-run
VALUE**. This is a value-level cross-check ONLY. **`U4` is NOT defined as `CandidateSetForStage4`** — it is
defined as `C1 union ProvisionalNodeSet` and read off the sealed Stage-2 bytes. No superseded Stage-3
membership value was imported. The sealed Stage-1/2/3 artifacts were read and not re-opened for writing.

**Stopped at the binding.** Nothing was produced, persisted or verified here.

**Finalized.** Written and closed before E2's consumer half began.

---

## RequiredForm

*E1 consumer half / E2 producer half: `artifact_form_specification_skill`, reading ONLY the finalized
InputAdmission above. Fixes the SHAPES of the 6 diagnostic artifacts. Form only — never the value any one
artifact puts in a part.*

### 1. SkillSurfaceDraftArtifact

Parts, in order: `## InputAdmission` (mandatory) → `## RequiredForm` (mandatory) → `## Contract`
(mandatory) → `## SimulatedSkillSurfaces` (mandatory) → per-candidate record `### S4-<NormalizedName>`
(mandatory, one per member of U4). Each per-candidate record carries the **14-tuple**, all 14 parts
present and in this fixed order:

`identity_meaning`, `goal`, `task`, `knowledge`, `method`, `agent_role`, `skill_input`, `skill_reads`,
`skill_writes`, `artifact_file`, `skill_outcome`, `skill_action`, `stop_condition`, `invocation_context`.

`agent_role` is **MANDATORY**. `artifact_file` is **MANDATORY**. The remaining 12 are mandatory as fields;
a field with no applicable value carries an explicit none-marker, never a blank.

### 2. AgentAssignmentDraftArtifact

`## Frame` → `## PerCandidateAssignment` (one row per member of U4, columns: NormalizedName, agent_role,
CanPerformSkillAction, HasAuthorityOverArtifactFile, CanReadReads, CanWriteWrites, AssignmentVerdict,
grounding) → `## UnassignedAgentSet` → `## DeferredManualReviewSet contribution`. All mandatory; a set may
be explicitly empty but may not be omitted.

### 3. ArtifactFileManifestArtifact

`## Frame` → `## PerCandidateArtifactFile` (one row per member of U4, columns: NormalizedName,
artifact_file, output-space, justification pointer, GroundedVerdict) → `## UngroundedArtifactSet` →
`## DeferredManualReviewSet contribution`. All mandatory.

### 4. DuplicateAndContainmentDiagnosisArtifact

`## Frame` → `## PairRuleEngine` (the four checkable conditions) → `## AllPairsSweep` (the complete sweep
over every unordered pair of U4, with the pair count stated and reconciled) → `## PartitionAggregation`
(owner / duplicate / preserve / absorb / split) → `## SetLevelStatus`. All mandatory.

### 5. ConceptThinningRiskArtifact

`## Frame` → `## ThinningRiskRule` → `## RiskPairs` → `## BoundaryFeedbackSet` (parents) →
`## PreservedChildSkillCandidateSet` (children) → `## CollisionResolution`. All mandatory.

### 6. Stage5HandoffPacketArtifact

`## Frame` → `## AdmitAtomicSkill computation` → `## AdmittedAtomicSkillSet` → `## ExpectedClosureManifest`
→ `## InvocationOrder` → `## PacketContents` → `## LinkClosureCheck` → `## InterlockCheck` →
`## ConformanceCheck` → `## VerifiedRunRecord`. All mandatory. The packet carries **only**
AdmittedAtomicSkillSet + ExpectedClosureManifest + InvocationOrder + itself.

### Recognizability by shape

A reader can tell each of the six from its shape alone without reading any value: the 14-part per-candidate
record identifies (1); the six-column assignment table plus the two set sections identify (2); the
artifact_file/output-space table plus the ungrounded set identify (3); the all-pairs sweep plus the
five-way partition identify (4); the parent/child two-set split identifies (5); the four-item packet
contents plus the seal sections identify (6).

**Stayed inside form.** No kind was named for any node and no enforceable conformance condition was bound
here — that is the Contract's job, below.

**Finalized.** Written and closed before E3's consumer half began.

---

## Contract

*E2 consumer half / E3 producer half: `contract_statement_authoring_skill`, reading ONLY the finalized
RequiredForm above. States the enforceable diagnostic PASS Contract over the fixed shapes. Binding, not
advisory. References form and order rather than restating them.*

### Parties

| party | input it expects | output it owes | condition of cooperation | responsibility boundary |
|---|---|---|---|---|
| `input_admission` (E1) | the supplied SET U4 + the compare-only bindings | the admitted-and-bound SET, finalized | the upstream Stage is done and its artifact is sealed | ends at the binding; produces, persists and verifies nothing |
| `artifact_form_specification` (E2) | the finalized InputAdmission | the 6 fixed shapes | InputAdmission finalized and read | ends at form; binds no enforceable condition |
| `contract_statement_authoring` (E3) | the finalized RequiredForm | this PASS Contract | RequiredForm finalized and read | ends at the obligation record; orders no work, shapes no artifact |
| `skill_claiming` (E4) | the Contract + the simulated surfaces | the per-candidate agent-assignment claim | Contract finalized and read | forms the claim only; grounds nothing, verifies nothing, computes no gap |
| `skill_gap_computation` (E5) | the finalized assignment claims | the per-candidate shortfall signal | E4 finalized and read | computes distance only; sets no requirement, closes no gap |
| `claim_grounding` (E6) | the finalized shortfall signal | a resolving pointer per diagnosis row and per artifact_file | E5 finalized and read | grounds only; judges no truth, produces no source |
| `constraint_checking` (E7) | the grounded set | the per-pair rule verdicts | E6 finalized and read | one condition at a time, read off the workspace; justifies no rule |
| `interlock_check` (E8) | the per-pair verdicts | the cross-piece relational verdict | E7 finalized and read | checks pieces against EACH OTHER; holds no piece against its own contract |
| `whole_system_audit` (E9) | the cross-piece-verified verdicts | the ALL-PAIRS set-level partitions + thinning aggregation as ONE status | E8 finalized and read | sweeps and aggregates; judges no single claim, gives no single verdict |
| `artifact_landing` (E10) | the finalized set-level status | the 6 process artifacts written under runRoot and read back | E9 finalized and read | lands and confirms existence; names no outcome, fixes no form |
| `conformance_check` (E11 producer) | the landed artifacts + this Contract | the obligation walk and the PASS/FAIL verdict | E10 finalized and read | one artifact against one contract; sweeps no system |
| `verified_record` (E11 consumer) | the finalized PASS verdict | the sealed, grounded, verified record | **PASS only** | seals; on FAIL it does not run |

### The 8 binding obligations (the diagnostic PASS contract)

1. The candidate SET `U4 = C1 union ProvisionalNodeSet` is admitted; `ExistingIdentityReferenceSet` and
   `RegistryCollapse` are compare-only and are NOT admitted as candidates.
2. All 6 process artifacts are produced under runRoot, in strict sequence, at E10 by `artifact_landing` as
   ONE member's action.
3. NO closure file (`_identity` / `_goal` / `_task` / `_knowledge` / `_method` / `_skill`) was created for
   any candidate, anywhere.
4. The all-pairs DuplicateAndContainment diagnosis covers **ALL** unordered pairs of U4 (set-level), not
   per-candidate. With |U4| = 20 that is **190** pairs, and the sweep must reconcile to that count.
5. `AdmittedAtomicSkillSet` is computed via AdmitAtomicSkill and excludes Duplicate / Absorbed / OverBroad /
   RegistryCollapse / ManualReviewOnly / ConceptThinningRisk / collisions.
6. `Stage5HandoffPacket` carries ONLY AdmittedAtomicSkillSet + ExpectedClosureManifest + InvocationOrder +
   itself.
7. link_closure / interlock / conformance PASS.
8. `verified_record` runs ONLY on conformance PASS.

**Binding, not advisory.** An unmet obligation is a broken obligation surfaced as a FAIL of this contract,
not a silent omission. On FAIL the run leaves ONLY a failure record under runRoot and stops; it is not
hand-authored around.

**Completeness check.** Every named party has an input, an output, a condition and a responsibility
boundary. The contract is accepted.

**Finalized.** Written and closed before E4's consumer half began.

---

## SimulatedSkillSurfaces

*The SIMULATED skill surface per candidate — what `concept_to_skill` WOULD produce, predicted and
recorded, never derived for real. Form fixed at E2; population admitted at E1; landed at E10. One record
per member of U4, in Stage-3 `SequenceOrder`.*

Shared conventions used by the value fields below:

- `artifact_file` is the entry closure file the minted skill WOULD own, in the expected-closure space under
  runRoot: `_skill/<NormalizedName>_skill.md`. **LISTED, NEVER CREATED.**
- `invocation_context` names where the minted skill WOULD be invoked from on the Stage-3 ordered chain.
- Domain state names used in `skill_reads` / `skill_writes`: `playthrough_state`, `battle_state`,
  `turn_state`, `boundary_ledger`, `capacity_pool`, `life_total`, `guard_counter`, `effect_stack`,
  `declared_act_queue`, `opponent_sequence_cursor`, `asset_origin_record`, `licence_record`,
  `typeface_registry`.

### S4-no_drawing_point

- **identity_meaning** — The claim, stated as an absence, that no point of random draw enters resolution: the same choices yield the same result. The ground every other guarantee rests on.
- **goal** — That every outcome in the system be reproducible from the choices alone.
- **task** — Audit each resolution path for an introduced draw point and register any found.
- **knowledge** — What counts as a draw point; the full set of resolution paths; the reproducibility criterion.
- **method** — Walk every resolution path; for each, test whether the outcome is a function of the choices alone; register a violation where it is not.
- **agent_role** — `determinism_auditor`
- **skill_input** — a resolution path set and the choice sequence under test
- **skill_reads** — `playthrough_state`, `battle_state`, `turn_state`, `boundary_ledger`
- **skill_writes** — the determinism audit register (no game state written)
- **artifact_file** — `_skill/no_drawing_point_skill.md` *(listed, never created)*
- **skill_outcome** — a registered determinism status over the swept paths
- **skill_action** — assert-and-check that no draw point exists on any resolution path
- **stop_condition** — every resolution path swept and its status registered
- **invocation_context** — the head of the Stage-3 chain (SequenceOrder 1); invoked before any run is trusted

### S4-playthrough

- **identity_meaning** — One whole run: three contests in sequence. The widest container in the system.
- **goal** — That a run reach its end through its three contests in order.
- **task** — Conduct three contests in sequence and settle the run.
- **knowledge** — The count and order of contests; what advances a run; what ends one.
- **method** — Open the run; conduct each contest to termination; advance on the settled contest; close the run when the third settles.
- **agent_role** — `session_conductor`
- **skill_input** — a run request
- **skill_reads** — `playthrough_state`, `battle_state`
- **skill_writes** — `playthrough_state`, `battle_state`
- **artifact_file** — `_skill/playthrough_skill.md` *(listed, never created)*
- **skill_outcome** — a settled run of three contests
- **skill_action** — run three contests in sequence to the run's end
- **stop_condition** — the third contest has settled
- **invocation_context** — SequenceOrder 2; entered from `no_drawing_point`, containing `battle`

### S4-battle

- **identity_meaning** — The central closed unit everything else is scoped to; one contest from its opening state to its terminator.
- **goal** — That one contest run to a settled terminator.
- **task** — Conduct one contest: walk its turns and boundaries until the terminator holds.
- **knowledge** — The contest's opening state; what a turn is; where state settles; what terminates.
- **method** — Open at the opening state; alternate interior span and settling instant; test the terminator at each settling; close on the terminator.
- **agent_role** — `battle_conductor`
- **skill_input** — the opening state of one contest
- **skill_reads** — `battle_state`, `turn_state`, `boundary_ledger`, `life_total`, `opponent_sequence_cursor`
- **skill_writes** — `battle_state`, `turn_state`, `boundary_ledger`
- **artifact_file** — `_skill/battle_skill.md` *(listed, never created)*
- **skill_outcome** — one settled contest with a terminal verdict
- **skill_action** — conduct one contest to termination
- **stop_condition** — the terminator holds
- **invocation_context** — SequenceOrder 3; the chain's branching point, entered from `playthrough` and `no_drawing_point`

### S4-turn

- **identity_meaning** — The interior span in which capacity is spent and acts resolve one at a time; explicitly distinct from the boundary that closes it.
- **goal** — That one interior span be carried out with its capacity correctly spent.
- **task** — Carry out one interior span: allot capacity, take acts one at a time until the span is exhausted.
- **knowledge** — What the span admits; the per-span capacity; what "one at a time" means.
- **method** — Allot the per-span capacity; accept acts while capacity remains; hand off to the settling instant.
- **agent_role** — `turn_conductor`
- **skill_input** — the span's opening state within a contest
- **skill_reads** — `turn_state`, `capacity_pool`, `battle_state`
- **skill_writes** — `turn_state`, `capacity_pool`
- **artifact_file** — `_skill/turn_skill.md` *(listed, never created)*
- **skill_outcome** — one carried-out interior span handed to the settling instant
- **skill_action** — carry out one interior span
- **stop_condition** — the span's capacity is exhausted or the span is voluntarily closed
- **invocation_context** — SequenceOrder 4; entered from `battle`, handing off to `turn_boundary`

### S4-turn_boundary

- **identity_meaning** — Where time breaks and the only place state is settled; the settling instant three later members fire at.
- **goal** — That state be settled exactly once, at the one place settling is allowed.
- **task** — Settle state at the instant: fire the ordered resolution, the declared act and the lingering tick.
- **knowledge** — That settling happens only here; which members fire here; the order they fire in.
- **method** — Freeze the interior span; apply the fixed order; perform the declared act; apply the lingering tick; open the next span.
- **agent_role** — `boundary_settler`
- **skill_input** — a closed interior span
- **skill_reads** — `turn_state`, `boundary_ledger`, `declared_act_queue`, `effect_stack`
- **skill_writes** — `boundary_ledger`, `turn_state`, `life_total`
- **artifact_file** — `_skill/turn_boundary_skill.md` *(listed, never created)*
- **skill_outcome** — a settled instant with the next span opened
- **skill_action** — settle state at the instant
- **stop_condition** — every member that fires at the instant has fired exactly once
- **invocation_context** — SequenceOrder 5; entered from `turn`, feeding `resolution_order`, `announcement`, `lingering_effect`

### S4-resolution_order

- **identity_meaning** — The fixed five-step order that makes ties impossible; one named order, the tie case being its consequence.
- **goal** — That whatever resolves at the settling instant resolve in one fixed, tie-free sequence.
- **task** — Apply the fixed five-step order to the things pending at the instant.
- **knowledge** — The five steps and their fixed sequence; why the sequence forecloses ties.
- **method** — Take the pending set; sort it into the five fixed steps; release each step in turn.
- **agent_role** — `resolution_sequencer`
- **skill_input** — the set of things pending resolution at the instant
- **skill_reads** — `boundary_ledger`
- **skill_writes** — the ordered release schedule for the instant
- **artifact_file** — `_skill/resolution_order_skill.md` *(listed, never created)*
- **skill_outcome** — a tie-free ordered release for the instant
- **skill_action** — apply the fixed five-step order
- **stop_condition** — all five steps released in sequence
- **invocation_context** — SequenceOrder 6; invoked by `turn_boundary`, governing `harm`

### S4-capacity

- **identity_meaning** — The fixed amount spent each span, returning and never accumulating.
- **goal** — That each span have exactly its fixed amount available, never carried over.
- **task** — Allot the fixed amount at the span's opening, decrement it on spend, return it at the span's close.
- **knowledge** — The fixed per-span amount; that it returns; that it never accumulates.
- **method** — Set the pool to the fixed amount; decrement per spend, refusing a spend past zero; reset at the close rather than carry.
- **agent_role** — `capacity_allocator`
- **skill_input** — a span opening, and each spend request within it
- **skill_reads** — `capacity_pool`, `turn_state`
- **skill_writes** — `capacity_pool`
- **artifact_file** — `_skill/capacity_skill.md` *(listed, never created)*
- **skill_outcome** — a correctly allotted, spent and returned per-span amount
- **skill_action** — allot, spend and return the per-span amount
- **stop_condition** — the span closes and the pool is reset rather than carried
- **invocation_context** — SequenceOrder 7; a backbone leaf scoped by `turn`

### S4-harm

- **identity_meaning** — The floored subtraction the whole game is counted in.
- **goal** — That arriving harm be applied to its target, floored at zero, never below.
- **task** — Apply an arriving harm amount to its target with the floor enforced.
- **knowledge** — The subtraction rule; the floor at zero; what stands between arriving harm and the total.
- **method** — Take the arriving amount; route it through whatever absorbs it this span; apply the remainder to the total; floor at zero.
- **agent_role** — `harm_resolver`
- **skill_input** — an arriving harm amount and its target
- **skill_reads** — `guard_counter`, `life_total`, `boundary_ledger`
- **skill_writes** — `guard_counter`, `life_total`
- **artifact_file** — `_skill/harm_skill.md` *(listed, never created)*
- **skill_outcome** — a target whose total is reduced by the floored amount
- **skill_action** — apply the floored subtraction
- **stop_condition** — the arriving amount is fully accounted for and the floor holds
- **invocation_context** — SequenceOrder 8; governed by `resolution_order` at the settling instant

### S4-guard

- **identity_meaning** — The absorber that takes harm arriving this span in place of the total, expiring on a clock.
- **goal** — That harm arriving within the absorber's window be taken by the absorber, not by the total.
- **task** — Intercept arriving harm up to the absorber's remaining amount and expire the absorber on its clock.
- **knowledge** — The absorber's amount and window; that it stands in place of the total; that it expires.
- **method** — On arriving harm, decrement the absorber first; pass only the overflow onward; tick the clock and expire at its end.
- **agent_role** — `guard_resolver`
- **skill_input** — an arriving harm amount within the absorber's window
- **skill_reads** — `guard_counter`, `turn_state`
- **skill_writes** — `guard_counter`
- **artifact_file** — `_skill/guard_skill.md` *(listed, never created)*
- **skill_outcome** — arriving harm absorbed up to the absorber's amount, the remainder passed on
- **skill_action** — absorb arriving harm in place of the total
- **stop_condition** — the absorber is exhausted or its clock expires
- **invocation_context** — SequenceOrder 9; entered from `harm`, protecting `life`

### S4-lingering_effect

- **identity_meaning** — The effect that acts once at each settling instant, not stopped by the absorber, stacking in count.
- **goal** — That each registered lingering effect act exactly once per settling instant, unintercepted.
- **task** — Apply each registered lingering effect once at the settling instant, directly to the total.
- **knowledge** — That it fires at the instant; that the absorber does not stop it; that count stacks.
- **method** — Walk the registered stack at the instant; apply each entry once, directly to the total, bypassing the absorber; decrement its remaining count.
- **agent_role** — `lingering_effect_resolver`
- **skill_input** — the registered effect stack at a settling instant
- **skill_reads** — `effect_stack`, `life_total`
- **skill_writes** — `effect_stack`, `life_total`
- **artifact_file** — `_skill/lingering_effect_skill.md` *(listed, never created)*
- **skill_outcome** — every registered effect applied exactly once, directly to the total
- **skill_action** — apply the registered effects at the settling instant
- **stop_condition** — every stack entry has fired once at this instant
- **invocation_context** — SequenceOrder 10; invoked by `turn_boundary`, reducing `life`

### S4-life

- **identity_meaning** — The total that harm reduces and whose reaching zero ends the contest; the confluence of every reduction route and what the terminator measures.
- **goal** — That one authoritative total be held, reduced and floored, readable by the terminator.
- **task** — Hold the total, accept a reduction from any route, floor at zero, expose the current value.
- **knowledge** — The opening total; the floor; that several routes reduce it; that the terminator reads it.
- **method** — Initialize at the opening total; accept a reduction from any route; floor at zero; expose the current value on read.
- **agent_role** — `life_ledger_keeper`
- **skill_input** — a reduction from any route, or a read
- **skill_reads** — `life_total`
- **skill_writes** — `life_total`
- **artifact_file** — `_skill/life_skill.md` *(listed, never created)*
- **skill_outcome** — one authoritative, floored total
- **skill_action** — hold and reduce the total
- **stop_condition** — the total reaches zero or the contest closes
- **invocation_context** — SequenceOrder 11; the confluence of `harm`, `guard` and `lingering_effect`, read by `win_condition`

### S4-opponent_order

- **identity_meaning** — The fixed sequence the other side walks, unchanged by the player, walked and returned to unchanged.
- **goal** — That the other side's acts follow one fixed sequence the player cannot alter.
- **task** — Walk the fixed sequence, emitting the next act each span and returning to its start unchanged.
- **knowledge** — The sequence's entries and their fixed order; that the player cannot alter it; that it returns to the start.
- **method** — Hold a cursor; emit the entry at the cursor as this span's act; advance; wrap to the start on exhaustion, unchanged.
- **agent_role** — `opponent_driver`
- **skill_input** — a span opening on the other side
- **skill_reads** — `opponent_sequence_cursor`
- **skill_writes** — `opponent_sequence_cursor`, `declared_act_queue`
- **artifact_file** — `_skill/opponent_order_skill.md` *(listed, never created)*
- **skill_outcome** — the next act drawn from the fixed sequence, cursor advanced
- **skill_action** — walk the fixed sequence
- **stop_condition** — the contest closes; the sequence itself never exhausts, it wraps
- **invocation_context** — SequenceOrder 12; scoped by `battle`, determining `announcement`

### S4-announcement

- **identity_meaning** — The act declared at each span's end and always performed; the binding declaration that licenses the multi-turn act and admits the one exception.
- **goal** — That what is declared be honoured, so a declaration binds.
- **task** — Declare the next act at the span's end and honour it when it comes due.
- **knowledge** — What may be declared; that a declaration binds; the one exception that erases it.
- **method** — Draw the act to declare; publish it to the declared queue at the span's end; honour it when due unless it has been erased.
- **agent_role** — `announcement_declarer`
- **skill_input** — the act drawn for this span
- **skill_reads** — `declared_act_queue`, `opponent_sequence_cursor`
- **skill_writes** — `declared_act_queue`
- **artifact_file** — `_skill/announcement_skill.md` *(listed, never created)*
- **skill_outcome** — a published, binding declaration
- **skill_action** — declare and honour the next act
- **stop_condition** — the declared act is honoured, or found erased
- **invocation_context** — SequenceOrder 13; invoked at `turn_boundary`, determined by `opponent_order`

### S4-preparation_multi_turn_act

- **identity_meaning** — An act that fixes a number and a deadline at once, maturing across spans.
- **goal** — That a declared multi-span act mature over its stated count and fire at its stated deadline.
- **task** — Register the number and the deadline at declaration; tick it each span; fire it at the deadline.
- **knowledge** — That the number and the deadline are fixed at once; how the tick runs; what firing does.
- **method** — On declaration, register number and deadline together; decrement each span; fire on reaching the deadline, unless erased first.
- **agent_role** — `preparation_tracker`
- **skill_input** — a declared multi-span act with its number and deadline
- **skill_reads** — `declared_act_queue`, `turn_state`
- **skill_writes** — `declared_act_queue`
- **artifact_file** — `_skill/preparation_multi_turn_act_skill.md` *(listed, never created)*
- **skill_outcome** — a matured act fired at its deadline, or an erased registration
- **skill_action** — register, tick and fire the multi-span act
- **stop_condition** — the deadline is reached and the act fires, or the registration is erased
- **invocation_context** — SequenceOrder 14; licensed by `announcement`, erasable by `cancellation`

### S4-cancellation

- **identity_meaning** — The one exception to the honoured declaration: the declared act is erased, gone rather than deferred.
- **goal** — That an erased declaration leave nothing behind to be honoured later.
- **task** — Erase a registered declaration outright.
- **knowledge** — Which declarations are erasable; that erasure is total, not deferral; that it is the sole exception.
- **method** — Locate the registration; remove it from the declared queue entirely; record the erasure so nothing later honours it.
- **agent_role** — `cancellation_resolver`
- **skill_input** — the identifier of a registered declaration
- **skill_reads** — `declared_act_queue`
- **skill_writes** — `declared_act_queue`
- **artifact_file** — `_skill/cancellation_skill.md` *(listed, never created)*
- **skill_outcome** — a declaration erased, with nothing deferred
- **skill_action** — erase a declared act
- **stop_condition** — the registration is gone from the queue
- **invocation_context** — SequenceOrder 15; the sink of the declaration branch, entered from `announcement` and `preparation_multi_turn_act`

### S4-win_condition

- **identity_meaning** — The terminator: the other side's total at zero wins, the player's loses, and there is no other way.
- **goal** — That a contest terminate on exactly one stated condition and no other.
- **task** — Test the totals at each settling instant and emit the terminal verdict when one reaches zero.
- **knowledge** — Which total reaching zero means what; that no other route terminates a contest.
- **method** — At each settling instant read both totals; if the other side's is zero emit a win, if the player's is zero emit a loss, otherwise emit nothing.
- **agent_role** — `win_condition_evaluator`
- **skill_input** — the totals at a settling instant
- **skill_reads** — `life_total`, `battle_state`
- **skill_writes** — the terminal verdict on `battle_state`
- **artifact_file** — `_skill/win_condition_skill.md` *(listed, never created)*
- **skill_outcome** — a terminal verdict, or no verdict
- **skill_action** — test the terminator
- **stop_condition** — a terminal verdict is emitted or the instant passes with none
- **invocation_context** — SequenceOrder 16; defined by `battle`, measured by `life`, producing `restart`

### S4-restart

- **identity_meaning** — What a loss returns the contest to: the opening state, total and free.
- **goal** — That a lost contest return wholly to its opening state at no cost.
- **task** — Return the contest to its opening state, carrying nothing over.
- **knowledge** — The opening state; that the return is total; that it is free.
- **method** — Discard the current contest state entirely; reinstate the opening state; carry nothing across the boundary.
- **agent_role** — `restart_handler`
- **skill_input** — a lost contest
- **skill_reads** — `battle_state`
- **skill_writes** — `battle_state`, `turn_state`, `life_total`, `guard_counter`, `capacity_pool`, `effect_stack`
- **artifact_file** — `_skill/restart_skill.md` *(listed, never created)*
- **skill_outcome** — a contest standing at its opening state with nothing carried over
- **skill_action** — return the contest to its opening state
- **stop_condition** — the opening state is reinstated and nothing is carried
- **invocation_context** — SequenceOrder 17; produced by `win_condition`, closing the classified per-contest loop back to `battle`

### S4-origin_of_visual_material

- **identity_meaning** — The take-time record of where visual material came from: made, received or generated, recorded at the moment of taking.
- **goal** — That every piece of visual material carry a provenance record fixed at the moment it was taken.
- **task** — Record the origin of a piece of visual material at the moment it enters.
- **knowledge** — The three origin values; that the record is made at take time, not later; what counts as taking.
- **method** — At the moment of taking, capture the piece's identifier and its origin value; write the record; refuse a piece entering without one.
- **agent_role** — `asset_provenance_recorder`
- **skill_input** — a piece of visual material entering, with its origin
- **skill_reads** — `asset_origin_record`
- **skill_writes** — `asset_origin_record`
- **artifact_file** — `_skill/origin_of_visual_material_skill.md` *(listed, never created)*
- **skill_outcome** — a take-time origin record per piece
- **skill_action** — record the origin at the moment of taking
- **stop_condition** — the record is written for the entering piece
- **invocation_context** — SequenceOrder 18; the head of the asset lane, feeding `usage_terms`

### S4-usage_terms

- **identity_meaning** — The obligation classification: known by kind, divided on three axes; unmarked is unusable.
- **goal** — That every piece of visual material be usable only under known, classified terms.
- **task** — Classify a piece's terms on the three axes and refuse use of anything unmarked.
- **knowledge** — The kinds of terms; the three axes of division; that unmarked means unusable.
- **method** — Read the origin record; classify on each of the three axes; gate use on a complete classification; refuse an unmarked piece.
- **agent_role** — `licence_compliance_officer`
- **skill_input** — a piece of visual material with its origin record
- **skill_reads** — `asset_origin_record`, `licence_record`
- **skill_writes** — `licence_record`
- **artifact_file** — `_skill/usage_terms_skill.md` *(listed, never created)*
- **skill_outcome** — a piece classified on three axes, or refused as unmarked
- **skill_action** — classify the terms and gate use
- **stop_condition** — the classification is complete on all three axes, or the piece is refused
- **invocation_context** — SequenceOrder 19; entered from `origin_of_visual_material`, governing `typeface`

### S4-typeface

- **identity_meaning** — A part rather than a decoration: a component that carries terms and a coverage condition.
- **goal** — That a typeface in use be a properly admitted component whose terms and coverage both hold.
- **task** — Admit a typeface as a component, carrying its terms and verifying its coverage condition.
- **knowledge** — That it is a part, not a decoration; that it carries terms; that it has a coverage condition.
- **method** — Register the typeface as a component; attach its classified terms; verify the coverage condition over the required characters; admit only if both hold.
- **agent_role** — `typeface_asset_steward`
- **skill_input** — a typeface with its classified terms and the required character set
- **skill_reads** — `typeface_registry`, `licence_record`
- **skill_writes** — `typeface_registry`
- **artifact_file** — `_skill/typeface_skill.md` *(listed, never created)*
- **skill_outcome** — an admitted typeface component whose terms and coverage both hold
- **skill_action** — admit the typeface as a component and verify its coverage
- **stop_condition** — terms attached and coverage verified, or the typeface refused
- **invocation_context** — SequenceOrder 20; the sink of the asset lane, governed by `usage_terms`

---

**Surface audit.** 20 members of U4 in, **20 simulated surfaces out**, one each. Every record carries all
14 fields in the fixed order; `agent_role` and `artifact_file` are present on all 20. No field is blank.
**No member derived these fields for real** — they are SIMULATED and RECORDED, which is what 4-DIAG is.
**No closure file was created.** Every `artifact_file` value is a LISTED path in the expected-closure
space, and `_identity/`, `_goal/`, `_task/`, `_knowledge/`, `_method/` and `_skill/` under runRoot were
left exactly as found.

**Landed** by `artifact_landing` (E10) at
`C:\Users\jung\Desktop\demo_play_puzzle_battle_game\_artifact\stage4_skill_surface_draft_artifact.md` and
read back.
