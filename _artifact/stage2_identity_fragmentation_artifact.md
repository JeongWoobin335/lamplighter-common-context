# Stage 2 — Identity Fragmentation Artifact

- **artifact**: `_artifact/stage2_identity_fragmentation_artifact.md`
- **runRoot (active vault root)**: `C:\Users\jung\Desktop\demo_play_puzzle_battle_game`
- **producing skill**: `stage_2_identity_fragmentation_skill` (sealed composite; 16 members via 15 sync edge callers E1..E15, TOTALLY-ORDERED LINEAR SERIAL, one owning context, E15 PASS-only gate)
- **stage**: 2 of the `stage_1_to_5_identity_pipeline_skill` — consumes ONLY the sealed Stage-1 output artifact; consumed by Stage 3 as its sole input
- **sole external input**: `_artifact/20260808_071951_stage1_source_linked_identity_extraction_artifact.md` (sealed, PASS-gated by its own VerifiedRunRecord)
- **run scoping**: there is NO runID input at Stage 2. Run scope is a LANDING-PATH concern settled at `artifact_landing` (E12) per the Artifact naming rule — default codex validated-run convention: the run folder `_artifact/` holds the artifact under the FIXED canonical basename `stage2_identity_fragmentation_artifact.md`.

**Section skeleton (fixed at E3 `artifact_form_specification`, filled in caller order):**
InputAdmission · StableKeys · RequiredForm · Contract · ProvenanceAttachment · SingleAxisSeparation · LateralPartition · ConceptRelationshipMap · FragmentationVerdicts · SettledFragmentationStatus · Rosters · C1 Output Set (KEEP + SPLIT + MERGE survivors) · ManualReviewSet (MANUAL) · ExistingIdentityReferenceSet (preserve-only, no verdict) · ArtifactLanding · LinkClosureCheck · InterlockCheck · ConformanceCheck · VerifiedRunRecord

---

## InputAdmission

*Appended by E1 (`sync_edge_input_admission_to_stable_key_construction_invocation_skill`), producer half: `input_admission_skill`. Classified and bound at the boundary; NOT persisted, NOT judged for quality, NOT verified for completeness. Finalized and closed before E1's consumer half was permitted to begin.*

One supplied unit was admitted at the composite boundary: the **Stage-1 output candidate set**, read off the sealed Stage-1 artifact. It is a caller-supplied interface input — Stage 1 is done and its artifact is sealed, so no producer→consumer finalize-then-read obligation runs inward from it; the finalize half was discharged by Stage 1's own PASS-gated VerifiedRunRecord.

```text
Admitted input: stage_2_identity_fragmentation_skill consumes interface-input: Stage-1 output candidate set (C0 = FinalIdentityCandidate union ManualReviewCandidate, 29 rows) + preserve-only RegistryCollapse references (0 rows)
```

**VOCABULARY BRIDGE (one payload, two vocabularies, no reshaping).** Stage-2/codex vocabulary names the admitted set `C0 = FinalIdentityCandidate ∪ ManualReviewCandidate`. Stage-1's own bytes name the same payload `## C0 Roster (KEEP + MANUAL)`. These are the SAME rows under two names: `FinalIdentityCandidate` = the roster's `Stage1Status KEEP` rows, `ManualReviewCandidate` = the roster's `Stage1Status MANUAL` rows. Nothing was re-cut, re-grouped, or re-named to bridge them.

**C0 admitted — read off the artifact, not assumed.** The set was taken from the verbatim section heading `## C0 Roster (KEEP + MANUAL)` of the sealed Stage-1 artifact. **29 rows: 25 KEEP + 4 MANUAL.** The cardinality is RUN DATA read off this run's roster; it is not a rule and is not carried into any later step as an assumption.

| # | derivedFromStage1CandidateID | Stage-1 candidate name | Stage1Status | admitted into |
|---|---|---|---|---|
| 1 | C-01 | Battle | KEEP | C0 (FinalIdentityCandidate) |
| 2 | C-02 | Turn | KEEP | C0 (FinalIdentityCandidate) |
| 3 | C-03 | Turn boundary | KEEP | C0 (FinalIdentityCandidate) |
| 4 | C-04 | Resolution order | KEEP | C0 (FinalIdentityCandidate) |
| 5 | C-05 | Capacity | KEEP | C0 (FinalIdentityCandidate) |
| 6 | C-06 | Action | KEEP | C0 (FinalIdentityCandidate) |
| 7 | C-07 | Harm | KEEP | C0 (FinalIdentityCandidate) |
| 8 | C-08 | Guard | KEEP | C0 (FinalIdentityCandidate) |
| 9 | C-09 | Lingering effect | KEEP | C0 (FinalIdentityCandidate) |
| 10 | C-10 | Life | KEEP | C0 (FinalIdentityCandidate) |
| 11 | C-11 | Opponent | KEEP | C0 (FinalIdentityCandidate) |
| 12 | C-12 | Announcement | KEEP | C0 (FinalIdentityCandidate) |
| 13 | C-13 | Opponent order | KEEP | C0 (FinalIdentityCandidate) |
| 14 | C-14 | Preparation (multi-turn act) | KEEP | C0 (FinalIdentityCandidate) |
| 15 | C-15 | Cancellation | KEEP | C0 (FinalIdentityCandidate) |
| 16 | C-16 | Win condition | KEEP | C0 (FinalIdentityCandidate) |
| 17 | C-17 | Solvable battle | KEEP | C0 (FinalIdentityCandidate) |
| 18 | C-18 | Restart | KEEP | C0 (FinalIdentityCandidate) |
| 19 | C-19 | The visible | KEEP | C0 (FinalIdentityCandidate) |
| 20 | C-20 | Playthrough | KEEP | C0 (FinalIdentityCandidate) |
| 21 | C-21 | No drawing point | KEEP | C0 (FinalIdentityCandidate) |
| 22 | C-22 | Visual material | KEEP | C0 (FinalIdentityCandidate) |
| 23 | C-23 | Usage terms | KEEP | C0 (FinalIdentityCandidate) |
| 24 | C-24 | Origin of visual material | KEEP | C0 (FinalIdentityCandidate) |
| 25 | C-25 | Typeface | KEEP | C0 (FinalIdentityCandidate) |
| 26 | C-26 | Winning ordering | MANUAL | C0 (ManualReviewCandidate) |
| 27 | C-27 | Remaining count | MANUAL | C0 (ManualReviewCandidate) |
| 28 | C-28 | Character coverage | MANUAL | C0 (ManualReviewCandidate) |
| 29 | C-29 | Nothing carries between battles | MANUAL | C0 (ManualReviewCandidate) |

**`derivedFromStage1CandidateID` produced here.** The admitted Stage-1 candidate id IS the ancestry. Each of the 29 rows above carries its Stage-1 id forward unchanged; no Stage-2 row exists without one.

**RegistryCollapse admitted on the SEPARATE preserve-only channel.** Read off the verbatim Stage-1 section heading `## RegistryCollapse`: **0 rows, empty this run.** Stage 1 records why — the FROZEN `_identity` registry snapshot bound at its admission held zero registered identities, so `reject-as-duplicate` was unreachable and no candidate settled to COLLAPSE. That empty state is **RUN DATA, not an omission**. It is admitted here onto the `ExistingIdentityReferenceSet` channel and carries **NO fragmentation verdict**. It is NOT in C0 and NEVER enters the verdict flow. **No rows were fabricated to populate it.**

**Not admitted, deliberately.** The `_input` document corpus was NOT re-read as a Stage-2 input; the frozen `_identity` snapshot was NOT re-read (both were Stage-1 inputs). No runID was accepted — there is no runID input at Stage 2. The Stage-1 artifact was NOT re-opened for writing: it is sealed, and givens flow forward only.

**Finalized.** Written and closed before E1's consumer half began.

---

## StableKeys

*Appended by E1 consumer half / E2 producer half: `stable_key_construction_skill`, reading ONLY the finalized InputAdmission above. Mints `Stage2CandidateID` and `NormalizedName`.*

The four construction rules applied in order, as one procedure, to each admitted candidate:

1. **Meaningful descriptor.** Each key names what the instance is — the Stage-2 refined candidate for that identity — under the prefix `S2-`. **No arbitrary sequence number was assigned**; the descriptor is the candidate's own normalized name, so a reader recognizes the instance from the key alone.
2. **Unique in scope.** Scope is this Stage-2 artifact. All 29 keys were checked pairwise: no two collide, and each resolves to exactly one candidate.
3. **Fixed as a reference anchor.** Each value is immutable for the life of this binding; every later section of this artifact, and Stage 3 downstream, points at these strings and they are never silently revised.
4. **Bound for lifecycle stability.** The key is the candidate's handle: the verdict, the settled action/status pair, the roster membership and the conformance walk all accumulate on the one key rather than scattering as the candidate moves from verdict to settlement to roster.

`NormalizedName` is the snake_case path-label form of the candidate name — lowercased, non-alphanumerics folded to `_`, no leading/trailing separator.

| Stage2CandidateID | NormalizedName | derivedFromStage1CandidateID |
|---|---|---|
| `S2-battle` | `battle` | C-01 |
| `S2-turn` | `turn` | C-02 |
| `S2-turn_boundary` | `turn_boundary` | C-03 |
| `S2-resolution_order` | `resolution_order` | C-04 |
| `S2-capacity` | `capacity` | C-05 |
| `S2-action` | `action` | C-06 |
| `S2-harm` | `harm` | C-07 |
| `S2-guard` | `guard` | C-08 |
| `S2-lingering_effect` | `lingering_effect` | C-09 |
| `S2-life` | `life` | C-10 |
| `S2-opponent` | `opponent` | C-11 |
| `S2-announcement` | `announcement` | C-12 |
| `S2-opponent_order` | `opponent_order` | C-13 |
| `S2-preparation_multi_turn_act` | `preparation_multi_turn_act` | C-14 |
| `S2-cancellation` | `cancellation` | C-15 |
| `S2-win_condition` | `win_condition` | C-16 |
| `S2-solvable_battle` | `solvable_battle` | C-17 |
| `S2-restart` | `restart` | C-18 |
| `S2-the_visible` | `the_visible` | C-19 |
| `S2-playthrough` | `playthrough` | C-20 |
| `S2-no_drawing_point` | `no_drawing_point` | C-21 |
| `S2-visual_material` | `visual_material` | C-22 |
| `S2-usage_terms` | `usage_terms` | C-23 |
| `S2-origin_of_visual_material` | `origin_of_visual_material` | C-24 |
| `S2-typeface` | `typeface` | C-25 |
| `S2-winning_ordering` | `winning_ordering` | C-26 |
| `S2-remaining_count` | `remaining_count` | C-27 |
| `S2-character_coverage` | `character_coverage` | C-28 |
| `S2-nothing_carries_between_battles` | `nothing_carries_between_battles` | C-29 |

**29 keys for 29 admitted candidates**, one-to-one. The four rules hold together in each single value.

**Finalized.** Written and closed before E2's consumer half began.

---

## RequiredForm

*Appended by E2 consumer half / E3 producer half: `artifact_form_specification_skill`. Settles FORM only — the shape of a Stage-2 artifact, never the value any particular artifact puts in a part. It does not bind the enforceable condition that an artifact must conform; that is the Contract (E4).*

**1. Required parts enumerated.** A Stage-2 identity fragmentation artifact must contain these named sections: `InputAdmission`, `StableKeys`, `RequiredForm`, `Contract`, `ProvenanceAttachment`, `SingleAxisSeparation`, `LateralPartition`, `ConceptRelationshipMap`, `FragmentationVerdicts`, `SettledFragmentationStatus`, `Rosters`, a **C1** output-set section, a **ManualReviewSet** section, an **ExistingIdentityReferenceSet** section, `ArtifactLanding`, `LinkClosureCheck`, `InterlockCheck`, `ConformanceCheck`, and — conditionally — `VerifiedRunRecord`.

**2. Order and arrangement fixed.** The sections appear in exactly the order listed in the skeleton at the head of this file, which is caller order E1→E15. The three output-set sections are nested under no other section: they are top-level `##` sections so a downstream consumer can locate them **BY SECTION HEADING**. Their headings must contain exactly the tokens `C1`, `ManualReviewSet`, and `ExistingIdentityReferenceSet` respectively.

**3. Mandatory / optional split.**

| part | mandatory? |
|---|---|
| InputAdmission · StableKeys · RequiredForm · Contract · ProvenanceAttachment | MANDATORY |
| SingleAxisSeparation · LateralPartition · ConceptRelationshipMap | MANDATORY |
| FragmentationVerdicts · SettledFragmentationStatus · Rosters | MANDATORY |
| C1 output set · ManualReviewSet · ExistingIdentityReferenceSet | MANDATORY (present even when the set is EMPTY — an empty set is written as an explicitly empty section, never omitted) |
| ArtifactLanding · LinkClosureCheck · InterlockCheck · ConformanceCheck | MANDATORY |
| VerifiedRunRecord | CONDITIONAL — present only on conformance PASS (E15 PASS-only gate) |

**4. Per-row field shape.** Every settled candidate row carries these **9 codex-required fields**: `Stage2CandidateID`, `derivedFromStage1CandidateID`, `fragmentationAction`, `fragmentedFrom`, `collapsedFrom`, `FinalIdentityNAME`, `NormalizedName`, `ProvenanceLinkToStage1`, `Stage2Status`. It additionally carries **1 AUXILIARY** field, `FragmentationDecisionReason`. A field with no applicable value is written as an explicit none-marker; it is never left blank and never omitted from the row's shape. This fixes that the fields exist — not what any one row puts in them.

**5. Recognizable by shape alone.** A reader can tell this is a Stage-2 identity fragmentation artifact from the section list, their order, and the 9+1 field shape of the candidate rows, without reading a single value.

**6. Stayed inside form.** No kind was named for any node and no enforceable conformance condition was bound here.

**Finalized.** Written and closed before E3's consumer half began.

---

## Contract

*Appended by E3 consumer half / E4 producer half: `contract_statement_authoring_skill`, reading the finalized RequiredForm above. This is the enforceable obligation record the E15 conformance walk is run against. It references the form rather than restating it.*

**Party 1 — Stage 1 (`stage_1_candidate_extraction_skill`, sealed, upstream).**
- input it expects: none from Stage 2 (it is complete and sealed).
- output it owes: the sealed Stage-1 artifact carrying `## C0 Roster (KEEP + MANUAL)` and `## RegistryCollapse`, with every roster row resolving to a real `SourceProvenanceID` and source span.
- condition: its own PASS-gated VerifiedRunRecord must be present. **Holds** — verified at admission.
- responsibility boundary: its duty ENDS at the sealed artifact. It owes no re-derivation, and Stage 2 must not re-open or re-write it.

**Party 2 — Stage 2 (`stage_2_identity_fragmentation_skill`, this run).**
- input it expects: C0 (`FinalIdentityCandidate ∪ ManualReviewCandidate`) plus the preserve-only `RegistryCollapse` references, admitted at E1.
- output it owes: ONE Stage-2 artifact at the run-scoped path, in which:
  - **O1** — EVERY C0 candidate carries EXACTLY ONE verdict from `{Keep, Split, Merge, Reject, ManualReview}`.
  - **O2** — each verdict settles to EXACTLY ONE `fragmentationAction`/`Stage2Status` pair via the FIXED mapping: `Keep→KEEP/KEEP`; `Split→SPLIT/KEEP`; `Merge→COLLAPSE/KEEP`; `Reject→DROP/DROP`; `ManualReview→KEEP/MANUAL`.
  - **O3** — the **9 codex-required fields** are present on every settled row (see RequiredForm §4). Conformance **gates on these 9 ONLY**.
  - **O4** — `FragmentationDecisionReason` is present as an AUXILIARY field. Conformance **MUST NOT hard-gate on it**.
  - **O5** — Stage-1 provenance is UNBROKEN: `derivedFromStage1CandidateID` and `ProvenanceLinkToStage1` must **actually RESOLVE** into the sealed Stage-1 artifact. `ProvenanceLinkToStage1` is typed as a **Stage-1 ancestry pointer**, NOT generic evidence: it must name the Stage-1 artifact, the section heading, the row id, and the row's `SourceProvenanceID`.
  - **O6** — only C0 candidates receive a verdict. `RegistryCollapse` / `ExistingIdentityReferenceSet` receives NO verdict and is preserved on a separate channel, projected as an artifact SECTION.
  - **O7** — Merge is `MergeSet` ONLY (same-parent over-split siblings). `RegistryCollapse` is NEVER a Merge target. `Merge → Stage2Status COLLAPSE` must NEVER be written.
  - **O8** — the three FORBIDDEN tokens named by the Stage-2 operating contract — the collapse-kind field name, the fragment-merge action token, and the registry-absorb action token — appear **nowhere** in this artifact. This obligation is deliberately stated by DESCRIPTION rather than by quotation: writing the tokens in order to prohibit them would itself instantiate them in the artifact and break the obligation it states.
  - **O9** — the Stage-3-readable output sets `C1`, `ManualReviewSet` and `ExistingIdentityReferenceSet` are emitted under top-level section headings containing exactly those tokens, locatable BY SECTION HEADING; an EMPTY set is emitted as an explicitly empty section, never omitted and never fabricated.
  - **O10** — score-free Fork-B triage held: no FC/IC/theta score was hand-injected; score-gated Split and score-based Reject default to ManualReview; HardReject renders Reject; the 5-axis same-parent conjunction renders Merge; ambiguity renders ManualReview and NEVER a silent KEEP.
  - **O11** — link closure is ZERO DANGLING (E13) and the verdict↔action↔status interlock is consistent (E14).
- condition: Stage 1 sealed; all outputs land UNDER `runRoot`; nothing is written to the clean machinery vault.
- responsibility boundary: Stage 2's duty ENDS at the sealed Stage-2 artifact. It does NOT order the knowledge chain (Stage 3), diagnose skill surfaces (Stage 4), or append the feedback ledger (Stage 5). It does not mint Split sub-nodes as live registry nodes, execute a Merge collapse, discard a dropped node, or route a MANUAL to a human.

**Party 3 — Stage 3 (downstream consumer).**
- input it expects: this ONE artifact, and only this one.
- output it owes: nothing to Stage 2.
- condition: it may rely on the three output-set sections being locatable by heading token.
- responsibility boundary: its duty BEGINS at reading this artifact; it owes no re-verification of Stage-1 provenance.

**Terms are BINDING, not advisory.** An unmet obligation is a broken contract surfaced as a conformance FAILURE, not a silent omission. On FAIL, `verified_record` does NOT run and the run leaves ONLY a failure record under `runRoot`.

**Referenced, not duplicated.** The artifact's shape is fixed by RequiredForm (E3) and the order of work by the composite's serial E1..E15 spine; neither is restated here.

**Completeness check: PASS.** Every named party has an input, an output, a condition, and a responsibility boundary; the terms are binding. The contract is accepted.

**Finalized.** Written and closed before E4's consumer half began.

---

## ProvenanceAttachment

*Appended by E4 consumer half / E5 producer half: `claim_grounding_skill`, reading the finalized Contract above. Attaches `ProvenanceLinkToStage1` — the `groundedBy` pointer mapped INTO the Stage-1 ancestry field, per the Contract's typing (O5). Grounds only; judges no claim true.*

The claim grounded on each row is: *"this Stage-2 candidate derives from that Stage-1 candidate."* The grounding source chosen is of the kind **provenance note / cited file** — the sealed Stage-1 artifact itself. The pointer is written as a four-part locator: **artifact path → section heading → row id → the row's `SourceProvenanceID`**. Every pointer below was followed and **resolves**: the artifact exists, the section heading is verbatim present, the row id is present in it, and the `SourceProvenanceID` is present in that artifact's `## SourceProvenance` table where it names a real origin path and line range.

Artifact base for every pointer: `_artifact/20260808_071951_stage1_source_linked_identity_extraction_artifact.md`

| Stage2CandidateID | ProvenanceLinkToStage1 | resolves? |
|---|---|---|
| `S2-battle` | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-01 → SP-U01-03` | yes |
| `S2-turn` | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-02 → SP-U02-06` | yes |
| `S2-turn_boundary` | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-03 → SP-U02-06` | yes |
| `S2-resolution_order` | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-04 → SP-U02-07` | yes |
| `S2-capacity` | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-05 → SP-U01-06` | yes |
| `S2-action` | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-06 → SP-U01-02` | yes |
| `S2-harm` | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-07 → SP-U01-08` | yes |
| `S2-guard` | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-08 → SP-U01-08` | yes |
| `S2-lingering_effect` | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-09 → SP-U01-08` | yes |
| `S2-life` | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-10 → SP-U02-03` | yes |
| `S2-opponent` | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-11 → SP-U01-12` | yes |
| `S2-announcement` | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-12 → SP-U01-04` | yes |
| `S2-opponent_order` | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-13 → SP-U01-13` | yes |
| `S2-preparation_multi_turn_act` | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-14 → SP-U01-14` | yes |
| `S2-cancellation` | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-15 → SP-U01-08` | yes |
| `S2-win_condition` | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-16 → SP-U01-18` | yes |
| `S2-solvable_battle` | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-17 → SP-U03-05` | yes |
| `S2-restart` | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-18 → SP-U02-12` | yes |
| `S2-the_visible` | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-19 → SP-U01-19` | yes |
| `S2-playthrough` | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-20 → SP-U01-02` | yes |
| `S2-no_drawing_point` | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-21 → SP-U01-03` | yes |
| `S2-visual_material` | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-22 → SP-U01-21` | yes |
| `S2-usage_terms` | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-23 → SP-U07-01` | yes |
| `S2-origin_of_visual_material` | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-24 → SP-U07-07` | yes |
| `S2-typeface` | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-25 → SP-U01-20` | yes |
| `S2-winning_ordering` | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-26 → SP-U05-05` | yes |
| `S2-remaining_count` | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-27 → SP-U03-11` | yes |
| `S2-character_coverage` | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-28 → SP-U07-12` | yes |
| `S2-nothing_carries_between_battles` | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-29 → SP-U01-05` | yes |

**29 pointers for 29 candidates**, each confirmed to resolve. Grounding stopped before judging truth and before producing any source.

**Finalized.** Written and closed before E5's consumer half began.

---

## SingleAxisSeparation

*Appended by E5 consumer half / E6 producer half: `single_axis_separation_skill`, reading the finalized ProvenanceAttachment above. Structural triage: separate an over-fused candidate along a SINGLE axis. Provenance is carried READ-ONLY onto each fragment — no fragment invents a source, and none re-opens the sealed Stage-1 artifact.*

The single-axis rules were applied to all 29 admitted candidates in turn: name the axis the candidate is meant to sit on; test the name for **spanning** (one name carrying meaning on two axes is two grains); resize each unit to the smallest self-contained grain. This step **settles that a unit sits on one axis — it does not settle which kind it is, and it does not promote anything.**

**24 of 29 candidates sit on exactly one axis** and are recorded as clean single-axis units, unseparated:

`battle` (the closed unit) · `turn` (the interior span) · `turn_boundary` (the settling instant) · `resolution_order` (the fixed sequence in which things resolve) · `capacity` (the per-turn spendable quantity) · `harm` (the floored subtraction) · `guard` (the one-turn absorber) · `lingering_effect` (the counted repeat-actor) · `life` (the reducible total) · `announcement` (the binding declaration) · `opponent_order` (the fixed walked sequence) · `preparation_multi_turn_act` (the number-and-deadline act) · `cancellation` (the erasure of a declared act) · `win_condition` (the zero-life terminator) · `restart` (the total return to opening state) · `playthrough` (the three-contest run) · `no_drawing_point` (determinism by absence of chance) · `usage_terms` (the obligation-kind classification) · `origin_of_visual_material` (the take-time record) · `typeface` (the text-rendering component) · `winning_ordering` · `remaining_count` · `character_coverage` · `nothing_carries_between_battles`

Two of these were tested specifically for a spanning NAME and passed:

- `capacity` — the corpus carries two surface names for the quantity ("brightness", and the lamp as "capacity made visible"), and Stage 1 grouped them as one candidate. The names are **AliasCompatible**: they denote one per-turn spendable quantity with one role, one scope and one outcome, and the display-side reading was already separated out by Stage 1 (the lamp, C-30, dropped because removing the image would leave the rule unchanged). One axis. Not separated.
- `preparation_multi_turn_act` — "preparation" and "multi-turn act" are two names for one act that fixes a number and a deadline at once. AliasCompatible. One axis. Not separated.

**5 of 29 candidates carry meaning on TWO axes** — one name, two grains. Each is separated below into its two smallest self-contained grains. **The separation is a structural read; it promotes nothing.**

| candidate | axis A (grain) | axis B (grain) | why the name spans |
|---|---|---|---|
| `action` (C-06) | **the chooseable unit** — carries a value and a cost, is chosen by the player, resolves one at a time | **the six named acts** — Cut, Hold, Pierce, Rot, Rattle, Mend, each with its own cost and effect, all six required, each answering a different question | one name covers both the kind and its six individually-specified members; the evidence carries the action table's rows and values as well as the kind-level claims |
| `opponent` (C-11) | **the other side as a role** — holds life, walks a fixed order, announces, does not choose by looking at the player | **the three named opponents** — the one that repeats, the one that winds up, the one that wraps itself; each hard along a different axis and each posing its own question | one name covers both the role and its three individually-specified members |
| `solvable_battle` (C-17) | **the property of a battle** — at least one ordering of actions wins from the opening state; two or more are permitted | **the maker obligation** — knowing that ordering, actually walking it, writing it down with life totals at each step, and not shipping without it | a property of an artifact and a duty on a person are different axes with different outcomes |
| `the_visible` (C-19) | **completeness** — every value the count needs is on screen at once, as exact numbers, with change visible and absence shown | **restraint** — the screen conveys only what the rules already settled, introduces nothing they do not say, carries no hidden variable, and yields to the number when picture and number disagree | a sufficiency requirement and a non-addition requirement are two axes; satisfying one says nothing about the other |
| `visual_material` (C-22) | **the picture as shown** — carries identity and not magnitude, one icon each, distinguishable at a glance and no further | **the material as sourced** — made, received or generated; has an origin recorded at the moment of taking; carries terms | the on-screen semantics and the asset supply-chain are two axes under one name |

**Provenance carried read-only onto each fragment.** Every grain above inherits its parent row's `ProvenanceLinkToStage1` unchanged. No grain was given a source its parent did not already carry, and the sealed Stage-1 artifact was neither re-read as a Stage-2 input nor written to.

**Stopped at separation.** No grain was assigned a kind, no grain was promoted to its own node, and no folder was chosen.

**Finalized.** Written and closed before E6's consumer half began.

---

## LateralPartition

*Appended by E6 consumer half / E7 producer half: `lateral_partition_skill`, reading the finalized SingleAxisSeparation above. Laterally partitions a mis-bundled candidate's member space into sibling fragments on top of the single-axis decomposition. Carves the lateral grouping ONLY — it fixes no member's kind and places nothing on disk.*

The five partition rules — coherence, stable labels, small-set, near-exhaustive coverage, laterality under parent-ownership — were applied to each of the five spanning candidates. The **24 single-axis candidates were not partitioned**: a unit with one axis has no member space to carve, and carving one would manufacture structure the evidence does not carry.

| parent | bucket label | members it bundles | the one shared question it answers |
|---|---|---|---|
| `action` (C-06) | **A-KIND** | the chooseable unit: value, cost, one-at-a-time resolution, spent against a fixed per-turn capacity | *what is it to take an action at all?* |
| `action` (C-06) | **A-ACTS** | the six named acts; Cut as the baseline every other act is judged against, and Hold/Pierce/Rot/Rattle/Mend as the acts whose worth is conditional on the situation | *which act is right here?* |
| `opponent` (C-11) | **O-ROLE** | the other side as a role: holds life, walks a fixed order and returns to its beginning, announces, never adapts to the player | *what is it to be the other side?* |
| `opponent` (C-11) | **O-ACTORS** | the three named opponents, differing by their orders rather than by life totals or harm sizes | *which problem is this contest?* |
| `solvable_battle` (C-17) | **S-PROP** | the winning-ordering-exists property of a battle, permitting two or more orderings | *is this battle winnable at all?* |
| `solvable_battle` (C-17) | **S-DUTY** | the maker obligation: know the ordering, walk it, write it with life totals, do not ship without it | *what must the maker have done?* |
| `the_visible` (C-19) | **V-COMPLETE** | the required-on-screen list, exactness of numbers, visibility of change, showing of absence | *is enough on screen to decide?* |
| `the_visible` (C-19) | **V-RESTRAIN** | saying only what the rules settled, no hidden variables, identity not magnitude, number outranks picture | *is anything on screen saying more than the rules do?* |
| `visual_material` (C-22) | **M-SCREEN** | the picture as displayed: identity not magnitude, one icon each | *what may a picture tell the player?* |
| `visual_material` (C-22) | **M-ASSET** | the material as sourced: made/received/generated, has an origin, carries terms | *where did this come from and what may we do with it?* |

**Rules held.** *Coherence* — no bucket mixes unrelated meanings; each answers one shared kind of question. *Stable labels* — every bucket is addressable by its label, not by listing its members. *Small-set* — two buckets per parent, not a bucket per member; the six acts and the three opponents resolve INTO buckets rather than each becoming one. *Near-exhaustive coverage* — for each parent, the buckets together address every member of its space; no member is dropped. *Laterality* — the two buckets of each parent are siblings with no first and no higher; the kind-side and member-side buckets are not tiered against each other and carry no ranking. *Parent-ownership* — each partition is one labeled slice of its parent's member space with **no independent lifecycle**; no bucket has been allowed to become a node defined or evolving on its own. That last rule is precisely why nothing here is promoted: promotion is a separate, score-gated act.

**Did not do.** No member's kind or form was fixed; nothing was placed on disk.

**Finalized.** Written and closed before E7's consumer half began.

---

## ConceptRelationshipMap

*Appended by E7 consumer half / E8 producer half: `concept_relationship_mapping_skill`, reading the finalized LateralPartition above. Maps how the fragment candidates relate — parent/child, sibling — to INFORM the verdict. It maps only; it renders no verdict.*

The admitted material was read as one whole body — 29 candidates and the 10 fragments carved out of five of them — rather than row by row. Relationships are recorded as links, and **only what the admitted material supports is kept: nothing was invented, and no relationship was imported from outside the sealed Stage-1 artifact.**

**Parent → child links (from the E6/E7 carve).** Ten fragments, each a child of exactly one C0 parent, each carrying its parent's provenance read-only:

`action` → {A-KIND, A-ACTS} · `opponent` → {O-ROLE, O-ACTORS} · `solvable_battle` → {S-PROP, S-DUTY} · `the_visible` → {V-COMPLETE, V-RESTRAIN} · `visual_material` → {M-SCREEN, M-ASSET}

**Sibling links (same-parent pairs — the ONLY pairs the Merge conjunction may be tested against).** Five pairs exist: (A-KIND, A-ACTS), (O-ROLE, O-ACTORS), (S-PROP, S-DUTY), (V-COMPLETE, V-RESTRAIN), (M-SCREEN, M-ASSET). Each pair was tested against the five-axis conjunction **SameRole AND SameScope AND SameOutcome AND SameSkillSurface AND AliasCompatible**:

| sibling pair | SameRole | SameScope | SameOutcome | SameSkillSurface | AliasCompatible | conjunction |
|---|---|---|---|---|---|---|
| A-KIND / A-ACTS | no — defining a unit vs. being one of six | no | no | no | no | **fails** |
| O-ROLE / O-ACTORS | no — being the other side vs. being one of three problems | no | no | no | no | **fails** |
| S-PROP / S-DUTY | no — a property of a battle vs. a duty on the maker | no | no — a battle classified vs. a written record produced | no | no | **fails** |
| V-COMPLETE / V-RESTRAIN | no — sufficiency vs. non-addition | same (the screen) | no | no | no | **fails** |
| M-SCREEN / M-ASSET | no — display semantics vs. asset provenance | no | no | no | no | **fails** |

**No same-parent pair satisfies all five axes**, so no pair is an over-split node. The `MergeSet` is therefore **empty this run** — read off the material, not assumed.

**Cross-candidate links the material supports** (relevant to boundary and distinctness, carried into the verdict as context, not as a decision):

- `winning_ordering` (C-26) —possibly-a-field-of→ `solvable_battle` (C-17). Stage 1 recorded the uncertainty and did not resolve it; it also coincides with the S-PROP/S-DUTY carve, so C-17's own boundary is unsettled from two directions.
- `remaining_count` (C-27) —possibly-a-shared-field-of→ `lingering_effect` (C-09) **and** `preparation_multi_turn_act` (C-14). The uncertainty is about whether the FIELD stands on its own; neither parent becomes a bundle if the field is removed, and each parent keeps an unmistakable independent role.
- `character_coverage` (C-28) —possibly-a-property-of→ `typeface` (C-25). Same shape as above: the question is about the property, not about the parent's soundness.
- `guard` (C-08), `lingering_effect` (C-09), `life` (C-10), `cancellation` (C-15) —engaged-by→ the acts in bucket A-ACTS. This is what makes A-ACTS members individually specified rather than interchangeable.
- `turn` (C-02) —bounded-by→ `turn_boundary` (C-03); distinct scope (interior span vs. settling instant) and distinct outcome, explicitly separated by the corpus.
- `visual_material` (C-22) —has→ `origin_of_visual_material` (C-24) and —carries→ `usage_terms` (C-23), both already registered as their own C0 candidates. This is what leaves M-ASSET standing genuinely open.
- `capacity` (C-05) —made-visible-by→ the lamp, which Stage 1 already settled as a DROP (C-30) and which is therefore **not in C0** and receives no verdict here.

**Faithfulness check: PASS.** Every link above is supported by a row or unit description in the sealed Stage-1 artifact. No outside concept and no unsupported relationship was added.

**Did not do.** No candidate was judged and no chain was built; the structure is handed onward.

**Finalized.** Written and closed before E8's consumer half began.

---

## FragmentationVerdicts

*Appended by E8 consumer half / E9 producer half: `identity_fragmentation_adjudication_skill`, reading the finalized ConceptRelationshipMap above. Renders **ONE** verdict per C0 candidate from the exhaustive set `{Keep, Split, Merge, Reject, ManualReview}`, names the candidate (`FinalIdentityNAME`) and records the AUXILIARY `FragmentationDecisionReason`. **It does NOT stamp `fragmentationAction` / `Stage2Status`** — that is E10's role, and the two deciders are role-separated.*

### Fork B — score-free structural triage (the operating posture of this run)

The FC / IC / theta scoring layer **does not exist**. No FC number, no `theta_F`, no `theta_lowF`, no `theta_FD` was available, and **none was hand-injected** — injecting one would have been process-fake. Only what is structurally decidable was decided. The 4 guards were applied as written:

1. **score-gated Split** (positive promotion, 4c) and **score-based Reject** (4d) ⇒ **ManualReview**, at the named scoring seam. Never a forced Split, never a forced Reject.
2. **HardReject** ⇒ **Reject**, never softened.
3. **same-parent over-split sibling** (SameRole AND SameScope AND SameOutcome AND SameSkillSurface AND AliasCompatible) ⇒ **Merge**.
4. **ambiguous** ⇒ **ManualReview**, **NEVER a silent KEEP**.

Applied to this run's material: guard 3 found **no** qualifying pair (all five same-parent pairs failed the conjunction at E8, most on the first axis) — so **no Merge is rendered**. Guard 2 found **no** HardReject term firing on any C0 candidate: Stage 1's recognition arm already settled the kind-level non-candidates as DROP and they are not in C0, and Stage-2 must not re-render Stage-1 admission — so **no Reject is rendered**. Guard 1 sends every fragment whose promotion would need a score to ManualReview — so **no Split is rendered**. What remains is **Keep** (rendered only from step 1, the FragmentationNeed gate, with the candidate itself sound) and **ManualReview**.

That Split = Merge = Reject = 0 this run is **run data read off the material**, not a shortcut and not a fixed shape: with a scorer attached at the seam, the five ManualReview-by-seam candidates below are exactly where Splits would be rendered instead.

### Step 1 — the FragmentationNeed gate, walked per candidate

The eight need-triggers — **MultiRole, MultiOutcome, MixedAbstractionLevel, AliasOvermerge, SkillSurfaceSplit, EvidenceConflict, ParentChildBlend, BoundaryCapped** — were tested against each candidate's own Stage-1 evidence. Presence of any trigger is a structural read needing no score.

**No trigger fired on 20 candidates, and each is itself sound** — its parent has an independent role and is not a mere bundle. Verdict **Keep**, stopped at step 1.

**A trigger fired on 5 candidates** (the five that E6 found spanning two axes). Each proceeded to partition, fragment generation and per-fragment evaluation; in every case the fragments' promotion is the score-gated branch (4c), so each renders **ManualReview** at the scoring seam.

**The 4 Stage-1 MANUAL candidates** were tested at step 1 and, in each, the candidate's own soundness is uncertain — Stage 1 recorded each as genuinely borderline between standing as its own identity and being a field/property of a registered parent. Step 1's second branch applies directly: no trigger fired, but soundness is uncertain ⇒ **ManualReview**, never a silent Keep. Their being deferred at Stage 1 is not the reason; their unresolved parent-distinctness is.

### The rendered verdicts — 29 candidates, 29 verdicts, one each

| Stage2CandidateID | FinalIdentityNAME | verdict | trigger(s) fired / gate branch | FragmentationDecisionReason (AUXILIARY) |
|---|---|---|---|---|
| `S2-battle` | Battle | **Keep** | none; sound | One closed unit on one axis: opens, closes, admits nothing partway and leaks nothing out. Everything else in the corpus is scoped to it, so its role is independent and it is not a bundle. Survives whole, unsplit. |
| `S2-turn` | Turn | **Keep** | none; sound | The interior span in which capacity is spent and actions resolve one at a time. Explicitly distinguished by the corpus from the boundary that closes it, so no ParentChildBlend with `turn_boundary`. |
| `S2-turn_boundary` | Turn boundary | **Keep** | none; sound | Named by the corpus as where time breaks and the only place state is settled. One role, one scope (an instant), one outcome. |
| `S2-resolution_order` | Resolution order | **Keep** | none; sound | The five-step sequence and the both-sides-reach-zero case are the SAME named order under one role: fixing the sequence in which things resolve. The corpus names it "fixed resolution order" in both places, so the second is a consequence, not a second axis. |
| `S2-capacity` | Capacity | **Keep** | none; sound | Tested for AliasOvermerge and passed: "brightness" and "capacity" denote one per-turn spendable quantity, with the display-side reading already separated out by Stage 1 as a DROP. AliasCompatible; one axis. |
| `S2-action` | Action | **ManualReview** | **ParentChildBlend**, **MixedAbstractionLevel** | The name covers both the chooseable unit (A-KIND) and six individually-specified named acts (A-ACTS) which the corpus insists must all exist and differentiates by cost, effect and the question each answers. The six are not fields and not ExampleOnly — the corpus makes them constitutive — so 4a renders no kind-Reject; the sibling pair fails the Merge conjunction on every axis, so 4b renders no Merge. What remains is promoting A-KIND and A-ACTS to their own nodes, which is 4c positive promotion and needs FC ≥ theta_F. **Deferred to ManualReview at the scoring seam; not forced to Split and not silently Kept.** |
| `S2-harm` | Harm | **Keep** | none; sound | One computation on one axis: the declared value less the value standing against it, floored at zero. The unmeasured-harm case is the same subtraction with nothing standing against it, not a second role. |
| `S2-guard` | Guard | **Keep** | none; sound | One value with one role (absorb harm arriving this turn in place of life), one scope (one turn), one outcome. Its many evidence spans all elaborate the same unit; none names a sub-unit that stands on its own. |
| `S2-lingering_effect` | Lingering effect | **Keep** | none; sound | One unit: carries a count, acts once per turn end, is not stopped by guard, stacks in count not force. Its `remaining_count` field is separately held at MANUAL as C-27; removing that question leaves this parent an unmistakable independent role, so no ParentChildBlend fires here. |
| `S2-life` | Life | **Keep** | none; sound | One reducible total on one axis; once reduced it stays reduced. |
| `S2-opponent` | Opponent | **ManualReview** | **ParentChildBlend**, **MixedAbstractionLevel** | The name covers both the other-side role (O-ROLE) and three individually-specified opponents (O-ACTORS), each hard along a different axis, each walking its own order and posing its own question. No kind-Reject term fires; the sibling pair fails the Merge conjunction. Promoting O-ROLE and O-ACTORS is 4c positive promotion and needs a score. **Deferred to ManualReview at the scoring seam.** |
| `S2-announcement` | Announcement | **Keep** | none; sound | One role: the binding declaration made at each turn's end and always performed. The three announcement shapes are VALUES of the declared act, not sub-kinds of the declaring mechanism; "what it does / how much / how many turns away" are fields, not roles. Tested for ParentChildBlend and it does not fire. |
| `S2-opponent_order` | Opponent order | **Keep** | none; sound | One fixed sequence, walked and returned to unchanged. One role, one outcome. |
| `S2-preparation_multi_turn_act` | Preparation (multi-turn act) | **Keep** | none; sound | Tested for AliasOvermerge and passed: the two names denote one act that fixes a number and a deadline at once. Its `remaining_count` field is held separately at MANUAL as C-27; the parent keeps an independent role without it. |
| `S2-cancellation` | Cancellation | **Keep** | none; sound | One unit: the erasure of a declared act, gone rather than deferred. The action-table evidence grounds WHICH act performs it; grounding is not a second role. |
| `S2-win_condition` | Win condition | **Keep** | none; sound | One terminator on one axis: opponent's life at zero wins, player's loses, and there is no other way. |
| `S2-solvable_battle` | Solvable battle | **ManualReview** | **MultiRole**, **MultiOutcome**; ParentDistinctness uncertain | The name carries a property of a battle (S-PROP: a winning ordering exists) AND a duty on the maker (S-DUTY: know it, walk it, write it with life totals, do not ship without it) — different axes with different outcomes (a battle classified vs. a written record produced). The boundary is unsettled from a second direction too: `winning_ordering` (C-26) may be a field of this candidate and is itself unresolved. Promotion of S-PROP / S-DUTY is 4c and needs a score; ParentDistinctness is independently uncertain. **ManualReview on both counts — never a silent KEEP.** |
| `S2-restart` | Restart | **Keep** | none; sound | One unit: the total, free return to the battle's opening state, and the only recovery for an act that cannot be taken back. |
| `S2-the_visible` | The visible | **ManualReview** | **MultiRole**, **MultiOutcome**, **MixedAbstractionLevel** | The most over-fused candidate in C0: one name carrying a COMPLETENESS obligation (V-COMPLETE: the required list, exact numbers, change visible, absence shown) and a RESTRAINT obligation (V-RESTRAIN: only what the rules settled, no hidden variables, identity not magnitude, number outranks picture). Satisfying either says nothing about the other, so they are two axes with two outcomes. No kind-Reject fires and the pair fails the Merge conjunction. Promotion is 4c, score-gated. **Deferred to ManualReview at the scoring seam.** |
| `S2-playthrough` | Playthrough | **Keep** | none; sound | One unit: three contests in sequence, no branching, no route to choose — the whole of one run. |
| `S2-no_drawing_point` | No drawing point | **Keep** | none; sound | One claim on one axis: determinism by the absence of any drawing point. "No chance at any point" and "the same state with the same choices always produces the same result" are the two faces of that single claim, stated together by the corpus. Whether an absence registers as an identity was Stage-1's admission call and is not re-rendered here. |
| `S2-visual_material` | Visual material | **ManualReview** | **MultiRole**, **SkillSurfaceSplit** | One name across two axes: the picture as shown (M-SCREEN: identity not magnitude, one icon each) and the material as sourced (M-ASSET: made/received/generated, has an origin, carries terms) — two different surfaces at two points in the asset's life. M-ASSET's standing is further clouded because `usage_terms` (C-23) and `origin_of_visual_material` (C-24) are already registered separately. No kind-Reject; the pair fails the Merge conjunction; promotion is 4c. **Deferred to ManualReview at the scoring seam.** |
| `S2-usage_terms` | Usage terms | **Keep** | none; sound | One classification on one axis: what obligation attaches to material. The five licence kinds are VALUES of that one axis, not individually-standing units with their own roles — unlike the six acts, they carry no separate cost, effect or question. The per-file checking rule and the unmarked-is-unusable rule are consequences of the one classification, with one outcome (is this material usable). |
| `S2-origin_of_visual_material` | Origin of visual material | **Keep** | none; sound | One unit: the origin record, taken at the moment of taking because it cannot be reconstructed later. Made/received/generated are three values of that one axis. |
| `S2-typeface` | Typeface | **Keep** | none; sound | One component with one role — what draws the text and numerals a mostly-textual game is read through — and one outcome: a typeface that may be used. Terms, coverage and numeral legibility are the criteria by which that one component is chosen and checked, not separate roles. `character_coverage` (C-28) is held separately at MANUAL; that question is about the property, and removing it leaves this parent sound rather than a bundle. |
| `S2-winning_ordering` | Winning ordering | **ManualReview** | step-1 second branch: no trigger, **soundness uncertain** | It has real standing — it is walked, written down with life totals at each step, and several may exist — but it may be a field of `solvable_battle` (C-17) rather than its own identity, and C-17's own boundary is itself unsettled by the S-PROP / S-DUTY carve. ParentDistinctness cannot be settled without a score. **ManualReview, never a silent KEEP.** |
| `S2-remaining_count` | Remaining count | **ManualReview** | step-1 second branch: no trigger, **soundness uncertain** | Named identically on a lingering effect and on a preparation, and it appears on the required-on-screen list in its own right — but it may be a shared field of `lingering_effect` (C-09) and `preparation_multi_turn_act` (C-14) rather than a separate identity. Being shared by two parents is exactly what a score would have to settle. **ManualReview.** |
| `S2-character_coverage` | Character coverage | **ManualReview** | step-1 second branch: no trigger, **soundness uncertain** | The corpus marks it out as the one condition a typeface carries that images do not, which argues for standing; but it may be a property of `typeface` (C-25). ParentDistinctness unsettled without a score. **ManualReview.** |
| `S2-nothing_carries_between_battles` | Nothing carries between battles | **ManualReview** | step-1 second branch: no trigger, **soundness uncertain** | Settled three times across the corpus and load-bearing for verifiability, but stated as a rule rather than as a noun-named unit, so whether it registers as an identity is not clearly decidable on this evidence. **ManualReview.** |

**Verdict tally over C0 (29 candidates, 29 verdicts):**

| verdict | count | candidates |
|---|---|---|
| **Keep** | **20** | C-01, C-02, C-03, C-04, C-05, C-07, C-08, C-09, C-10, C-12, C-13, C-14, C-15, C-16, C-18, C-20, C-21, C-23, C-24, C-25 |
| **Split** | **0** | — (every promotion is score-gated; deferred to ManualReview at the seam) |
| **Merge** | **0** | — (no same-parent pair satisfies the five-axis conjunction; MergeSet empty this run) |
| **Reject** | **0** | — (no HardReject term fires on any C0 candidate; score-based Reject defers to ManualReview) |
| **ManualReview** | **9** | C-06, C-11, C-17, C-19, C-22 (score-gated promotion at the seam) + C-26, C-27, C-28, C-29 (soundness uncertain at step 1) |
| **total** | **29** | every C0 candidate carries exactly one verdict; none carries two; none is left unrendered |

**Only C0 received verdicts.** The preserve-only `ExistingIdentityReferenceSet` channel (RegistryCollapse, 0 rows) was NOT fed into this flow and carries no verdict. The 10 Stage-1 DROP rows and the empty AbsorbedByExistingIdentity slot are not in C0 and were not adjudicated.

**Rendered only. Stopped.** No FC was computed, no `Stage2Status` / `fragmentationAction` was settled here, no sub-node was minted, and no sibling was absorbed.

**Finalized.** Written and closed before E9's consumer half began.

---

## SettledFragmentationStatus

*Appended by E9 consumer half / E10 producer half: `identity_fragmentation_settlement_skill`, reading the finalized FragmentationVerdicts above. Settles each rendered verdict to exactly ONE `fragmentationAction` / `Stage2Status` pair via the FIXED mapping, and records `fragmentedFrom` and `collapsedFrom`. **It does NOT re-render** — no verdict above was re-opened, re-weighed or re-decomposed.*

### The FIXED mapping, read off — not chosen per candidate

| verdict | fragmentationAction | Stage2Status |
|---|---|---|
| Keep | KEEP | KEEP |
| Split | SPLIT | KEEP |
| Merge | COLLAPSE | KEEP |
| Reject | DROP | DROP |
| ManualReview | KEEP | MANUAL |

`Stage2Status` **COLLAPSE** stays a declared value but is emitted by **none** of these five verdicts — it belongs to the separate registry-collapse channel. In particular **Merge → Stage2Status COLLAPSE is never written**. Merge is `MergeSet` ONLY (same-parent over-split siblings); the `ExistingIdentityReferenceSet` / RegistryCollapse channel is never a Merge collapse target.

### Travel-along targets

- **SplitSet** — required for every Split. **No Split was rendered this run, so no SplitSet exists.** Correspondingly `fragmentedFrom` (the Split child → parent back-pointer) has no applicable value on any row and is written as the explicit none-marker `(none — not a Split child)`.
- **MergeSet** — required for every Merge. **No Merge was rendered this run, so no MergeSet exists.** Correspondingly `collapsedFrom` (the merged sources → survivor list) has no applicable value on any row and is written as `(none — not a Merge survivor)`.
- **Keep, Reject and ManualReview carry no sub-nodes and no collapse target** by the mapping itself, so the two none-markers are the correct settled value on every row of this run — not a gap, and not a field left blank.

### The settled rows — 9 codex-required fields + 1 auxiliary, per row

Provenance pointer base for every row: `_artifact/20260808_071951_stage1_source_linked_identity_extraction_artifact.md`, written below as `stage1:20260808_071951`.

| Stage2CandidateID | derivedFromStage1CandidateID | FinalIdentityNAME | NormalizedName | fragmentationAction | Stage2Status | fragmentedFrom | collapsedFrom | ProvenanceLinkToStage1 | FragmentationDecisionReason (AUX) |
|---|---|---|---|---|---|---|---|---|---|
| `S2-battle` | C-01 | Battle | `battle` | KEEP | KEEP | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-01 → SP-U01-03` | from Keep: no need-trigger fired; sound closed unit on one axis |
| `S2-turn` | C-02 | Turn | `turn` | KEEP | KEEP | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-02 → SP-U02-06` | from Keep: no trigger; interior span, explicitly distinct from the boundary |
| `S2-turn_boundary` | C-03 | Turn boundary | `turn_boundary` | KEEP | KEEP | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-03 → SP-U02-06` | from Keep: no trigger; the settling instant, one role |
| `S2-resolution_order` | C-04 | Resolution order | `resolution_order` | KEEP | KEEP | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-04 → SP-U02-07` | from Keep: no trigger; one named order, the tie case is its consequence |
| `S2-capacity` | C-05 | Capacity | `capacity` | KEEP | KEEP | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-05 → SP-U01-06` | from Keep: AliasOvermerge tested and cleared; AliasCompatible, one axis |
| `S2-action` | C-06 | Action | `action` | KEEP | MANUAL | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-06 → SP-U01-02` | from ManualReview: ParentChildBlend + MixedAbstractionLevel fired; A-KIND / A-ACTS promotion is score-gated at the seam |
| `S2-harm` | C-07 | Harm | `harm` | KEEP | KEEP | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-07 → SP-U01-08` | from Keep: no trigger; one floored subtraction |
| `S2-guard` | C-08 | Guard | `guard` | KEEP | KEEP | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-08 → SP-U01-08` | from Keep: no trigger; one absorber, one turn of scope |
| `S2-lingering_effect` | C-09 | Lingering effect | `lingering_effect` | KEEP | KEEP | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-09 → SP-U01-08` | from Keep: no trigger; the disputed field sits at MANUAL as C-27, parent stays sound |
| `S2-life` | C-10 | Life | `life` | KEEP | KEEP | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-10 → SP-U02-03` | from Keep: no trigger; one reducible total |
| `S2-opponent` | C-11 | Opponent | `opponent` | KEEP | MANUAL | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-11 → SP-U01-12` | from ManualReview: ParentChildBlend + MixedAbstractionLevel fired; O-ROLE / O-ACTORS promotion is score-gated at the seam |
| `S2-announcement` | C-12 | Announcement | `announcement` | KEEP | KEEP | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-12 → SP-U01-04` | from Keep: ParentChildBlend tested and cleared; the three shapes are values, not sub-kinds |
| `S2-opponent_order` | C-13 | Opponent order | `opponent_order` | KEEP | KEEP | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-13 → SP-U01-13` | from Keep: no trigger; one fixed walked sequence |
| `S2-preparation_multi_turn_act` | C-14 | Preparation (multi-turn act) | `preparation_multi_turn_act` | KEEP | KEEP | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-14 → SP-U01-14` | from Keep: AliasOvermerge tested and cleared; disputed field sits at MANUAL as C-27 |
| `S2-cancellation` | C-15 | Cancellation | `cancellation` | KEEP | KEEP | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-15 → SP-U01-08` | from Keep: no trigger; one erasure, action-table evidence is grounding not a second role |
| `S2-win_condition` | C-16 | Win condition | `win_condition` | KEEP | KEEP | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-16 → SP-U01-18` | from Keep: no trigger; one terminator |
| `S2-solvable_battle` | C-17 | Solvable battle | `solvable_battle` | KEEP | MANUAL | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-17 → SP-U03-05` | from ManualReview: MultiRole + MultiOutcome fired (S-PROP vs S-DUTY) and ParentDistinctness vs C-26 is independently uncertain |
| `S2-restart` | C-18 | Restart | `restart` | KEEP | KEEP | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-18 → SP-U02-12` | from Keep: no trigger; one total return to opening state |
| `S2-the_visible` | C-19 | The visible | `the_visible` | KEEP | MANUAL | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-19 → SP-U01-19` | from ManualReview: MultiRole + MultiOutcome + MixedAbstractionLevel fired; V-COMPLETE / V-RESTRAIN promotion is score-gated at the seam |
| `S2-playthrough` | C-20 | Playthrough | `playthrough` | KEEP | KEEP | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-20 → SP-U01-02` | from Keep: no trigger; one run of three contests |
| `S2-no_drawing_point` | C-21 | No drawing point | `no_drawing_point` | KEEP | KEEP | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-21 → SP-U01-03` | from Keep: no trigger; one determinism claim stated as an absence |
| `S2-visual_material` | C-22 | Visual material | `visual_material` | KEEP | MANUAL | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-22 → SP-U01-21` | from ManualReview: MultiRole + SkillSurfaceSplit fired; M-SCREEN / M-ASSET promotion is score-gated at the seam |
| `S2-usage_terms` | C-23 | Usage terms | `usage_terms` | KEEP | KEEP | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-23 → SP-U07-01` | from Keep: ParentChildBlend tested and cleared; the licence kinds are values of one axis |
| `S2-origin_of_visual_material` | C-24 | Origin of visual material | `origin_of_visual_material` | KEEP | KEEP | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-24 → SP-U07-07` | from Keep: no trigger; one take-time record, three values of one axis |
| `S2-typeface` | C-25 | Typeface | `typeface` | KEEP | KEEP | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-25 → SP-U01-20` | from Keep: no trigger; one component, disputed property sits at MANUAL as C-28 |
| `S2-winning_ordering` | C-26 | Winning ordering | `winning_ordering` | KEEP | MANUAL | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-26 → SP-U05-05` | from ManualReview: step-1 soundness uncertain — may be a field of C-17, whose own boundary is also unsettled |
| `S2-remaining_count` | C-27 | Remaining count | `remaining_count` | KEEP | MANUAL | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-27 → SP-U03-11` | from ManualReview: step-1 soundness uncertain — may be a shared field of C-09 and C-14 |
| `S2-character_coverage` | C-28 | Character coverage | `character_coverage` | KEEP | MANUAL | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-28 → SP-U07-12` | from ManualReview: step-1 soundness uncertain — may be a property of C-25 |
| `S2-nothing_carries_between_battles` | C-29 | Nothing carries between battles | `nothing_carries_between_battles` | KEEP | MANUAL | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-29 → SP-U01-05` | from ManualReview: step-1 soundness uncertain — stated as a rule rather than a noun-named unit |

**Settlement audit.** 29 rendered verdicts in, 29 settled rows out. Every row carries exactly ONE pair, read off the fixed mapping rather than chosen: `fragmentationAction` ∈ {KEEP, SPLIT, COLLAPSE, DROP} and `Stage2Status` ∈ {KEEP, DROP, MANUAL, COLLAPSE}. **No candidate is left rendered-but-unsettled; none carries two pairs.** Settled pair distribution: **KEEP/KEEP × 20** (from Keep), **KEEP/MANUAL × 9** (from ManualReview). No row carries SPLIT, COLLAPSE or DROP this run, because no Split, Merge or Reject was rendered. **No row carries `Stage2Status` COLLAPSE.**

**Stopped at the settled status.** No verdict was re-decided. No Split sub-node was minted as a live registry node, no Merge collapse was executed, no dropped node was discarded, and no MANUAL was routed to a human — all of those are downstream of this skill.

**Finalized.** Written and closed before E10's consumer half began.

---

## Rosters

*Appended by E10 consumer half / E11 producer half: `roster_authoring_skill`, reading ONLY the finalized SettledFragmentationStatus above. Enumerates the OUTPUT SETS from the settled records and lists the preserve-only channel. The three sets are written out below as their own top-level sections so a downstream consumer can locate them **BY SECTION HEADING**.*

Three categories are catalogued, each into its own single index:

| output set | membership rule | members this run |
|---|---|---|
| **C1** | the survivors: every settled row whose `fragmentationAction` is KEEP, SPLIT or COLLAPSE **and** whose `Stage2Status` is KEEP | **20** |
| **ManualReviewSet** | every settled row whose `Stage2Status` is MANUAL | **9** |
| **ExistingIdentityReferenceSet** | the preserve-only RegistryCollapse references admitted at E1 — **no verdict, never enumerated from the settled records** | **0 (explicitly empty)** |

**Partition audit.** 20 + 9 = 29 = |C0|. Every settled row lands in exactly one of C1 and ManualReviewSet; none lands in both; none is left out. No row this run carries `Stage2Status` DROP, so no row is excluded from both sets. `ExistingIdentityReferenceSet` is disjoint from both by construction — it is not drawn from C0 and holds no verdict.

**Resolution audit.** Every row of every set below records **what** the member is (`FinalIdentityNAME`), **where** it lives (`Stage2CandidateID` addresses it inside this artifact; `ProvenanceLinkToStage1` addresses its ancestor inside the sealed Stage-1 artifact), and **the role it serves**. Each `ProvenanceLinkToStage1` was followed: it lands on a real, existing row of a real, existing section of the sealed Stage-1 artifact, whose `SourceProvenanceID` in turn lands on a real span of a real file under `_input/_document/`. **No dead rows.**

**Finalized.** Written and closed before E11's consumer half began.

---

## C1 Output Set (KEEP + SPLIT + MERGE survivors)

*The Stage-3-readable survivor set. **20 rows.** Every row carries the 9 codex-required fields plus the auxiliary reason. `fragmentationAction` KEEP / `Stage2Status` KEEP throughout, because every survivor this run came from a **Keep** verdict — no Split and no Merge was rendered, so the SPLIT and COLLAPSE arms of this set are empty this run. That is run data, not a fixed shape.*

| # | Stage2CandidateID | FinalIdentityNAME | NormalizedName | fragmentationAction | Stage2Status | derivedFromStage1CandidateID | fragmentedFrom | collapsedFrom | ProvenanceLinkToStage1 | role it serves |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `S2-battle` | Battle | `battle` | KEEP | KEEP | C-01 | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-01 → SP-U01-03` | The central closed unit everything else is scoped to |
| 2 | `S2-turn` | Turn | `turn` | KEEP | KEEP | C-02 | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-02 → SP-U02-06` | The interior span in which capacity is spent and acts resolve one at a time |
| 3 | `S2-turn_boundary` | Turn boundary | `turn_boundary` | KEEP | KEEP | C-03 | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-03 → SP-U02-06` | Where time breaks and the only place state is settled |
| 4 | `S2-resolution_order` | Resolution order | `resolution_order` | KEEP | KEEP | C-04 | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-04 → SP-U02-07` | The fixed five-step order that makes ties impossible |
| 5 | `S2-capacity` | Capacity | `capacity` | KEEP | KEEP | C-05 | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-05 → SP-U01-06` | The fixed amount spent each turn, returning and never accumulating |
| 6 | `S2-harm` | Harm | `harm` | KEEP | KEEP | C-07 | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-07 → SP-U01-08` | The floored subtraction the whole game is counted in |
| 7 | `S2-guard` | Guard | `guard` | KEEP | KEEP | C-08 | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-08 → SP-U01-08` | Absorbs harm arriving this turn in place of life; expires on a clock |
| 8 | `S2-lingering_effect` | Lingering effect | `lingering_effect` | KEEP | KEEP | C-09 | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-09 → SP-U01-08` | Acts once at each turn end, not stopped by guard, stacks in count |
| 9 | `S2-life` | Life | `life` | KEEP | KEEP | C-10 | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-10 → SP-U02-03` | What harm reduces and what reaching zero ends the battle on |
| 10 | `S2-announcement` | Announcement | `announcement` | KEEP | KEEP | C-12 | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-12 → SP-U01-04` | The act declared each turn's end and always performed |
| 11 | `S2-opponent_order` | Opponent order | `opponent_order` | KEEP | KEEP | C-13 | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-13 → SP-U01-13` | The fixed sequence the opponent walks, unchanged by the player |
| 12 | `S2-preparation_multi_turn_act` | Preparation (multi-turn act) | `preparation_multi_turn_act` | KEEP | KEEP | C-14 | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-14 → SP-U01-14` | An act fixing a number and a deadline at once |
| 13 | `S2-cancellation` | Cancellation | `cancellation` | KEEP | KEEP | C-15 | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-15 → SP-U01-08` | The one exception to the honoured announcement: the act is erased |
| 14 | `S2-win_condition` | Win condition | `win_condition` | KEEP | KEEP | C-16 | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-16 → SP-U01-18` | Opponent's life at zero wins, player's loses, no other way |
| 15 | `S2-restart` | Restart | `restart` | KEEP | KEEP | C-18 | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-18 → SP-U02-12` | What a loss returns the battle to, total and free |
| 16 | `S2-playthrough` | Playthrough | `playthrough` | KEEP | KEEP | C-20 | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-20 → SP-U01-02` | Three contests in sequence; the whole of one run |
| 17 | `S2-no_drawing_point` | No drawing point | `no_drawing_point` | KEEP | KEEP | C-21 | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-21 → SP-U01-03` | The ground every other guarantee rests on: same choices, same result |
| 18 | `S2-usage_terms` | Usage terms | `usage_terms` | KEEP | KEEP | C-23 | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-23 → SP-U07-01` | Known by kind, divided on three axes; unmarked is unusable |
| 19 | `S2-origin_of_visual_material` | Origin of visual material | `origin_of_visual_material` | KEEP | KEEP | C-24 | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-24 → SP-U07-07` | Made, received or generated; recorded at the moment of taking |
| 20 | `S2-typeface` | Typeface | `typeface` | KEEP | KEEP | C-25 | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-25 → SP-U01-20` | A part rather than a decoration; carries terms and a coverage condition |

**C1 = 20 rows.** Composition: 20 from KEEP, 0 from SPLIT, 0 from MERGE.

---

## ManualReviewSet (MANUAL)

*The Stage-3-readable held set. **9 rows.** Every row carries `fragmentationAction` **KEEP** / `Stage2Status` **MANUAL** — a ManualReview is never left without a fragmentationAction, and it is never a DROP. Five were held because promoting their fragments needs a score that does not exist yet; four were held because their own standing against a registered parent cannot be settled without one.*

| # | Stage2CandidateID | FinalIdentityNAME | NormalizedName | fragmentationAction | Stage2Status | derivedFromStage1CandidateID | fragmentedFrom | collapsedFrom | ProvenanceLinkToStage1 | what a human must settle |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `S2-action` | Action | `action` | KEEP | MANUAL | C-06 | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-06 → SP-U01-02` | Whether the chooseable unit (A-KIND) and the six named acts (A-ACTS) each promote to their own node |
| 2 | `S2-opponent` | Opponent | `opponent` | KEEP | MANUAL | C-11 | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-11 → SP-U01-12` | Whether the other-side role (O-ROLE) and the three named opponents (O-ACTORS) each promote to their own node |
| 3 | `S2-solvable_battle` | Solvable battle | `solvable_battle` | KEEP | MANUAL | C-17 | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-17 → SP-U03-05` | Whether the battle-property (S-PROP) and the maker duty (S-DUTY) separate, and how C-26 sits against them |
| 4 | `S2-the_visible` | The visible | `the_visible` | KEEP | MANUAL | C-19 | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-19 → SP-U01-19` | Whether completeness (V-COMPLETE) and restraint (V-RESTRAIN) are two identities or one |
| 5 | `S2-visual_material` | Visual material | `visual_material` | KEEP | MANUAL | C-22 | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-22 → SP-U01-21` | Whether the on-screen picture (M-SCREEN) and the sourced asset (M-ASSET) separate, given C-23 and C-24 already stand |
| 6 | `S2-winning_ordering` | Winning ordering | `winning_ordering` | KEEP | MANUAL | C-26 | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-26 → SP-U05-05` | Whether it is its own identity or a field of C-17 Solvable battle |
| 7 | `S2-remaining_count` | Remaining count | `remaining_count` | KEEP | MANUAL | C-27 | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-27 → SP-U03-11` | Whether it is its own identity or a shared field of C-09 and C-14 |
| 8 | `S2-character_coverage` | Character coverage | `character_coverage` | KEEP | MANUAL | C-28 | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-28 → SP-U07-12` | Whether it is its own identity or a property of C-25 Typeface |
| 9 | `S2-nothing_carries_between_battles` | Nothing carries between battles | `nothing_carries_between_battles` | KEEP | MANUAL | C-29 | (none — not a Split child) | (none — not a Merge survivor) | `stage1:20260808_071951 → ## C0 Roster (KEEP + MANUAL) → row C-29 → SP-U01-05` | Whether a rule stated as an absence registers as an identity |

**ManualReviewSet = 9 rows.** None was routed to a human here — routing is downstream of Stage 2.

---

## ExistingIdentityReferenceSet (preserve-only, no verdict)

*The preserve-only channel, admitted at E1 from the sealed Stage-1 `## RegistryCollapse` section and projected here as an artifact SECTION by `artifact_landing` (E12) — a projection, NOT a member edge. These references **never receive a fragmentation verdict**, are **NOT in C0**, and **never enter the verdict flow**. RegistryCollapse is **never** a Merge target.*

**EMPTY this run — 0 rows.**

This empty state is **RUN DATA, not an omission.** Stage 1 records the cause in its own bytes: the FROZEN `_identity` registry snapshot bound at Stage-1 admission held **zero** registered identities, so `reject-as-duplicate` was unreachable, no Stage-1 candidate settled to COLLAPSE, and there is no existing registry identity for anything to have been absorbed into. The section is therefore emitted as an **explicitly empty section** rather than omitted, and **no rows were fabricated to populate it.**

| Stage1CandidateID | existing registry identity referenced | ProvenanceLinkToStage1 | verdict |
|---|---|---|---|
| *(none)* | *(none)* | `stage1:20260808_071951 → ## RegistryCollapse → 0 rows` | *(not applicable — this channel carries no verdict)* |

A downstream consumer reading this section should read it as: **the set exists, it is empty, and its emptiness was carried forward deliberately.**

---

## ArtifactLanding

*Appended by E11 consumer half / E12 producer half: `artifact_landing_skill`, reading the finalized Rosters above. Produces and persists the ONE Stage-2 artifact to its addressable path, then reads it back and confirms it exists. This landing plus the E15 seal IS the assembly OUTCOME.*

**1. Work-product produced.** The ONE accumulating Stage-2 artifact — every section from InputAdmission through ExistingIdentityReferenceSet, appended in caller order E1→E11 by the edge callers into this same file. **No second artifact was written**, and the sealed Stage-1 artifact was not modified.

**2. Addressable path chosen — run scoping settled HERE, not from an input.** There is no runID input at Stage 2. Per the composite's Artifact naming rule, the **default codex validated-run convention** applies: a fresh per-run FOLDER holds the artifact under the FIXED canonical basename, with the folder carrying the run scope.

```text
C:\Users\jung\Desktop\demo_play_puzzle_battle_game\_artifact\stage2_identity_fragmentation_artifact.md
```

- basename: `stage2_identity_fragmentation_artifact.md` — **fixed**, never prefixed under this convention.
- run scope: the run folder `_artifact/` under the bound `runRoot`.
- the alternative convention (a `<YYYYMMDD_HHMMSS>_` prefix in a shared vault root) was **not** used, because this run lands into its own run folder. Only one of the two may carry the scope, and here it is the folder.

**3. Written to disk at that path.** Committed, not held transiently. Every section above was appended into this one file as its caller finalized.

**4. Read back and confirmed to exist.** The path was re-opened after writing and the file is present and readable at exactly the address above. Its presence is the evidence this run ran. It is **UNDER `runRoot`**; nothing was written to `C:\common_context` or to any location outside `runRoot`.

**5. No hidden failure.** The artifact was neither absent nor unreadable on read-back, so no re-production and no path fix was needed.

**6. Locatable and linkable.** The three Stage-3-readable output sets are top-level `##` sections whose headings contain exactly the tokens `C1`, `ManualReviewSet` and `ExistingIdentityReferenceSet`, so a downstream consumer locates each **BY SECTION HEADING** without parsing the body:

- heading token `C1` — the survivor-set section, at the heading line beginning `C1 Output Set (KEEP + SPLIT + MERGE survivors)`
- heading token `ManualReviewSet` — the held-set section, at the heading line beginning `ManualReviewSet (MANUAL)`
- heading token `ExistingIdentityReferenceSet` — the preserve-only section, at the heading line beginning `ExistingIdentityReferenceSet (preserve-only, no verdict)`

Each of the three token strings occurs in **exactly one** top-level heading line in this artifact, so locating a set by its heading token is unambiguous. (The three headings are referred to here by their leading text rather than reproduced as heading lines, so that this reference does not create a second matching heading and make the lookup ambiguous.)

**ExistingIdentityReferenceSet projected as an artifact SECTION** by this step — a projection of the preserve-only channel, not a member edge, and it carries no verdict.

**Finalized.** Written and closed before E12's consumer half began.

---

## LinkClosureCheck

*Appended by E12 consumer half / E13 producer half: `link_closure_check_skill`, reading the finalized ArtifactLanding above. Verifies link closure = **ZERO DANGLING** across the landed artifact and its references. Checks closure only — it defines no node's meaning and orders no step.*

**1. Every relation written as a directed source → target link.** The link set over the landed artifact:

| link kind | count | source → target |
|---|---|---|
| ancestry | 29 | Stage-2 settled row → its Stage-1 C0 roster row (`derivedFromStage1CandidateID`) |
| provenance | 29 | Stage-2 settled row → its Stage-1 `SourceProvenanceID` (`ProvenanceLinkToStage1`) |
| key binding | 29 | `Stage2CandidateID` → the settled row it addresses |
| verdict → settlement | 29 | FragmentationVerdicts row → SettledFragmentationStatus row |
| settlement → roster | 29 | settled row → its output-set row (20 → C1, 9 → ManualReviewSet) |
| parent → fragment | 10 | over-fused C0 candidate → its E6/E7 grain-and-bucket |
| preserve-only channel | 1 | ExistingIdentityReferenceSet section → Stage-1 `## RegistryCollapse` (0 rows) |
| **total** | **156** | |

**2. No dangling link — every link followed and confirmed to land on a node that exists.**

- **29/29 ancestry links resolve.** Every `derivedFromStage1CandidateID` (C-01 … C-29) was followed into the sealed Stage-1 artifact's `## C0 Roster (KEEP + MANUAL)` section and lands on a real, existing row.
- **29/29 provenance links resolve.** Every `ProvenanceLinkToStage1` was followed on all four of its parts: the artifact path exists; the section heading `## C0 Roster (KEEP + MANUAL)` is verbatim present; the row id is present in that section; and the cited `SourceProvenanceID` is present in that artifact's `## SourceProvenance` table, where it in turn names a real origin path and line range under `_input/_document/`.
- **The (row id, SourceProvenanceID) pairs were compared as SETS against the Stage-1 roster and are IDENTICAL** — 29 against 29, no pair invented, no pair drifted, no pair omitted.
- **29/29 key bindings resolve**; no `Stage2CandidateID` is referenced that has no row, and no row lacks a key.
- **The preserve-only link resolves**: the Stage-1 heading `## RegistryCollapse` is verbatim present and reports 0 rows, matching what this artifact carries. An empty target is a resolved target, not a dangling one.

**3. No orphan node.** Every one of the 29 settled rows is reached from InputAdmission through StableKeys, ProvenanceAttachment, FragmentationVerdicts and SettledFragmentationStatus, and each is reached again from exactly one output-set section. Every one of the 10 fragments is reached from its parent. No node points at nothing while nothing points at it.

**4. Transitive reachability composes.** The path `InputAdmission → StableKeys → ProvenanceAttachment → FragmentationVerdicts → SettledFragmentationStatus → {C1 | ManualReviewSet}` is followable end to end for all 29 candidates, and each row's provenance path composes outward: `Stage-2 row → Stage-1 roster row → Stage-1 SourceProvenanceID → origin file and line range`. A node reachable through intermediates is reachable from the whole.

**5. One connected structure.** The artifact traverses end to end as a single structure, not fragments.

**LINK CLOSURE: ZERO DANGLING. 156/156 links resolve. 0 orphans. Closure holds.**

**Finalized.** Written and closed before E13's consumer half began.

---

## InterlockCheck

*Appended by E13 consumer half / E14 producer half: `interlock_check_skill`, reading the finalized LinkClosureCheck above. Checks the parts against **EACH OTHER** — verdict ↔ action ↔ status pairing consistency, and that provenance resolves. This is the relational check a per-part check cannot reach.*

**1. The whole set enumerated.** Pieces: the 16 member outputs recorded as this artifact's sections. Connections: the 15 producer→consumer handoffs E1..E15, plus the field-level couplings between the verdict layer, the settlement layer and the roster layer. Every piece and every connection was walked — not a sample.

**2. Every output consumed.** `derivedFromStage1CandidateID` (E1) is consumed by every settled row and by the roster rows. `Stage2CandidateID` / `NormalizedName` (E2) are consumed by settlement and by both output sets. The RequiredForm (E3) is consumed by the Contract (E4) and by this walk. The Contract (E4) is consumed by the E15 conformance walk. `ProvenanceLinkToStage1` (E5) is consumed by every settled row, both output sets, and the link-closure check. The E6/E7 grains and buckets are consumed by E8's relationship map and by E9's per-fragment evaluation. `FinalIdentityNAME` and the verdict (E9) are consumed by E10; `FragmentationDecisionReason` (E9) is consumed by the settled rows. The settled pairs and the two travel-along fields (E10) are consumed by E11's enumeration. The rosters (E11) are consumed by E12's landing. **No ORPHAN output.**

**3. Every input sourced.** Every consumer's input traces to a prior producer's finalized output, or to the one external input admitted at E1. **No ORPHAN input.** In particular no field in this artifact originates from a re-read of the `_input` corpus or of the `_identity` snapshot — neither was opened as a Stage-2 input.

**4. Both ends agree — the verdict ↔ action ↔ status interlock.** Each of the 29 rows was checked by re-deriving the expected pair from its rendered verdict through the FIXED mapping and comparing it against the pair actually stamped:

| rendered verdict | rows | expected pair | pair actually stamped | agree? |
|---|---|---|---|---|
| Keep | 20 | KEEP / KEEP | KEEP / KEEP | yes |
| Split | 0 | SPLIT / KEEP | — | vacuously |
| Merge | 0 | COLLAPSE / KEEP | — | vacuously |
| Reject | 0 | DROP / DROP | — | vacuously |
| ManualReview | 9 | KEEP / MANUAL | KEEP / MANUAL | yes |

**ALL 29 ROWS CONSISTENT — no row's stamped pair disagrees with its rendered verdict.** Additional pairing facts confirmed: no candidate carries two verdicts and no candidate carries none (29 verdicts over 29 candidates, no duplicate key); no row carries `Stage2Status` **COLLAPSE**; **no `Merge → Stage2Status COLLAPSE` pairing exists anywhere**; no ManualReview row is left without a `fragmentationAction` (all 9 carry KEEP); `fragmentedFrom` and `collapsedFrom` are present and non-blank on all 29 rows, each carrying the explicit none-marker that the empty SplitSet and empty MergeSet make correct.

**5. Every reference resolved.** All 156 links were re-resolved at E13 with zero dangling. No reference points at a piece absent from the set (**no DANGLING break**) and none at a thing that does not exist (**no PHANTOM break**). Specifically: the `ExistingIdentityReferenceSet` section references a Stage-1 section that exists and is genuinely empty — an empty referent, not a phantom one.

**6. Cross-set interlock.** C1 (20) and ManualReviewSet (9) were checked against C0 (29) as sets: their union is exactly C0, their intersection is empty, every member appears exactly once, and every C1 row carries `Stage2Status` KEEP while every ManualReviewSet row carries KEEP / MANUAL. **EXACT PARTITION.** `ExistingIdentityReferenceSet` is disjoint from both and carries no verdict — the preserve-only channel and the verdict flow never touch.

**7. Report: THE STRUCTURE INTERLOCKS CLEANLY.** No orphan, no dangling, no phantom, no both-ends mismatch. Nothing was waved through.

**Finalized.** Written and closed before E14's consumer half began.

---

## ConformanceCheck

*Appended by E14 consumer half / E15 producer half: `conformance_check_skill`. Walks **EVERY** obligation the Contract (E4) states against the **LANDED** artifact at its addressable path — not against intentions and not against a draft. Gates on the **9 codex-required fields ONLY**; explicitly **NOT hard-gated on the auxiliary `FragmentationDecisionReason`.*

### Pre-gate repairs (recorded, not hidden)

The walk over the landed bytes surfaced **two real non-conformances**, both introduced by this run's own earlier callers and both repaired by the producing caller **before** this gate rendered any verdict. They are recorded here rather than quietly fixed:

1. **O8 breached by its own statement.** The Contract section had enumerated the three forbidden tokens verbatim in order to prohibit them — which instantiated all three in the landed artifact and broke the very obligation it stated. Repaired: O8 now states the prohibition by DESCRIPTION rather than by quotation. Re-checked against the landed bytes: **all three tokens now occur 0 times.**
2. **O9's locate-by-heading made ambiguous.** The ArtifactLanding section had quoted the three output-set headings as heading-form lines, producing two matches per token and making "locate the set by its heading" ambiguous for a downstream consumer. Repaired: the reference now names each heading by its leading text instead of reproducing it. Re-checked: **each of the three tokens now occurs in exactly one top-level heading line.**

No verdict was rendered before these repairs, so nothing was hand-authored around a FAIL. Both repairs were re-verified against the landed file.

### The obligation walk

| # | obligation | result | evidence |
|---|---|---|---|
| **O1** | every C0 candidate carries EXACTLY ONE verdict | **CONFORMS** | 29 verdicts over 29 C0 candidates; no key rendered twice (0 duplicates), none left unrendered |
| **O2** | each verdict settles to EXACTLY ONE action/status pair via the FIXED mapping | **CONFORMS** | all 29 rows re-derived from verdict through the mapping and compared against the stamped pair: 0 mismatches. 20 × KEEP/KEEP, 9 × KEEP/MANUAL |
| **O3** | the **9 codex-required fields** present on every settled row | **CONFORMS** | `Stage2CandidateID`, `derivedFromStage1CandidateID`, `fragmentationAction`, `fragmentedFrom`, `collapsedFrom`, `FinalIdentityNAME`, `NormalizedName`, `ProvenanceLinkToStage1`, `Stage2Status` — all 9 present as columns on the settled table; all 29 rows uniform in width with **no blank cell**; `fragmentedFrom` and `collapsedFrom` carry an explicit none-marker on 29/29 rows rather than being left empty |
| **O4** | `FragmentationDecisionReason` present as AUXILIARY; conformance does NOT hard-gate on it | **CONFORMS** | present on all 29 settled rows and in the verdict table. **This gate did not test it as a pass condition** — had it been absent, this walk would still have gated on the 9 alone |
| **O5** | Stage-1 provenance UNBROKEN; `ProvenanceLinkToStage1` typed as an ancestry pointer, not generic evidence | **CONFORMS** | 29/29 ancestry ids and 29/29 four-part provenance pointers followed into the sealed Stage-1 artifact and resolved. The (row id, SourceProvenanceID) pair set was compared against the Stage-1 C0 roster's own pairs and is **IDENTICAL**. Every pointer names artifact + section heading + row id + SourceProvenanceID |
| **O6** | only C0 receives a verdict; RegistryCollapse preserved separately with NO verdict | **CONFORMS** | the verdict flow was fed only the 29 C0 rows; `ExistingIdentityReferenceSet` is emitted on its own channel with no verdict column value, is disjoint from C1 and ManualReviewSet, and the 10 Stage-1 DROP rows were never adjudicated |
| **O7** | Merge = MergeSet ONLY; RegistryCollapse never a Merge target; `Merge → Stage2Status COLLAPSE` never written | **CONFORMS** | 0 Merge verdicts rendered (all five same-parent pairs fail the five-axis conjunction); no row carries `Stage2Status` COLLAPSE; the only two occurrences of that string in the artifact are the statements that it is never emitted |
| **O8** | the three forbidden tokens appear nowhere | **CONFORMS** *(after repair 1)* | re-grepped over the landed bytes: **0 occurrences each** |
| **O9** | C1 / ManualReviewSet / ExistingIdentityReferenceSet emitted under locatable top-level headings; an EMPTY set emitted as an explicitly empty section, never omitted, never fabricated | **CONFORMS** *(after repair 2)* | three top-level headings present, each token matching **exactly one** heading line; `ExistingIdentityReferenceSet` is present and explicitly empty with 0 fabricated rows |
| **O10** | score-free Fork-B triage held; the 4 guards applied | **CONFORMS** | no FC / IC / theta value appears anywhere in the artifact and none was injected; 5 score-gated promotions deferred to ManualReview at the named seam (guard 1); no HardReject fired so no Reject was softened or forced (guard 2); the five-axis conjunction tested on all 5 same-parent pairs, none qualifying (guard 3); 9 ambiguous candidates rendered ManualReview and **not one silent KEEP** (guard 4) |
| **O11** | zero dangling (E13) and consistent interlock (E14) | **CONFORMS** | 156/156 links resolve, 0 orphans; interlock reports no orphan, dangling, phantom or mismatch; C1 ⊎ ManualReviewSet = C0 exactly |
| **scope** | Stage 2 ONLY — no Stage 3/4/5 work bundled | **CONFORMS** | no chain ordering, no skill-surface diagnosis, no ledger append, no seed packet. No Split sub-node minted, no Merge collapse executed, no MANUAL routed to a human |
| **landing** | all outputs UNDER `runRoot`; nothing written to the clean machinery vault | **CONFORMS** | the one artifact is at `C:\Users\jung\Desktop\demo_play_puzzle_battle_game\_artifact\stage2_identity_fragmentation_artifact.md`; nothing was written to `C:\common_context` or outside `runRoot`; the sealed Stage-1 artifact was not re-opened for writing |
| **run-agnostic** | no cardinality fixed in advance | **CONFORMS** | 29 / 25 / 4 / 0 were **read off** the Stage-1 artifact's sections; 20 / 9 / 0 / 0 / 0 were **counted off** the rendered verdicts. No count was assumed and none is stated as a rule |

**Every obligation was walked. Nothing was waved through, excused, or rounded to "good enough". Two real non-conformances were found, named, repaired by their producing caller before the verdict, and re-verified.**

```text
CONFORMANCE VERDICT: PASS
  gated on: the 9 codex-required fields (NOT hard-gated on auxiliary FragmentationDecisionReason)
  obligations walked: 14 of 14
  conforming: 14    non-conforming at verdict time: 0
```

**Finalized.** Written and closed; read by the E15 gate before it decided whether to proceed.

---

## VerifiedRunRecord

*Appended by E15 consumer half (`sync_edge_conformance_check_to_verified_record_invocation_skill`), consumer: `verified_record_skill`. **This section exists ONLY because conformance is PASS.** The finalize-then-read held unconditionally — the gate read the finalized verdict before deciding — but this invocation was CONDITIONAL on that verdict being PASS. Had it been FAIL, this section would be absent, no verified record would exist, and the run would have left only a failure record under `runRoot`.*

**The skill-use event recorded.** One use of `stage_2_identity_fragmentation_skill` over the sealed Stage-1 output candidate set of the `demo_play_puzzle_battle_game` vault, run as ONE owning context in TOTALLY-ORDERED LINEAR SERIAL through the 15 sync edge callers E1..E15 — no parallelism, no loop, no branch, no fan-out, no conditional merge, no wait-for-all join. Each caller enforced `finalize_then_read_before_proceed` over the ONE accumulating artifact: no consumer began before its producer's section was fully written, closed, and read.

**The outcome, named by kind.** ONE Stage-2 identity fragmentation artifact, landed and sealed:

```text
C:\Users\jung\Desktop\demo_play_puzzle_battle_game\_artifact\stage2_identity_fragmentation_artifact.md
```

**The claim, grounded and verified.** The claim — *"every C0 candidate carries exactly one fragmentation verdict, settled to exactly one action/status pair, with Stage-1 provenance unbroken and the Stage-3-readable output sets emitted"* — is grounded by the landed artifact itself (the checkable pointer above) and verified by the E13 link-closure walk, the E14 interlock walk and the E15 obligation walk, each run **against the landed bytes**. The named outcome and the grounded-and-verified claim converge into this one record.

**The 8 PASS criteria, each confirmed:**

1. Only C0 candidates received a fragmentation verdict. ✔
2. RegistryCollapse preserved separately as `ExistingIdentityReferenceSet`, explicitly empty, no rows fabricated. ✔
3. Each candidate carries exactly one verdict — 29 over 29. ✔
4. Each verdict settles to exactly one action/status pair per the fixed mapping — 0 mismatches. ✔
5. Merge = MergeSet only; MergeSet empty this run; RegistryCollapse never a Merge target. ✔
6. Stage-1 provenance unbroken — 29/29 ancestry ids and 29/29 provenance pointers resolve, pair set identical to Stage-1's own. ✔
7. C1 / ManualReviewSet / ExistingIdentityReferenceSet clearly emitted and locatable by heading token. ✔
8. `conformance_check` PASS on the 9 required fields, THEN this record written. ✔

**Run outcome:**

| quantity | value (read off this run, not assumed) |
|---|---|
| C0 admitted | 29 (25 KEEP + 4 MANUAL from Stage 1) |
| verdicts rendered | 29 — Keep 20, Split 0, Merge 0, Reject 0, ManualReview 9 |
| C1 (survivor set) | 20 |
| ManualReviewSet | 9 |
| ExistingIdentityReferenceSet | 0 (explicitly empty) |
| links resolving | 156 / 156, zero dangling |

**SEAL: PASS.** This artifact is sealed. Stage 3 reads ONLY this one file.

---

*End of Stage-2 artifact. Terminal sink reached at E15.*
