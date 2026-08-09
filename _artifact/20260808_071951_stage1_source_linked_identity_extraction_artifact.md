# Stage 1 — Source-Linked Identity Extraction Artifact

- **artifact**: `_artifact/20260808_071951_stage1_source_linked_identity_extraction_artifact.md`
- **runID**: `stage1_candidate_extraction_demo_play_puzzle_battle_game_20260808_071951`
- **runRoot (active vault root)**: `C:\Users\jung\Desktop\demo_play_puzzle_battle_game`
- **producing skill**: `stage_1_candidate_extraction_skill` (sealed composite; RUNTIME Step 0 + E1..E15, one per-candidate XOR at recognition, E14 PASS-only gate)
- **stage**: 1 of the `stage_1_to_5_identity_pipeline_skill` — consumed by Stage 2 as its sole input
- **created (Step 0, pre-create)**: 2026-08-08 07:19:51 — this ONE file was created with its full section skeleton before E1; every edge caller APPENDED its named section into THIS SAME file. No second artifact was written.

**Section skeleton (fixed at Step 0, filled in caller order):**
InputAdmission · RunID · SourceManifest · SourceIndex · SourceDocument · SourceUnit · SourceProvenance · SourceAlignment · RequiredForm · Contract · RequirementAtom · HarvestedCandidates · RecognitionResult · Grounding · Adjudication · SettledDispositions · IdentityCandidate · ManualItem · DropItem · AbsorbedByExistingIdentity · C0 Roster (KEEP + MANUAL) · RegistryCollapse · DropLog · counts · ArtifactLanding · ConformanceCheck · VerifiedRunRecord

---

## InputAdmission

*Appended by E1 (`sync_edge_input_admission_to_stable_key_construction_invocation_skill`), producer half: `input_admission_skill`. Classified and bound at the boundary; NOT persisted. Finalized before the runID mint was allowed to begin.*

Two supplied units were admitted at the composite boundary. Both are caller-supplied interface inputs — neither is produced by any internal step, so neither carries a producer→consumer finalize-then-read obligation inward.

| # | supplied unit | kind | binding |
|---|---|---|---|
| 1 | `_input` document corpus — `C:\Users\jung\Desktop\demo_play_puzzle_battle_game\_input\_document`, 7 markdown documents (`.gitkeep` ignored, not a document) | caller-supplied interface input | bound into the input role as the present, whole corpus this run consumes to begin |
| 2 | FROZEN `_identity` registry SNAPSHOT — `C:\Users\jung\Desktop\demo_play_puzzle_battle_game\_identity` | caller-supplied interface input (harness / composite-local; NOT a member, NOT authored inside the composite) | bound as the frozen snapshot `candidate_adjudication` (5-B) resolves duplicate/collapse against |

```text
Admitted input: stage_1_candidate_extraction_skill consumes interface-input: _input document corpus (7 documents)
Admitted input: stage_1_candidate_extraction_skill consumes interface-input: FROZEN _identity registry snapshot (empty)
```

**State of the frozen `_identity` snapshot at run start.** The directory holds `.gitkeep` and nothing else — zero registered identities. That empty state IS the frozen snapshot for this run. Its consequence is fixed here and carried forward unchanged: **no candidate can COLLAPSE onto an existing registry identity, because there is no existing registry identity to collapse onto.** `RegistryCollapse` is therefore an empty section this run, recorded as empty rather than populated. The snapshot was read ONCE, at admission; it is not re-read later as if it had changed.

**Not done here** (correctly, per `input_admission_skill`): the input was not persisted, not judged for quality, and not verified for completeness. Admission authorizes the runID mint and nothing more.

**Finalized.** This InputAdmission section was fully written and closed before E1's consumer half was permitted to begin.

---

## RunID

*Appended by E1 consumer half / E2 producer half: `stable_key_construction_skill`. The runID is NOT an interface input — it is minted INTERNALLY here, from the finalized InputAdmission above. No externally supplied runID was accepted.*

```text
runID: stage1_candidate_extraction_demo_play_puzzle_battle_game_20260808_071951
```

The four construction rules applied in order, as one procedure:

1. **Meaningful descriptor.** The key names what the instance is — the Stage-1 candidate-extraction run over the `demo_play_puzzle_battle_game` vault at its mint instant. A reader recognizes the instance from the key alone. No arbitrary sequence number was assigned.
2. **Unique in scope.** Scope is this runRoot's `_artifact/` directory. No other Stage-1 run of this kind carries this key there: the directory held no prior Stage-1 artifact, and the `20260808_071951` component resolves the key to exactly one run even under repeat invocation.
3. **Fixed as a reference anchor.** The value above is immutable for the life of the binding. Every later section of this artifact, and Stage 2 downstream, points at this one string; it is never silently revised.
4. **Bound for lifecycle stability.** The key is the run's handle. `SourceManifest.runID`, the settled dispositions, the C0 roster, the ConformanceCheck and the VerifiedRunRecord all accumulate on this one key rather than scattering as the run moves from admission through sealing.

All four hold together in the single value.

**Finalized.** Fully written and closed; read by `source_structuring_skill` before the `_Source` body was begun.

---

## SourceManifest

*Appended by E2 consumer half: `source_structuring_skill`. `runID` read in from the finalized RunID section above. `sourceDocumentSha256` computed over each admitted document's actual bytes at admission — this is what makes later tamper/drift detection possible; performing that re-verification is out of scope for Stage 1.*

- **runID**: `stage1_candidate_extraction_demo_play_puzzle_battle_game_20260808_071951`
- **intake instant**: 2026-08-08 07:19:51
- **origin root**: `C:\Users\jung\Desktop\demo_play_puzzle_battle_game\_input\_document`
- **documents admitted**: 7 (`.gitkeep` is not a document and was not admitted)
- **hash algorithm**: SHA-256 over the file's bytes as admitted

| sourceID | file | bytes | lines | sourceDocumentSha256 |
|---|---|---|---|---|
| SD-01 | `the_game_this_corpus_describes_2026_08_07.md` | 6879 | 119 | `51ff53294b8321767f118323721ed03cffc10329a34a580ff739dd1918c9eac4` |
| SD-02 | `what_one_battle_is_and_when_it_ends_2026_08_07.md` | 4265 | 76 | `4c6feff12e3c6dd994e895a78c0a8d77e6ff158b934de16e832e826e5f460e0e` |
| SD-03 | `how_harm_is_settled_and_what_resists_it_2026_08_07.md` | 4870 | 77 | `2e5a8ae1ded5ee5448244ec4b10ac9b3123c39a8215bb97100f0ca115b49e9b3` |
| SD-04 | `what_the_opponent_announces_and_what_binds_it_2026_08_07.md` | 4064 | 66 | `00f8d6c3e15ad1d9666484fd5db0e7f4e8ac149024c78782786a879dd6ba1fbc` |
| SD-05 | `what_decides_the_outcome_and_what_a_solvable_fight_means_2026_08_07.md` | 3655 | 61 | `cff226b544b892eb17f261640498a0dc87a93dfea07ea860a7b545a44096692b` |
| SD-06 | `what_the_screen_must_carry_for_a_decision_to_be_possible_2026_08_07.md` | 3388 | 63 | `fcfdb58134208ae71f93b33896c90323536acd8af9e444286b23ce67c07c2a3a` |
| SD-07 | `visual_material_and_its_terms_reference_2026_08_07.md` | 5351 | 87 | `f1a502dcdf42c06dbb0ac100e47ecba4f3a37f29b025ef2662a3834eb8c014b8` |

Nothing entered the `_Source` body without a manifest entry above: only what is recorded here exists for the body. Corpus totals: 32472 bytes, 549 lines.

---

## SourceIndex

| sourceID | docType | resolvable link |
|---|---|---|
| SD-01 | design document — what stands on the rules (the game itself) | `_input/_document/the_game_this_corpus_describes_2026_08_07.md` |
| SD-02 | rules document — one battle and time inside it | `_input/_document/what_one_battle_is_and_when_it_ends_2026_08_07.md` |
| SD-03 | rules document — harm and what stands against it | `_input/_document/how_harm_is_settled_and_what_resists_it_2026_08_07.md` |
| SD-04 | rules document — the opponent's announcement and what binds it | `_input/_document/what_the_opponent_announces_and_what_binds_it_2026_08_07.md` |
| SD-05 | rules document — outcome, solvability, and loss | `_input/_document/what_decides_the_outcome_and_what_a_solvable_fight_means_2026_08_07.md` |
| SD-06 | rules document — what the screen must carry | `_input/_document/what_the_screen_must_carry_for_a_decision_to_be_possible_2026_08_07.md` |
| SD-07 | reference document — visual material and the terms attached to it (chooses nothing) | `_input/_document/visual_material_and_its_terms_reference_2026_08_07.md` |

Every source is findable by id.

---

## SourceDocument

The cleaned document copy for each origin is the readable preserved body that segmentation reads and that a later reader compares against. All seven origins are already clean UTF-8 markdown; no transformation was applied and none was needed, so each preserved copy is **byte-identical to its origin** and is identified by the `sourceDocumentSha256` recorded in SourceManifest above. Meaning was not altered, and nothing was normalized away.

| sourceID | preserved copy | identity of the copy | line count |
|---|---|---|---|
| SD-01 | byte-identical to origin | `sha256:51ff5329…9eac4` | 119 |
| SD-02 | byte-identical to origin | `sha256:4c6feff1…60e0e` | 76 |
| SD-03 | byte-identical to origin | `sha256:2e5a8ae1…9e9b3` | 77 |
| SD-04 | byte-identical to origin | `sha256:00f8d6c3…a1fbc` | 66 |
| SD-05 | byte-identical to origin | `sha256:cff226b5…92692b` | 61 |
| SD-06 | byte-identical to origin | `sha256:fcfdb581…c2a3a` | 63 |
| SD-07 | byte-identical to origin | `sha256:f1a502dc…14b8` | 87 |

---

## SourceUnit

Every span of every origin was cut into source units. **Segmentation cuts into grains; it never discards one.** The units' union reproduces each origin whole: per document the unit ranges tile `1..N` contiguously with no gap and no overlap, and the last unit of each document ends on that document's true final line (SD-01:119, SD-02:76, SD-03:77, SD-04:66, SD-05:61, SD-06:63, SD-07:87). Non-identity content is carried too and was not treated as droppable — the action table's rows and values, the five-step resolution order as an ordered list, the seven-item on-screen list, the licence-kind enumerations, the worked examples, the forbidden/must-not conditions, the framing paragraphs and the Sources blocks all sit inside units.

**Coverage test result: PASS.** From the units alone each origin's content is reconstructable; no part of any origin falls outside every unit. **103 source units** over 7 origins, 549 lines total.

| SourceUnitID | sourceID | lines | what the unit carries |
|---|---|---|---|
| U01-01 | SD-01 | 1-5 | Title and scope framing: this document settles what stands on the neighbouring documents' rules |
| U01-02 | SD-01 | 6-11 | What the game is: a turn-based contest chosen from a list of actions at the bottom of the screen |
| U01-03 | SD-01 | 12-19 | Runs wholly in the browser; same choices always produce the same result; nothing to save |
| U01-04 | SD-01 | 20-23 | The opponent tells the player what it will do; situations seen coming and not stoppable |
| U01-05 | SD-01 | 24-27 | No reflexes, no luck, no growth, nothing carried between contests |
| U01-06 | SD-01 | 28-30 | The lamp is capacity made visible; removing the image would leave the rule unchanged |
| U01-07 | SD-01 | 31-35 | Six actions, each answering a different question; all six must exist |
| U01-08 | SD-01 | 36-44 | The action table: Cut/Hold/Pierce/Rot/Rattle/Mend with brightness cost and effect |
| U01-09 | SD-01 | 45-47 | Brightness is 3 each turn; one cost-2 and one cost-1, or three cost-1s, never two cost-2s |
| U01-10 | SD-01 | 48-58 | Each action judged against Cut; when Pierce, Rot, Rattle and Mend gain or lose |
| U01-11 | SD-01 | 59-64 | The list is a problem rather than a menu; six keeps the reading legible |
| U01-12 | SD-01 | 65-70 | Three opponents, each hard along a different axis, not by more life or harder blows |
| U01-13 | SD-01 | 71-74 | The one that repeats: a short order walked over and over; asks when Hold is a gain |
| U01-14 | SD-01 | 75-79 | The one that winds up: prepares across three turns; asks when Rattle is used |
| U01-15 | SD-01 | 80-83 | The one that wraps itself: places guard on itself; asks which of Pierce and Rot is right |
| U01-16 | SD-01 | 84-86 | All three walk their order and do not change it based on what the player did |
| U01-17 | SD-01 | 87-93 | One playthrough is three contests in sequence, no branching, fixed order |
| U01-18 | SD-01 | 94-99 | Nothing carries between contests; winning the third ends it; no score or record is kept |
| U01-19 | SD-01 | 100-104 | A dark ground with one warm lamp; information given entirely in numbers and letters |
| U01-20 | SD-01 | 105-109 | Typeface and spacing set the impression; numerals must be distinguishable |
| U01-21 | SD-01 | 110-112 | Pictures make actions and states distinguishable at a glance and no further |
| U01-22 | SD-01 | 113-116 | Values changing must be seen; no information rides on sound |
| U01-23 | SD-01 | 117-119 | Sources: settles the design of this game and rests on no external source |
| U02-01 | SD-02 | 1-5 | Title and scope: treats one battle; what lies outside a battle is not decided here |
| U02-02 | SD-02 | 6-12 | One battle starts when two sides face each other and ends when one side can no longer act; a closed unit |
| U02-03 | SD-02 | 13-15 | Fixed when it opens (life, actions, opponent order, win condition); remaining when it closes (won or lost, turns taken) |
| U02-04 | SD-02 | 16-21 | Nothing enters partway through and no intermediate state leaks out |
| U02-05 | SD-02 | 22-26 | Guard, lingering effects and unspent capacity do not remain; the next battle starts from its own fixed state |
| U02-06 | SD-02 | 27-33 | A turn boundary is where time breaks and it is the only place state is settled |
| U02-07 | SD-02 | 34-43 | The fixed five-step order: player acts, opponent performs, lingering effects act, one-turn things expire, opponent announces |
| U02-08 | SD-02 | 44-51 | Two placements settled deliberately: lingering effects after the opponent, expiry before the next announcement |
| U02-09 | SD-02 | 52-56 | Worked through: one turn of the second opponent, step by step |
| U02-10 | SD-02 | 57-62 | The player spends a fixed capacity each turn and may act more than once; actions resolve one at a time |
| U02-11 | SD-02 | 63-69 | Capacity returns to the same amount and does not accumulate; a turn may be ended with capacity unspent |
| U02-12 | SD-02 | 70-73 | An action already resolved cannot be taken back; a mistake is recovered only by restarting the battle |
| U02-13 | SD-02 | 74-76 | Sources: settles the rules of this game and rests on no external source |
| U03-01 | SD-03 | 1-5 | Title and scope: treats one side doing harm to the other and the things that reduce it |
| U03-02 | SD-03 | 6-11 | Harm is the declared value less the value standing against it and it never falls below zero |
| U03-03 | SD-03 | 12-17 | Worked through: 6 against guard 5 lands 1; 6 against guard 8 lands 0; 4 not measured lands 4 |
| U03-04 | SD-03 | 18-23 | There is no chance at any point; no drawing point is created |
| U03-05 | SD-03 | 24-28 | The same state with the same choices in the same order always produces the same result |
| U03-06 | SD-03 | 29-33 | At zero or below a side can no longer act; both sides reaching zero is settled by fixed resolution order |
| U03-07 | SD-03 | 34-40 | Guard absorbs harm arriving this turn in place of life and is gone entirely when the next turn begins |
| U03-08 | SD-03 | 41-46 | Worked through: guard against smaller and larger incoming values; guard raised twice adds |
| U03-09 | SD-03 | 47-50 | Guard differs from life: life once reduced stays reduced, guard expires on a clock rather than on use |
| U03-10 | SD-03 | 51-54 | Some harm is not measured against guard at all and goes straight to life |
| U03-11 | SD-03 | 55-60 | A lingering effect carries a remaining count, acts once at each turn end, and does not act on the turn it is placed |
| U03-12 | SD-03 | 61-66 | Guard does not stop a lingering effect; against a self-guarding opponent the arithmetic reverses |
| U03-13 | SD-03 | 67-72 | Placing the same lingering effect again adds to the remaining count; stacking buys turns, not force |
| U03-14 | SD-03 | 73-74 | A lingering effect bringing a side to zero ends the battle, not distinguished from having struck |
| U03-15 | SD-03 | 75-77 | Sources: settles the rules of this game and rests on no external source |
| U04-01 | SD-04 | 1-6 | Title and scope: treats the opponent declaring what it will do and the cases where it does not come to pass |
| U04-02 | SD-04 | 7-13 | At the end of each turn the opponent declares one act for the next turn and what is declared is always performed |
| U04-03 | SD-04 | 14-16 | An announcement carries what it does, how much, and how many turns away; the exact number, not a category |
| U04-04 | SD-04 | 17-21 | Three announcement shapes: strikes for 6, raises 4 guard on itself, prepares three turns then strikes for 14 |
| U04-05 | SD-04 | 22-26 | While preparing a multi-turn act the opponent does nothing else and the remaining count is visible decreasing |
| U04-06 | SD-04 | 27-34 | The announcement is honoured but an action exists that erases it; a cancelled act is gone, not deferred |
| U04-07 | SD-04 | 35-43 | Worked through: when cancelling a wind-up is worth its price and when cancelling small is a loss |
| U04-08 | SD-04 | 44-46 | A preparation cancelled midway vanishes whole; the count does not reset and resume |
| U04-09 | SD-04 | 47-53 | The opponent walks a fixed order and returns to the beginning; it does not choose by looking at the player's state |
| U04-10 | SD-04 | 54-59 | Opponents differ by their orders rather than by life totals or harm sizes; three problems, six actions |
| U04-11 | SD-04 | 60-63 | When an order completes a lap it walks the same order again, unchanged |
| U04-12 | SD-04 | 64-66 | Sources: settles the rules of this game and rests on no external source |
| U05-01 | SD-05 | 1-5 | Title and scope: treats the result of a battle, what solvable means, and what happens after a loss |
| U05-02 | SD-05 | 6-13 | Won when the opponent's life reaches zero and lost when the player's does; no other way; no score or record kept |
| U05-03 | SD-05 | 14-16 | There are no draws; fixed resolution order determines which side reached zero first |
| U05-04 | SD-05 | 17-19 | There is no fleeing; a battle begun is finished |
| U05-05 | SD-05 | 20-26 | A battle is solvable when at least one ordering of actions wins and the maker knows that ordering |
| U05-06 | SD-05 | 27-31 | No notion of balance; one binary check, settled permanently because nothing comes out differently later |
| U05-07 | SD-05 | 32-36 | Two or more winning orderings are permitted; an unsolvable battle is undetectable by the player |
| U05-08 | SD-05 | 37-42 | The obligation in practice: the ordering is actually walked and written down with life totals at each step |
| U05-09 | SD-05 | 43-48 | A loss returns that battle to its opening state and nothing from before remains |
| U05-10 | SD-05 | 49-53 | Nothing is lost on the way back; a replay begins with knowledge the previous attempt lacked |
| U05-11 | SD-05 | 54-58 | There is no returning to a point inside a battle; a mid-battle save would permit testing one turn at a time |
| U05-12 | SD-05 | 59-61 | Sources: settles the rules of this game and rests on no external source |
| U06-01 | SD-06 | 1-5 | Title and scope: treats what must be on screen and what the visible is allowed to say |
| U06-02 | SD-06 | 6-11 | Every value the player's count needs must be visible at once, with none missing |
| U06-03 | SD-06 | 12-20 | The list that may not be missing: life, guard, lingering effects and counts, capacity, next act, turns away, actions |
| U06-04 | SD-06 | 21-26 | Each must be shown as an exact number rather than as a proportion |
| U06-05 | SD-06 | 27-29 | Hiding any of them makes the problem unavailable rather than harder |
| U06-06 | SD-06 | 30-33 | The moment a value changes must be visible as a change; no information rides on sound or animation |
| U06-07 | SD-06 | 34-38 | What is absent must be shown too; zero is a value rather than a reason to draw nothing |
| U06-08 | SD-06 | 39-45 | What is shown conveys only what the rules already settled and must not introduce anything they do not say |
| U06-09 | SD-06 | 46-53 | It may not say an impression the rules did not settle; there are no hidden variables |
| U06-10 | SD-06 | 54-56 | Pictures carry identity and not magnitude, one icon each |
| U06-11 | SD-06 | 57-60 | When the picture and the number disagree the number is right and the picture is what gets fixed |
| U06-12 | SD-06 | 61-63 | Sources: settles the rules of this game and rests on no external source |
| U07-01 | SD-07 | 1-6 | Title and scope: treats where visual material comes from, what terms attach to it, and what drawing letters requires |
| U07-02 | SD-07 | 7-12 | Terms are known by kind rather than by name; three axes divide them |
| U07-03 | SD-07 | 13-19 | Carrying no obligation: rights released into the commons, marked CC0, Public Domain, Unlicense |
| U07-04 | SD-07 | 20-24 | Requiring a name: free to use provided maker and source are credited, marked CC BY, MIT, Apache-2.0 |
| U07-05 | SD-07 | 25-28 | Pulling in what it is combined with: CC BY-SA and the GPL family pass their terms to the whole work |
| U07-06 | SD-07 | 29-32 | Requiring payment: not usable free, or free only within limits; the common trap is scope rather than price |
| U07-07 | SD-07 | 33-36 | Carrying no marking: not material without terms but material whose terms are unknown, to be treated as unusable |
| U07-08 | SD-07 | 37-42 | Visual material is made, received, or generated, and all three have an origin and carry terms |
| U07-09 | SD-07 | 43-50 | Received from a published collection: the marking on the file governs, so checking runs per file rather than per site |
| U07-10 | SD-07 | 51-54 | Generated with a tool: the tool and what was given to obtain the output form the origin |
| U07-11 | SD-07 | 55-58 | The origin is recorded at the moment of taking and cannot be reconstructed at any later one |
| U07-12 | SD-07 | 59-65 | A typeface is a part rather than a decoration and carries one condition images do not |
| U07-13 | SD-07 | 66-71 | A typeface draws only the letters it holds; Hangul requires a great many; confirming coverage means looking |
| U07-14 | SD-07 | 72-77 | Typefaces carry their own terms (SIL OFL); bundling requires separately confirming the terms allow it |
| U07-15 | SD-07 | 78-81 | Numerals being distinguishable governs the choice ahead of appearance |
| U07-16 | SD-07 | 82-87 | Sources: summarises properties common to widely used public licences; site names are examples, not a choice |

---

## SourceProvenance

Provenance is **per-unit and total** — there is no unit whose origin cannot be named. Each row records the origin path the unit came from, the exact line range within that origin, and a content hash of the unit's own bytes (its origin's hash is in SourceManifest). The `SourceProvenanceID` values below are what every candidate row's fourth source-link field points back into, and what `conformance_check` traces at E14.

| SourceProvenanceID | SourceUnitID | origin path | line range | unit content hash |
|---|---|---|---|---|
| SP-U01-01 | U01-01 | `_input/_document/the_game_this_corpus_describes_2026_08_07.md` | 1-5 | `sha256:e2aaa5f9e5aab2e1` |
| SP-U01-02 | U01-02 | `_input/_document/the_game_this_corpus_describes_2026_08_07.md` | 6-11 | `sha256:0715f853d4f183ff` |
| SP-U01-03 | U01-03 | `_input/_document/the_game_this_corpus_describes_2026_08_07.md` | 12-19 | `sha256:038437598d439165` |
| SP-U01-04 | U01-04 | `_input/_document/the_game_this_corpus_describes_2026_08_07.md` | 20-23 | `sha256:2d83eccdef58988f` |
| SP-U01-05 | U01-05 | `_input/_document/the_game_this_corpus_describes_2026_08_07.md` | 24-27 | `sha256:60d9afd725d4f856` |
| SP-U01-06 | U01-06 | `_input/_document/the_game_this_corpus_describes_2026_08_07.md` | 28-30 | `sha256:c698dccf87652602` |
| SP-U01-07 | U01-07 | `_input/_document/the_game_this_corpus_describes_2026_08_07.md` | 31-35 | `sha256:238ef4e5d4fd610d` |
| SP-U01-08 | U01-08 | `_input/_document/the_game_this_corpus_describes_2026_08_07.md` | 36-44 | `sha256:72f334ddd0555155` |
| SP-U01-09 | U01-09 | `_input/_document/the_game_this_corpus_describes_2026_08_07.md` | 45-47 | `sha256:9651b614e81f086f` |
| SP-U01-10 | U01-10 | `_input/_document/the_game_this_corpus_describes_2026_08_07.md` | 48-58 | `sha256:188ac110e18666fd` |
| SP-U01-11 | U01-11 | `_input/_document/the_game_this_corpus_describes_2026_08_07.md` | 59-64 | `sha256:a3c6ac0d258d8e59` |
| SP-U01-12 | U01-12 | `_input/_document/the_game_this_corpus_describes_2026_08_07.md` | 65-70 | `sha256:59f7b6d3c90f83bd` |
| SP-U01-13 | U01-13 | `_input/_document/the_game_this_corpus_describes_2026_08_07.md` | 71-74 | `sha256:7b1deb690f294d3b` |
| SP-U01-14 | U01-14 | `_input/_document/the_game_this_corpus_describes_2026_08_07.md` | 75-79 | `sha256:3a328984705f4c38` |
| SP-U01-15 | U01-15 | `_input/_document/the_game_this_corpus_describes_2026_08_07.md` | 80-83 | `sha256:aeb10653f5bcc12c` |
| SP-U01-16 | U01-16 | `_input/_document/the_game_this_corpus_describes_2026_08_07.md` | 84-86 | `sha256:b73038e6522a48ce` |
| SP-U01-17 | U01-17 | `_input/_document/the_game_this_corpus_describes_2026_08_07.md` | 87-93 | `sha256:3b57db622ea5bd28` |
| SP-U01-18 | U01-18 | `_input/_document/the_game_this_corpus_describes_2026_08_07.md` | 94-99 | `sha256:5c643e4ef23a2a81` |
| SP-U01-19 | U01-19 | `_input/_document/the_game_this_corpus_describes_2026_08_07.md` | 100-104 | `sha256:a6e52e08aa7cfb68` |
| SP-U01-20 | U01-20 | `_input/_document/the_game_this_corpus_describes_2026_08_07.md` | 105-109 | `sha256:7f2efcf925fdc343` |
| SP-U01-21 | U01-21 | `_input/_document/the_game_this_corpus_describes_2026_08_07.md` | 110-112 | `sha256:aeca50522160526f` |
| SP-U01-22 | U01-22 | `_input/_document/the_game_this_corpus_describes_2026_08_07.md` | 113-116 | `sha256:80f82a207ffa4bcf` |
| SP-U01-23 | U01-23 | `_input/_document/the_game_this_corpus_describes_2026_08_07.md` | 117-119 | `sha256:67c8b1c104ca728f` |
| SP-U02-01 | U02-01 | `_input/_document/what_one_battle_is_and_when_it_ends_2026_08_07.md` | 1-5 | `sha256:03a5e74411bb4dce` |
| SP-U02-02 | U02-02 | `_input/_document/what_one_battle_is_and_when_it_ends_2026_08_07.md` | 6-12 | `sha256:d395804f609ce99d` |
| SP-U02-03 | U02-03 | `_input/_document/what_one_battle_is_and_when_it_ends_2026_08_07.md` | 13-15 | `sha256:973f6e6b784a648b` |
| SP-U02-04 | U02-04 | `_input/_document/what_one_battle_is_and_when_it_ends_2026_08_07.md` | 16-21 | `sha256:8e19efc93f569312` |
| SP-U02-05 | U02-05 | `_input/_document/what_one_battle_is_and_when_it_ends_2026_08_07.md` | 22-26 | `sha256:0831f5172afbd214` |
| SP-U02-06 | U02-06 | `_input/_document/what_one_battle_is_and_when_it_ends_2026_08_07.md` | 27-33 | `sha256:03da4f76880149fa` |
| SP-U02-07 | U02-07 | `_input/_document/what_one_battle_is_and_when_it_ends_2026_08_07.md` | 34-43 | `sha256:cb086e5c21e54f02` |
| SP-U02-08 | U02-08 | `_input/_document/what_one_battle_is_and_when_it_ends_2026_08_07.md` | 44-51 | `sha256:f004a0dde70a3471` |
| SP-U02-09 | U02-09 | `_input/_document/what_one_battle_is_and_when_it_ends_2026_08_07.md` | 52-56 | `sha256:cadf56882862f4f5` |
| SP-U02-10 | U02-10 | `_input/_document/what_one_battle_is_and_when_it_ends_2026_08_07.md` | 57-62 | `sha256:012fb3b1dd1483a3` |
| SP-U02-11 | U02-11 | `_input/_document/what_one_battle_is_and_when_it_ends_2026_08_07.md` | 63-69 | `sha256:91dea6b999b4c3fa` |
| SP-U02-12 | U02-12 | `_input/_document/what_one_battle_is_and_when_it_ends_2026_08_07.md` | 70-73 | `sha256:56b432256f721c18` |
| SP-U02-13 | U02-13 | `_input/_document/what_one_battle_is_and_when_it_ends_2026_08_07.md` | 74-76 | `sha256:80a5ffddf8cc4667` |
| SP-U03-01 | U03-01 | `_input/_document/how_harm_is_settled_and_what_resists_it_2026_08_07.md` | 1-5 | `sha256:9694dbf77e8c0191` |
| SP-U03-02 | U03-02 | `_input/_document/how_harm_is_settled_and_what_resists_it_2026_08_07.md` | 6-11 | `sha256:34352d49f4054891` |
| SP-U03-03 | U03-03 | `_input/_document/how_harm_is_settled_and_what_resists_it_2026_08_07.md` | 12-17 | `sha256:71aade1ed542951e` |
| SP-U03-04 | U03-04 | `_input/_document/how_harm_is_settled_and_what_resists_it_2026_08_07.md` | 18-23 | `sha256:cb0527060607559d` |
| SP-U03-05 | U03-05 | `_input/_document/how_harm_is_settled_and_what_resists_it_2026_08_07.md` | 24-28 | `sha256:9c1ce2963ff4674a` |
| SP-U03-06 | U03-06 | `_input/_document/how_harm_is_settled_and_what_resists_it_2026_08_07.md` | 29-33 | `sha256:dacde8dd7fc5d4bc` |
| SP-U03-07 | U03-07 | `_input/_document/how_harm_is_settled_and_what_resists_it_2026_08_07.md` | 34-40 | `sha256:292d0b58d059448d` |
| SP-U03-08 | U03-08 | `_input/_document/how_harm_is_settled_and_what_resists_it_2026_08_07.md` | 41-46 | `sha256:af95b97844a3083f` |
| SP-U03-09 | U03-09 | `_input/_document/how_harm_is_settled_and_what_resists_it_2026_08_07.md` | 47-50 | `sha256:367cd545fc05ca8a` |
| SP-U03-10 | U03-10 | `_input/_document/how_harm_is_settled_and_what_resists_it_2026_08_07.md` | 51-54 | `sha256:98c897e2222d24f5` |
| SP-U03-11 | U03-11 | `_input/_document/how_harm_is_settled_and_what_resists_it_2026_08_07.md` | 55-60 | `sha256:812fa1947a3929ee` |
| SP-U03-12 | U03-12 | `_input/_document/how_harm_is_settled_and_what_resists_it_2026_08_07.md` | 61-66 | `sha256:82322493c6f5884f` |
| SP-U03-13 | U03-13 | `_input/_document/how_harm_is_settled_and_what_resists_it_2026_08_07.md` | 67-72 | `sha256:820342c7170d42c8` |
| SP-U03-14 | U03-14 | `_input/_document/how_harm_is_settled_and_what_resists_it_2026_08_07.md` | 73-74 | `sha256:304068d380931595` |
| SP-U03-15 | U03-15 | `_input/_document/how_harm_is_settled_and_what_resists_it_2026_08_07.md` | 75-77 | `sha256:80a5ffddf8cc4667` |
| SP-U04-01 | U04-01 | `_input/_document/what_the_opponent_announces_and_what_binds_it_2026_08_07.md` | 1-6 | `sha256:16585b3397c49dc5` |
| SP-U04-02 | U04-02 | `_input/_document/what_the_opponent_announces_and_what_binds_it_2026_08_07.md` | 7-13 | `sha256:3737c51f0dd9617c` |
| SP-U04-03 | U04-03 | `_input/_document/what_the_opponent_announces_and_what_binds_it_2026_08_07.md` | 14-16 | `sha256:840b08c7a30a3c5b` |
| SP-U04-04 | U04-04 | `_input/_document/what_the_opponent_announces_and_what_binds_it_2026_08_07.md` | 17-21 | `sha256:40351cb532bb514e` |
| SP-U04-05 | U04-05 | `_input/_document/what_the_opponent_announces_and_what_binds_it_2026_08_07.md` | 22-26 | `sha256:6734e04cfe073bba` |
| SP-U04-06 | U04-06 | `_input/_document/what_the_opponent_announces_and_what_binds_it_2026_08_07.md` | 27-34 | `sha256:63657130ae09a214` |
| SP-U04-07 | U04-07 | `_input/_document/what_the_opponent_announces_and_what_binds_it_2026_08_07.md` | 35-43 | `sha256:147bc66874daa40d` |
| SP-U04-08 | U04-08 | `_input/_document/what_the_opponent_announces_and_what_binds_it_2026_08_07.md` | 44-46 | `sha256:02a667fe089e03d0` |
| SP-U04-09 | U04-09 | `_input/_document/what_the_opponent_announces_and_what_binds_it_2026_08_07.md` | 47-53 | `sha256:b75e2215350fefec` |
| SP-U04-10 | U04-10 | `_input/_document/what_the_opponent_announces_and_what_binds_it_2026_08_07.md` | 54-59 | `sha256:793fb34ac82fed3c` |
| SP-U04-11 | U04-11 | `_input/_document/what_the_opponent_announces_and_what_binds_it_2026_08_07.md` | 60-63 | `sha256:41500fb02fa86f0c` |
| SP-U04-12 | U04-12 | `_input/_document/what_the_opponent_announces_and_what_binds_it_2026_08_07.md` | 64-66 | `sha256:80a5ffddf8cc4667` |
| SP-U05-01 | U05-01 | `_input/_document/what_decides_the_outcome_and_what_a_solvable_fight_means_2026_08_07.md` | 1-5 | `sha256:14948c9d1c1fa97f` |
| SP-U05-02 | U05-02 | `_input/_document/what_decides_the_outcome_and_what_a_solvable_fight_means_2026_08_07.md` | 6-13 | `sha256:0452ff0c0a532ee0` |
| SP-U05-03 | U05-03 | `_input/_document/what_decides_the_outcome_and_what_a_solvable_fight_means_2026_08_07.md` | 14-16 | `sha256:173f996cbe3b5af2` |
| SP-U05-04 | U05-04 | `_input/_document/what_decides_the_outcome_and_what_a_solvable_fight_means_2026_08_07.md` | 17-19 | `sha256:8b56a18f22b2496b` |
| SP-U05-05 | U05-05 | `_input/_document/what_decides_the_outcome_and_what_a_solvable_fight_means_2026_08_07.md` | 20-26 | `sha256:2d484c09b61ae9d8` |
| SP-U05-06 | U05-06 | `_input/_document/what_decides_the_outcome_and_what_a_solvable_fight_means_2026_08_07.md` | 27-31 | `sha256:d03a315c277cc2c9` |
| SP-U05-07 | U05-07 | `_input/_document/what_decides_the_outcome_and_what_a_solvable_fight_means_2026_08_07.md` | 32-36 | `sha256:d6cee7d0098b00bf` |
| SP-U05-08 | U05-08 | `_input/_document/what_decides_the_outcome_and_what_a_solvable_fight_means_2026_08_07.md` | 37-42 | `sha256:d2b36f99584fe56a` |
| SP-U05-09 | U05-09 | `_input/_document/what_decides_the_outcome_and_what_a_solvable_fight_means_2026_08_07.md` | 43-48 | `sha256:eafd939933da79c5` |
| SP-U05-10 | U05-10 | `_input/_document/what_decides_the_outcome_and_what_a_solvable_fight_means_2026_08_07.md` | 49-53 | `sha256:1f1b47ede22fbd65` |
| SP-U05-11 | U05-11 | `_input/_document/what_decides_the_outcome_and_what_a_solvable_fight_means_2026_08_07.md` | 54-58 | `sha256:1b5292fdaeacbdec` |
| SP-U05-12 | U05-12 | `_input/_document/what_decides_the_outcome_and_what_a_solvable_fight_means_2026_08_07.md` | 59-61 | `sha256:80a5ffddf8cc4667` |
| SP-U06-01 | U06-01 | `_input/_document/what_the_screen_must_carry_for_a_decision_to_be_possible_2026_08_07.md` | 1-5 | `sha256:62fb0ddbd5dd12d9` |
| SP-U06-02 | U06-02 | `_input/_document/what_the_screen_must_carry_for_a_decision_to_be_possible_2026_08_07.md` | 6-11 | `sha256:38974fce700aaafa` |
| SP-U06-03 | U06-03 | `_input/_document/what_the_screen_must_carry_for_a_decision_to_be_possible_2026_08_07.md` | 12-20 | `sha256:fac52d288e7dd70e` |
| SP-U06-04 | U06-04 | `_input/_document/what_the_screen_must_carry_for_a_decision_to_be_possible_2026_08_07.md` | 21-26 | `sha256:861110ce60e97a1b` |
| SP-U06-05 | U06-05 | `_input/_document/what_the_screen_must_carry_for_a_decision_to_be_possible_2026_08_07.md` | 27-29 | `sha256:8aa746dcd33b383b` |
| SP-U06-06 | U06-06 | `_input/_document/what_the_screen_must_carry_for_a_decision_to_be_possible_2026_08_07.md` | 30-33 | `sha256:9dd5b654f182e36f` |
| SP-U06-07 | U06-07 | `_input/_document/what_the_screen_must_carry_for_a_decision_to_be_possible_2026_08_07.md` | 34-38 | `sha256:2641d3f2999f3876` |
| SP-U06-08 | U06-08 | `_input/_document/what_the_screen_must_carry_for_a_decision_to_be_possible_2026_08_07.md` | 39-45 | `sha256:20e4ddc500879222` |
| SP-U06-09 | U06-09 | `_input/_document/what_the_screen_must_carry_for_a_decision_to_be_possible_2026_08_07.md` | 46-53 | `sha256:6ec6b9a3c55fb8ec` |
| SP-U06-10 | U06-10 | `_input/_document/what_the_screen_must_carry_for_a_decision_to_be_possible_2026_08_07.md` | 54-56 | `sha256:5e3664dfd691a803` |
| SP-U06-11 | U06-11 | `_input/_document/what_the_screen_must_carry_for_a_decision_to_be_possible_2026_08_07.md` | 57-60 | `sha256:1f3b5855af434905` |
| SP-U06-12 | U06-12 | `_input/_document/what_the_screen_must_carry_for_a_decision_to_be_possible_2026_08_07.md` | 61-63 | `sha256:80a5ffddf8cc4667` |
| SP-U07-01 | U07-01 | `_input/_document/visual_material_and_its_terms_reference_2026_08_07.md` | 1-6 | `sha256:98213f0ed34709f6` |
| SP-U07-02 | U07-02 | `_input/_document/visual_material_and_its_terms_reference_2026_08_07.md` | 7-12 | `sha256:089ec283e2083f1d` |
| SP-U07-03 | U07-03 | `_input/_document/visual_material_and_its_terms_reference_2026_08_07.md` | 13-19 | `sha256:774fcf55bde11100` |
| SP-U07-04 | U07-04 | `_input/_document/visual_material_and_its_terms_reference_2026_08_07.md` | 20-24 | `sha256:8a17ab947f4f7e86` |
| SP-U07-05 | U07-05 | `_input/_document/visual_material_and_its_terms_reference_2026_08_07.md` | 25-28 | `sha256:aaf2d69d500d476e` |
| SP-U07-06 | U07-06 | `_input/_document/visual_material_and_its_terms_reference_2026_08_07.md` | 29-32 | `sha256:7d448885e0182abf` |
| SP-U07-07 | U07-07 | `_input/_document/visual_material_and_its_terms_reference_2026_08_07.md` | 33-36 | `sha256:c76397a1f0404911` |
| SP-U07-08 | U07-08 | `_input/_document/visual_material_and_its_terms_reference_2026_08_07.md` | 37-42 | `sha256:7f887afcc9e5e4f8` |
| SP-U07-09 | U07-09 | `_input/_document/visual_material_and_its_terms_reference_2026_08_07.md` | 43-50 | `sha256:1dfbfabeab87245f` |
| SP-U07-10 | U07-10 | `_input/_document/visual_material_and_its_terms_reference_2026_08_07.md` | 51-54 | `sha256:1100e2aed15f7196` |
| SP-U07-11 | U07-11 | `_input/_document/visual_material_and_its_terms_reference_2026_08_07.md` | 55-58 | `sha256:6eee72fdadaee696` |
| SP-U07-12 | U07-12 | `_input/_document/visual_material_and_its_terms_reference_2026_08_07.md` | 59-65 | `sha256:0895e88cf6c33c78` |
| SP-U07-13 | U07-13 | `_input/_document/visual_material_and_its_terms_reference_2026_08_07.md` | 66-71 | `sha256:6372944a7f444581` |
| SP-U07-14 | U07-14 | `_input/_document/visual_material_and_its_terms_reference_2026_08_07.md` | 72-77 | `sha256:3c8eb02fab8e8408` |
| SP-U07-15 | U07-15 | `_input/_document/visual_material_and_its_terms_reference_2026_08_07.md` | 78-81 | `sha256:7b88f63e3051ac28` |
| SP-U07-16 | U07-16 | `_input/_document/visual_material_and_its_terms_reference_2026_08_07.md` | 82-87 | `sha256:70ae34d6b287dc2c` |

---

## SourceAlignment

RAW unscored alignment LINK, one per source unit — 103 rows, matching the 103 units above. Recording alignment **names the link; it does not select what to use**: aligned units and not-yet-useful units are both kept. Units carrying framing or Sources blocks are retained with no candidate link rather than dropped.

The scored columns are deferred by the composite and are **NOT-YET-PRODUCIBLE** at Stage 1. They are placeholders, not values, and were not hand-fabricated.

| SourceUnitID | alignment (RAW link) | matchConfidence | alignmentType | A(u,r) |
|---|---|---|---|---|
| U01-01 | (no candidate link — framing/sources span, retained) | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U01-02 | new-candidate -> C-20, C-06 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U01-03 | new-candidate -> C-21, C-01 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U01-04 | new-candidate -> C-12 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U01-05 | new-candidate -> C-29, C-21 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U01-06 | new-candidate -> C-05, C-30 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U01-07 | new-candidate -> C-06 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U01-08 | new-candidate -> C-06, C-07, C-08, C-09, C-15 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U01-09 | new-candidate -> C-05 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U01-10 | new-candidate -> C-06, C-07, C-08, C-09, C-15 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U01-11 | new-candidate -> C-06 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U01-12 | new-candidate -> C-11 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U01-13 | new-candidate -> C-11, C-13, C-08 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U01-14 | new-candidate -> C-11, C-14, C-15 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U01-15 | new-candidate -> C-11, C-08, C-09 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U01-16 | new-candidate -> C-13 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U01-17 | new-candidate -> C-20, C-01 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U01-18 | new-candidate -> C-29, C-16 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U01-19 | new-candidate -> C-19, C-30 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U01-20 | new-candidate -> C-25, C-19 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U01-21 | new-candidate -> C-19, C-22 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U01-22 | new-candidate -> C-19, C-39 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U01-23 | (no candidate link — framing/sources span, retained) | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U02-01 | new-candidate -> C-01 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U02-02 | new-candidate -> C-01, C-16 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U02-03 | new-candidate -> C-01, C-10, C-06, C-13, C-16 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U02-04 | new-candidate -> C-01 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U02-05 | new-candidate -> C-29, C-08, C-09, C-05 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U02-06 | new-candidate -> C-03, C-02 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U02-07 | new-candidate -> C-04, C-09, C-12 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U02-08 | new-candidate -> C-04, C-09, C-12, C-08 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U02-09 | new-candidate -> C-04 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U02-10 | new-candidate -> C-05, C-02, C-06 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U02-11 | new-candidate -> C-05, C-02 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U02-12 | new-candidate -> C-37, C-18 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U02-13 | (no candidate link — framing/sources span, retained) | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U03-01 | new-candidate -> C-07 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U03-02 | new-candidate -> C-07 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U03-03 | new-candidate -> C-07, C-08 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U03-04 | new-candidate -> C-21 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U03-05 | new-candidate -> C-21, C-17 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U03-06 | new-candidate -> C-10, C-16, C-04, C-32 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U03-07 | new-candidate -> C-08, C-03 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U03-08 | new-candidate -> C-08 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U03-09 | new-candidate -> C-08, C-10 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U03-10 | new-candidate -> C-07, C-08 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U03-11 | new-candidate -> C-09, C-27, C-03 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U03-12 | new-candidate -> C-09, C-08 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U03-13 | new-candidate -> C-09, C-27 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U03-14 | new-candidate -> C-09, C-16 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U03-15 | (no candidate link — framing/sources span, retained) | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U04-01 | new-candidate -> C-12 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U04-02 | new-candidate -> C-12, C-03 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U04-03 | new-candidate -> C-12, C-27 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U04-04 | new-candidate -> C-12, C-14, C-08 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U04-05 | new-candidate -> C-14, C-27 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U04-06 | new-candidate -> C-15 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U04-07 | new-candidate -> C-15, C-14 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U04-08 | new-candidate -> C-15, C-14 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U04-09 | new-candidate -> C-13 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U04-10 | new-candidate -> C-13, C-11, C-06 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U04-11 | new-candidate -> C-13 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U04-12 | (no candidate link — framing/sources span, retained) | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U05-01 | new-candidate -> C-16, C-17, C-18 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U05-02 | new-candidate -> C-16, C-10, C-31, C-33 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U05-03 | new-candidate -> C-32, C-04 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U05-04 | new-candidate -> C-35, C-01 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U05-05 | new-candidate -> C-17, C-26 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U05-06 | new-candidate -> C-34, C-17, C-21 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U05-07 | new-candidate -> C-26, C-17 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U05-08 | new-candidate -> C-26, C-17 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U05-09 | new-candidate -> C-18, C-29 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U05-10 | new-candidate -> C-18 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U05-11 | new-candidate -> C-36, C-18, C-01 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U05-12 | (no candidate link — framing/sources span, retained) | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U06-01 | new-candidate -> C-19 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U06-02 | new-candidate -> C-19 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U06-03 | new-candidate -> C-19, C-10, C-08, C-09, C-27, C-05, C-12, C-06 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U06-04 | new-candidate -> C-19, C-27 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U06-05 | new-candidate -> C-19 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U06-06 | new-candidate -> C-19, C-39 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U06-07 | new-candidate -> C-19 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U06-08 | new-candidate -> C-19 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U06-09 | new-candidate -> C-19, C-38 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U06-10 | new-candidate -> C-19, C-22 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U06-11 | new-candidate -> C-19 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U06-12 | (no candidate link — framing/sources span, retained) | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U07-01 | new-candidate -> C-22, C-23, C-25 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U07-02 | new-candidate -> C-23 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U07-03 | new-candidate -> C-23 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U07-04 | new-candidate -> C-23 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U07-05 | new-candidate -> C-23 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U07-06 | new-candidate -> C-23 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U07-07 | new-candidate -> C-23, C-24 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U07-08 | new-candidate -> C-24, C-22 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U07-09 | new-candidate -> C-24, C-23 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U07-10 | new-candidate -> C-24 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U07-11 | new-candidate -> C-24 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U07-12 | new-candidate -> C-25, C-28 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U07-13 | new-candidate -> C-28, C-25 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U07-14 | new-candidate -> C-25, C-23 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U07-15 | new-candidate -> C-25, C-19 | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| U07-16 | (no candidate link — framing/sources span, retained) | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |

---

## RequiredForm

*Appended by E3 consumer half / E4 producer half: `artifact_form_specification_skill`, fixed over the finalized `_Source` shape above. This settles FORM only — the shape each part must take, never the value any particular artifact puts in it.*

**Required parts, in fixed order and arrangement.** A Stage-1 artifact of this kind is one file whose parts appear in this sequence, top-level `##` sections, none nested inside another:

| # | part | mandatory? | shape the part must take |
|---|---|---|---|
| 1 | InputAdmission | mandatory | boundary record: one row per supplied unit, each classified by kind and bound |
| 2 | RunID | mandatory | one immutable key value plus the four construction rules discharged |
| 3 | SourceManifest | mandatory | one row per admitted document, each carrying a `sourceDocumentSha256` field, plus `runID` |
| 4 | SourceIndex | mandatory | one row per source: id, docType, resolvable link |
| 5 | SourceDocument | mandatory | one preserved cleaned copy per origin, identified by hash |
| 6 | SourceUnit | mandatory | one row per unit: unit id, source id, line range, content carried |
| 7 | SourceProvenance | mandatory | one row per unit: provenance id, origin path, line-or-byte range, content hash |
| 8 | SourceAlignment | mandatory | one row per unit: RAW link, plus the three scored columns as placeholders |
| 9 | RequiredForm | mandatory | this part enumeration with order and mandatory/optional marks |
| 10 | Contract | mandatory | one row per named party: input, output, condition, responsibility boundary |
| 11 | RequirementAtom | mandatory | one row per atom: RAW statement pointer plus scored columns as placeholders |
| 12 | HarvestedCandidates | mandatory | one row per candidate, each carrying all four source-link fields |
| 13 | RecognitionResult | mandatory | one row per candidate naming the ONE arm it takes |
| 14 | Grounding | mandatory | one row per 5-B candidate: a pointer that resolves |
| 15 | Adjudication | mandatory | one row per 5-B candidate: exactly one verdict from the defined set |
| 16 | SettledDispositions | mandatory | one row per candidate: one Stage1Status, C0 flag, four source-link fields |
| 17 | IdentityCandidate | mandatory | KEEP rows, scored `IC(c)>=theta_identity` as placeholder |
| 18 | ManualItem | mandatory | MANUAL rows with the reason deferral was chosen |
| 19 | DropItem | mandatory | DROP rows with the four source-link fields carried |
| 20 | AbsorbedByExistingIdentity | mandatory | present; may be empty when the frozen registry is empty |
| 21 | C0 Roster (KEEP + MANUAL) | mandatory | one resolvable row per member: what, where, role |
| 22 | RegistryCollapse | mandatory | present; may be empty; one row per COLLAPSE with its target |
| 23 | DropLog | mandatory | one row per DROP with reason and the four source-link fields |
| 24 | counts | mandatory | tallies over all settled rows |
| 25 | ArtifactLanding | mandatory | path written, read back, confirmed to exist |
| 26 | ConformanceCheck | mandatory | one row per contract obligation with conforms / specific non-conformance |
| 27 | VerifiedRunRecord | conditional-mandatory | present only on ConformanceCheck PASS; absent on FAIL |

Optional parts: none beyond part 27's condition. The same parts in a different arrangement are a different form, so the order above is part of the spec rather than an afterthought.

**Recognizability by shape.** A reader can tell this is a Stage-1 source-linked identity-extraction artifact without reading what any part says: the `_Source` block (parts 3–8) followed by a form/contract block (9–11), a per-candidate pipeline block (12–20) that narrows from harvested rows to settled statuses, a projection block (21–24) exposing the roster and its complements, and a landing/verification tail (25–27).

---

## Contract

*Appended by E4 consumer half / E5 producer half: `contract_statement_authoring_skill`, over the finalized RequiredForm. This is the binding obligation record; it is re-read at E15 by `conformance_check` and walked obligation by obligation. It states obligations — it does not restate the form (part 9) or the order of work.*

**Terms are binding, not advisory.** An unmet output below is a broken obligation surfaced as a failure of this contract, not a silent omission. E14 is a PASS-only gate: if any obligation below is unmet, `verified_record` does not run.

| # | party | input it expects | output it owes | condition of cooperation | responsibility boundary |
|---|---|---|---|---|---|
| O-01 | input_admission | the `_input` corpus and the frozen `_identity` snapshot at the boundary | both units classified by kind and bound; the snapshot's state recorded | inputs are supplied before the run begins | ends at binding; does not persist, judge or verify |
| O-02 | stable_key_construction | the finalized InputAdmission | one immutable runID minted internally, discharging all four rules | admission is finalized and read | mints the key only; does not model the run |
| O-03 | source_structuring | the finalized runID and the admitted corpus | `_Source` body: manifest (with `runID` and a real `sourceDocumentSha256` per document), index, document, unit, provenance, RAW alignment | the runID is finalized and read | loss-free and provenance-traceable; does not select which units matter |
| O-04 | source_structuring (loss-free) | each origin | units whose union reconstructs every origin, nothing dropped | — | segmentation cuts, never discards |
| O-05 | source_structuring (traceable) | each unit | origin path, line-or-byte range and content hash that resolve | — | no unit without a resolvable trail |
| O-06 | artifact_form_specification | the finalized `_Source` shape | RequiredForm: named parts, order, mandatory/optional marks | `_Source` is finalized and read | form only; fixes no values |
| O-07 | contract_statement_authoring | the finalized RequiredForm | this Contract, every party carrying input, output, condition and boundary | RequiredForm is finalized and read | states obligations; references form and order rather than restating them |
| O-08 | corpus_harvesting | the finalized Contract and the `_Source` units | source-linked candidate rows, one per candidate, aliases grouped, nothing untraceable, nothing fabricated | Contract is finalized and read | extracts and records only; does not judge concepthood |
| O-09 | corpus_harvesting (stamp) | each candidate row | all four source-link fields — SourceDocumentLinks, SourceUnitID/SourceUnitIDs, SourceProvenanceID, sourceLineRanges — stamped at this SINGLE pre-branch attach point | — | stamped once here; never re-derived downstream |
| O-10 | concept_recognition | the finalized harvested rows | per candidate, exactly ONE arm: 5-A (not-a-candidate) XOR 5-B (candidate) | harvested rows are finalized and read | classifies; does not settle status |
| O-11 | claim_grounding (5-B) | a confirmed 5-B candidate | a grounding pointer that a verifier can open and inspect | the 5-B candidate is finalized and read | grounds; does not judge truth |
| O-12 | candidate_adjudication (5-B) | the finalized grounding | exactly ONE verdict from {admit, defer-to-human, reject-as-duplicate}, with reasoning | grounding is finalized and read | owns duplicate/collapse against the FROZEN snapshot; pronounces only, does not carry out |
| O-13 | disposition_settlement | whichever ONE arm fired | one Stage1Status from {KEEP, MANUAL, COLLAPSE, DROP}; C0 flag set from status; COLLAPSE target recorded where applicable | the fired arm's output is finalized and read | maps faithfully; does not re-decide the verdict, does not wait for the other arm |
| O-14 | disposition_settlement (carry) | the stamped source-link fields | the four fields carried read-only onto EVERY row, including COLLAPSE and DROP | — | carries; never rewrites |
| O-15 | roster_authoring | the finalized C0 rows only | the C0 roster = KEEP + MANUAL, one resolvable row per member recording what, where and role | settled records are finalized and read | C0 only; COLLAPSE and DROP do not enter the roster |
| O-16 | composite-local projection | the settled records | RegistryCollapse, DropLog and counts written as artifact SECTIONS before landing | settlement is complete | projection only; no tally skill, no assembly skill |
| O-17 | artifact_landing | the assembled ONE artifact | the artifact written to its addressable path and read back to confirm it exists | roster is finalized and read | one artifact; absence or unreadability is a hidden failure, not a success |
| O-18 | scored-slot deferral | the declared output slots | SourceAlignment matchConfidence/alignmentType/A(u,r), RequirementAtom Q(u)>=theta_req/obligationType/modality, AbsorbedByExistingIdentity, IdentityCandidate IC(c)>=theta_identity present as explicit NOT-YET-PRODUCIBLE placeholders | — | placeholders only; hand-fabricated values break this obligation |
| O-19 | conformance_check | the landed artifact (E13) and this Contract (E15) | every obligation walked, each recorded as conforms or the specific non-conformance; SourceProvenanceID traced back into `_Source` | both inputs finalized and read | checks one artifact against one contract; waves nothing through |
| O-20 | verified_record | the PASS verdict | one VerifiedRunRecord sealing the run | ConformanceCheck is PASS | runs on PASS ONLY; on FAIL a failure record only and no seal |

Every named party above carries an input, an output, a condition and a responsibility boundary. No element is missing, so the contract is not rejected.

---

## RequirementAtom

RAW layer produced now: one atom per settled normative statement in the corpus, pointed at its source unit. The scored columns are deferred and are **NOT-YET-PRODUCIBLE** placeholders — they were not hand-fabricated.

| atomID | SourceUnitID | lines | RAW statement (the corpus's settled claim) | Q(u)>=theta_req | obligationType | modality |
|---|---|---|---|---|---|---|
| RA-01 | U01-02 | SD-01:8-11 | the game is a turn-based contest played by choosing one entry from a list of actions, resolving visibly at once | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| RA-02 | U01-07 | SD-01:33-34 | six actions exist, each answering a different question, and all six must exist | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| RA-03 | U01-09 | SD-01:45-46 | brightness is 3 each turn; a turn holds one cost-2 and one cost-1, or three cost-1s, never two cost-2s | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| RA-04 | U01-12 | SD-01:67-69 | three opponents, each hard along a different axis, not distinguished by life totals or harm values | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| RA-05 | U01-17 | SD-01:89-92 | one playthrough is three contests in sequence, with no branching and no route to choose | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| RA-06 | U01-19 | SD-01:102-103 | a dark ground with one warm lamp, information given entirely in numbers and letters | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| RA-07 | U02-02 | SD-02:8-11 | a battle starts when two sides face each other and ends when one can no longer act; it is closed in both directions | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| RA-08 | U02-06 | SD-02:29-32 | the turn boundary is where time breaks and the only place state is settled | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| RA-09 | U02-10 | SD-02:59-61 | the player spends a fixed capacity each turn and may act more than once while capacity remains | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| RA-10 | U02-12 | SD-02:70-72 | an action already resolved within a turn cannot be taken back | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| RA-11 | U03-02 | SD-03:8-10 | harm is the declared value less the value standing against it and never falls below zero | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| RA-12 | U03-07 | SD-03:36-39 | guard absorbs harm arriving this turn in place of life and is gone entirely when the next turn begins | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| RA-13 | U03-10 | SD-03:51-53 | some harm is not measured against guard at all and goes straight to life | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| RA-14 | U03-11 | SD-03:57-59 | a lingering effect carries a remaining count, acts once at each turn end, and does not act on the turn it is placed | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| RA-15 | U03-12 | SD-03:61-65 | guard does not stop a lingering effect | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| RA-16 | U04-02 | SD-04:9-13 | at each turn's end the opponent declares one act for the next turn, and what is declared is always performed | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| RA-17 | U04-06 | SD-04:29-34 | the announcement is honoured, but an action exists that erases it; a cancelled act is gone | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| RA-18 | U04-09 | SD-04:49-53 | the opponent walks a fixed order and returns to its beginning, and does not choose by looking at the player's state | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| RA-19 | U05-02 | SD-05:8-13 | the battle is won when the opponent's life reaches zero and lost when the player's does, with no other way | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| RA-20 | U05-05 | SD-05:22-26 | a battle is solvable when at least one ordering wins, and the maker must know it and must not ship without knowing | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| RA-21 | U05-09 | SD-05:45-48 | a loss returns that battle to its opening state and nothing from before remains | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| RA-22 | U06-02 | SD-06:8-11 | every value the player's count needs must be visible at once, with none missing | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| RA-23 | U06-08 | SD-06:41-45 | what is shown conveys only what the rules already settled and must not introduce anything the rules do not say | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| RA-24 | U07-02 | SD-07:9-12 | usage terms are known by kind rather than by name, divided on three axes | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| RA-25 | U07-08 | SD-07:39-42 | visual material is made, received, or generated, and all three have an origin and carry terms | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |
| RA-26 | U07-12 | SD-07:61-65 | in a game where most of the screen is text and numbers, a typeface is a part rather than a decoration | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE | NOT-YET-PRODUCIBLE |

---

## HarvestedCandidates

*Appended by E5 consumer half / E6 producer half: `corpus_harvesting_skill`, over the finalized Contract. **This is the SINGLE pre-branch attach point** at which the four source-link fields are stamped onto every candidate row. Nothing downstream re-derives them; every later section carries these same values read-only.*

Each document was read as the source of truth. What earned extraction is a noun-named unit the corpus structures around — not every word, and not by frequency. Where the same thing appears under several names it was grouped into one candidate rather than recorded many times: **contest** grouped into `C-01 Battle`; **brightness** grouped into `C-05 Capacity`; **wind-up** grouped into `C-14 Preparation`; **turns away** grouped into `C-27 Remaining count`.

**Dropped as noise at harvest time** (per the harvest's own noise rule, before recognition — these never became candidate rows and so are not DROP rows): the six named actions Cut, Hold, Pierce, Rot, Rattle and Mend, and the three named opponents *the one that repeats*, *the one that winds up* and *the one that wraps itself*. These are the fixed enum members of `C-06 Action` and `C-11 Opponent`; the rules documents reach them only by role — "an action granting guard", "an action exists that erases it", "some harm is not measured against guard" — never by name. They are preserved in full inside the `_Source` units (U01-08, U01-13, U01-14, U01-15) and are not lost; they are simply not the corpus's own units of meaning at this layer. Also dropped as noise: bare formula-like variables and the worked-example instances (the declared 6, the guard 5, the 7 the opponent performs, *prepares — 3 turns — strikes for 14*), which appear only inside worked examples.

**Nothing was fabricated.** Every row below is traceable to a span the corpus materially carries; no candidate with no passage behind it was recorded.

**39 candidates harvested.** The four source-link fields, stamped once, here:

| candidateID | candidate (in the corpus's own terms) | aliases grouped in | SourceDocumentLinks | SourceUnitIDs | SourceProvenanceID | sourceLineRanges |
|---|---|---|---|---|---|---|
| C-01 | **Battle** | contest (SD-01) | SD-01, SD-02, SD-05 | U01-03, U01-17, U02-01, U02-02, U02-03, U02-04, U05-04, U05-11 | SP-U01-03 | SD-01:12-19; SD-01:87-93; SD-02:1-5; SD-02:6-12; SD-02:13-15; SD-02:16-21; SD-05:17-19; SD-05:54-58 |
| C-02 | **Turn** | — | SD-02 | U02-06, U02-10, U02-11 | SP-U02-06 | SD-02:27-33; SD-02:57-62; SD-02:63-69 |
| C-03 | **Turn boundary** | — | SD-02, SD-03, SD-04 | U02-06, U03-07, U03-11, U04-02 | SP-U02-06 | SD-02:27-33; SD-03:34-40; SD-03:55-60; SD-04:7-13 |
| C-04 | **Resolution order** | the order (SD-02), fixed resolution order (SD-03, SD-05) | SD-02, SD-03, SD-05 | U02-07, U02-08, U02-09, U03-06, U05-03 | SP-U02-07 | SD-02:34-43; SD-02:44-51; SD-02:52-56; SD-03:29-33; SD-05:14-16 |
| C-05 | **Capacity** | brightness (SD-01) | SD-01, SD-02, SD-06 | U01-06, U01-09, U02-05, U02-10, U02-11, U06-03 | SP-U01-06 | SD-01:28-30; SD-01:45-47; SD-02:22-26; SD-02:57-62; SD-02:63-69; SD-06:12-20 |
| C-06 | **Action** | — | SD-01, SD-02, SD-04, SD-06 | U01-02, U01-07, U01-08, U01-10, U01-11, U02-03, U02-10, U04-10, U06-03 | SP-U01-02 | SD-01:6-11; SD-01:31-35; SD-01:36-44; SD-01:48-58; SD-01:59-64; SD-02:13-15; SD-02:57-62; SD-04:54-59; SD-06:12-20 |
| C-07 | **Harm** | — | SD-01, SD-03 | U01-08, U01-10, U03-01, U03-02, U03-03, U03-10 | SP-U01-08 | SD-01:36-44; SD-01:48-58; SD-03:1-5; SD-03:6-11; SD-03:12-17; SD-03:51-54 |
| C-08 | **Guard** | — | SD-01, SD-02, SD-03, SD-04, SD-06 | U01-08, U01-10, U01-13, U01-15, U02-05, U02-08, U03-03, U03-07, U03-08, U03-09, U03-10, U03-12, U04-04, U06-03 | SP-U01-08 | SD-01:36-44; SD-01:48-58; SD-01:71-74; SD-01:80-83; SD-02:22-26; SD-02:44-51; SD-03:12-17; SD-03:34-40; SD-03:41-46; SD-03:47-50; SD-03:51-54; SD-03:61-66; SD-04:17-21; SD-06:12-20 |
| C-09 | **Lingering effect** | — | SD-01, SD-02, SD-03, SD-06 | U01-08, U01-10, U01-15, U02-05, U02-07, U02-08, U03-11, U03-12, U03-13, U03-14, U06-03 | SP-U01-08 | SD-01:36-44; SD-01:48-58; SD-01:80-83; SD-02:22-26; SD-02:34-43; SD-02:44-51; SD-03:55-60; SD-03:61-66; SD-03:67-72; SD-03:73-74; SD-06:12-20 |
| C-10 | **Life** | remaining life (SD-02, SD-06) | SD-02, SD-03, SD-05, SD-06 | U02-03, U03-06, U03-09, U05-02, U06-03 | SP-U02-03 | SD-02:13-15; SD-03:29-33; SD-03:47-50; SD-05:6-13; SD-06:12-20 |
| C-11 | **Opponent** | — | SD-01, SD-04 | U01-12, U01-13, U01-14, U01-15, U04-10 | SP-U01-12 | SD-01:65-70; SD-01:71-74; SD-01:75-79; SD-01:80-83; SD-04:54-59 |
| C-12 | **Announcement** | declaration (SD-04) | SD-01, SD-02, SD-04, SD-06 | U01-04, U02-07, U02-08, U04-01, U04-02, U04-03, U04-04, U06-03 | SP-U01-04 | SD-01:20-23; SD-02:34-43; SD-02:44-51; SD-04:1-6; SD-04:7-13; SD-04:14-16; SD-04:17-21; SD-06:12-20 |
| C-13 | **Opponent order** | the order it walks (SD-04), its order (SD-01) | SD-01, SD-02, SD-04 | U01-13, U01-16, U02-03, U04-09, U04-10, U04-11 | SP-U01-13 | SD-01:71-74; SD-01:84-86; SD-02:13-15; SD-04:47-53; SD-04:54-59; SD-04:60-63 |
| C-14 | **Preparation (multi-turn act)** | wind-up (SD-04), the one that winds up (SD-01) | SD-01, SD-04 | U01-14, U04-04, U04-05, U04-07, U04-08 | SP-U01-14 | SD-01:75-79; SD-04:17-21; SD-04:22-26; SD-04:35-43; SD-04:44-46 |
| C-15 | **Cancellation** | erasing the announced act (SD-01), a cancelled act (SD-04) | SD-01, SD-04 | U01-08, U01-10, U01-14, U04-06, U04-07, U04-08 | SP-U01-08 | SD-01:36-44; SD-01:48-58; SD-01:75-79; SD-04:27-34; SD-04:35-43; SD-04:44-46 |
| C-16 | **Win condition** | the condition that counts as having won (SD-02) | SD-01, SD-02, SD-03, SD-05 | U01-18, U02-02, U02-03, U03-06, U03-14, U05-01, U05-02 | SP-U01-18 | SD-01:94-99; SD-02:6-12; SD-02:13-15; SD-03:29-33; SD-03:73-74; SD-05:1-5; SD-05:6-13 |
| C-17 | **Solvable battle** | — | SD-03, SD-05 | U03-05, U05-01, U05-05, U05-06, U05-07, U05-08 | SP-U03-05 | SD-03:24-28; SD-05:1-5; SD-05:20-26; SD-05:27-31; SD-05:32-36; SD-05:37-42 |
| C-18 | **Restart** | returning to the opening state (SD-05) | SD-02, SD-05 | U02-12, U05-01, U05-09, U05-10, U05-11 | SP-U02-12 | SD-02:70-73; SD-05:1-5; SD-05:43-48; SD-05:49-53; SD-05:54-58 |
| C-19 | **The visible** | what must be on screen (SD-06) | SD-01, SD-06, SD-07 | U01-19, U01-20, U01-21, U01-22, U06-01, U06-02, U06-03, U06-04, U06-05, U06-06, U06-07, U06-08, U06-09, U06-10, U06-11, U07-15 | SP-U01-19 | SD-01:100-104; SD-01:105-109; SD-01:110-112; SD-01:113-116; SD-06:1-5; SD-06:6-11; SD-06:12-20; SD-06:21-26; SD-06:27-29; SD-06:30-33; SD-06:34-38; SD-06:39-45; SD-06:46-53; SD-06:54-56; SD-06:57-60; SD-07:78-81 |
| C-20 | **Playthrough** | — | SD-01 | U01-02, U01-17 | SP-U01-02 | SD-01:6-11; SD-01:87-93 |
| C-21 | **No drawing point** | no chance at any point (SD-03) | SD-01, SD-03, SD-05 | U01-03, U01-05, U03-04, U03-05, U05-06 | SP-U01-03 | SD-01:12-19; SD-01:24-27; SD-03:18-23; SD-03:24-28; SD-05:27-31 |
| C-22 | **Visual material** | pictures (SD-01, SD-06) | SD-01, SD-06, SD-07 | U01-21, U06-10, U07-01, U07-08 | SP-U01-21 | SD-01:110-112; SD-06:54-56; SD-07:1-6; SD-07:37-42 |
| C-23 | **Usage terms** | terms (SD-07) | SD-07 | U07-01, U07-02, U07-03, U07-04, U07-05, U07-06, U07-07, U07-09, U07-14 | SP-U07-01 | SD-07:1-6; SD-07:7-12; SD-07:13-19; SD-07:20-24; SD-07:25-28; SD-07:29-32; SD-07:33-36; SD-07:43-50; SD-07:72-77 |
| C-24 | **Origin of visual material** | origin (SD-07) | SD-07 | U07-07, U07-08, U07-09, U07-10, U07-11 | SP-U07-07 | SD-07:33-36; SD-07:37-42; SD-07:43-50; SD-07:51-54; SD-07:55-58 |
| C-25 | **Typeface** | face (SD-07) | SD-01, SD-07 | U01-20, U07-01, U07-12, U07-13, U07-14, U07-15 | SP-U01-20 | SD-01:105-109; SD-07:1-6; SD-07:59-65; SD-07:66-71; SD-07:72-77; SD-07:78-81 |
| C-26 | **Winning ordering** | the walked record (SD-05) | SD-05 | U05-05, U05-07, U05-08 | SP-U05-05 | SD-05:20-26; SD-05:32-36; SD-05:37-42 |
| C-27 | **Remaining count** | turns away (SD-04, SD-06) | SD-03, SD-04, SD-06 | U03-11, U03-13, U04-03, U04-05, U06-03, U06-04 | SP-U03-11 | SD-03:55-60; SD-03:67-72; SD-04:14-16; SD-04:22-26; SD-06:12-20; SD-06:21-26 |
| C-28 | **Character coverage** | whether it can actually draw the letters in question (SD-07) | SD-07 | U07-12, U07-13 | SP-U07-12 | SD-07:59-65; SD-07:66-71 |
| C-29 | **Nothing carries between battles** | nothing carries between contests (SD-01) | SD-01, SD-02, SD-05 | U01-05, U01-18, U02-05, U05-09 | SP-U01-05 | SD-01:24-27; SD-01:94-99; SD-02:22-26; SD-05:43-48 |
| C-30 | **The lamp** | — | SD-01 | U01-06, U01-19 | SP-U01-06 | SD-01:28-30; SD-01:100-104 |
| C-31 | **Score** | grade, record of how it went (SD-05) | SD-05 | U05-02 | SP-U05-02 | SD-05:6-13 |
| C-32 | **Draw** | tie (SD-05) | SD-03, SD-05 | U03-06, U05-03 | SP-U03-06 | SD-03:29-33; SD-05:14-16 |
| C-33 | **Turn limit** | — | SD-05 | U05-02 | SP-U05-02 | SD-05:6-13 |
| C-34 | **Balance** | — | SD-05 | U05-06 | SP-U05-06 | SD-05:27-31 |
| C-35 | **Fleeing** | withdrawing, deferring (SD-05) | SD-05 | U05-04 | SP-U05-04 | SD-05:17-19 |
| C-36 | **Mid-battle save** | returning to a point inside a battle (SD-05) | SD-05 | U05-11 | SP-U05-11 | SD-05:54-58 |
| C-37 | **Takeback** | press-observe-undo (SD-02) | SD-02 | U02-12 | SP-U02-12 | SD-02:70-73 |
| C-38 | **Hidden variable** | — | SD-06 | U06-09 | SP-U06-09 | SD-06:46-53 |
| C-39 | **Sound** | — | SD-01, SD-06 | U01-22, U06-06 | SP-U01-22 | SD-01:113-116; SD-06:30-33 |

---

## RecognitionResult

*Appended by E6 consumer half: `concept_recognition_skill`, over the finalized harvested rows. This node is the **XOR fork**. Per candidate EXACTLY ONE arm fires — 5-A (E7, straight to settlement as DROP) XOR 5-B (E8 -> E9 -> E10). No row takes both; no row takes neither.*

A row takes 5-B when it carries one noun name and does real structural work — it appears in, or belongs in, an identity, a file name, a folder, or an entity location. A row takes 5-A when it is only a word in prose, or when an existing candidate already carries its meaning, or when the corpus names it solely in order to settle that it does not exist.

**39 rows classified: 29 on arm 5-B, 10 on arm 5-A. 29 + 10 = 39 — every harvested row took exactly one arm.**

| candidateID | candidate | arm fired | route | recognition note |
|---|---|---|---|---|
| C-01 | Battle | **5-B** (candidate) | E8 -> E9 -> E10 | structural role confirmed; carries one noun name |
| C-02 | Turn | **5-B** (candidate) | E8 -> E9 -> E10 | structural role confirmed; carries one noun name |
| C-03 | Turn boundary | **5-B** (candidate) | E8 -> E9 -> E10 | structural role confirmed; carries one noun name |
| C-04 | Resolution order | **5-B** (candidate) | E8 -> E9 -> E10 | structural role confirmed; carries one noun name |
| C-05 | Capacity | **5-B** (candidate) | E8 -> E9 -> E10 | structural role confirmed; carries one noun name |
| C-06 | Action | **5-B** (candidate) | E8 -> E9 -> E10 | structural role confirmed; carries one noun name |
| C-07 | Harm | **5-B** (candidate) | E8 -> E9 -> E10 | structural role confirmed; carries one noun name |
| C-08 | Guard | **5-B** (candidate) | E8 -> E9 -> E10 | structural role confirmed; carries one noun name |
| C-09 | Lingering effect | **5-B** (candidate) | E8 -> E9 -> E10 | structural role confirmed; carries one noun name |
| C-10 | Life | **5-B** (candidate) | E8 -> E9 -> E10 | structural role confirmed; carries one noun name |
| C-11 | Opponent | **5-B** (candidate) | E8 -> E9 -> E10 | structural role confirmed; carries one noun name |
| C-12 | Announcement | **5-B** (candidate) | E8 -> E9 -> E10 | structural role confirmed; carries one noun name |
| C-13 | Opponent order | **5-B** (candidate) | E8 -> E9 -> E10 | structural role confirmed; carries one noun name |
| C-14 | Preparation (multi-turn act) | **5-B** (candidate) | E8 -> E9 -> E10 | structural role confirmed; carries one noun name |
| C-15 | Cancellation | **5-B** (candidate) | E8 -> E9 -> E10 | structural role confirmed; carries one noun name |
| C-16 | Win condition | **5-B** (candidate) | E8 -> E9 -> E10 | structural role confirmed; carries one noun name |
| C-17 | Solvable battle | **5-B** (candidate) | E8 -> E9 -> E10 | structural role confirmed; carries one noun name |
| C-18 | Restart | **5-B** (candidate) | E8 -> E9 -> E10 | structural role confirmed; carries one noun name |
| C-19 | The visible | **5-B** (candidate) | E8 -> E9 -> E10 | structural role confirmed; carries one noun name |
| C-20 | Playthrough | **5-B** (candidate) | E8 -> E9 -> E10 | structural role confirmed; carries one noun name |
| C-21 | No drawing point | **5-B** (candidate) | E8 -> E9 -> E10 | structural role confirmed; carries one noun name |
| C-22 | Visual material | **5-B** (candidate) | E8 -> E9 -> E10 | structural role confirmed; carries one noun name |
| C-23 | Usage terms | **5-B** (candidate) | E8 -> E9 -> E10 | structural role confirmed; carries one noun name |
| C-24 | Origin of visual material | **5-B** (candidate) | E8 -> E9 -> E10 | structural role confirmed; carries one noun name |
| C-25 | Typeface | **5-B** (candidate) | E8 -> E9 -> E10 | structural role confirmed; carries one noun name |
| C-26 | Winning ordering | **5-B** (candidate) | E8 -> E9 -> E10 | structural role confirmed; carries one noun name |
| C-27 | Remaining count | **5-B** (candidate) | E8 -> E9 -> E10 | structural role confirmed; carries one noun name |
| C-28 | Character coverage | **5-B** (candidate) | E8 -> E9 -> E10 | structural role confirmed; carries one noun name |
| C-29 | Nothing carries between battles | **5-B** (candidate) | E8 -> E9 -> E10 | structural role confirmed; carries one noun name |
| C-30 | The lamp | **5-A** (not-a-candidate) | E7 -> disposition_settlement | no structural role: The corpus itself denies it structural force: it is capacity made visible, and removing the image would leave the rule unchanged. Its meaning is already carried by C-05 Capacity; what remains is an image, not a unit the corpus structures around. |
| C-31 | Score | **5-A** (not-a-candidate) | E7 -> disposition_settlement | no structural role: Named only to settle that it does not exist — no score, grade or record is kept, and a score would put a second question under the first. There is no such unit in the system to register. |
| C-32 | Draw | **5-A** (not-a-candidate) | E7 -> disposition_settlement | no structural role: Named only to settle that it cannot form: fixed resolution order determines which side reached zero first, so no tie exists and no tie-break rule is needed. |
| C-33 | Turn limit | **5-A** (not-a-candidate) | E7 -> disposition_settlement | no structural role: Named only to settle its absence — no turn limit ends a battle and taking long does not lose it. Nothing in the system to register. |
| C-34 | Balance | **5-A** (not-a-candidate) | E7 -> disposition_settlement | no structural role: Explicitly refused: the game has no notion of balance, and making a battle contains no tuning pass. Named in order to be denied. |
| C-35 | Fleeing | **5-A** (not-a-candidate) | E7 -> disposition_settlement | no structural role: Named only to settle its absence — a battle begun is finished, with no withdrawing and no returning to it later in a better state. |
| C-36 | Mid-battle save | **5-A** (not-a-candidate) | E7 -> disposition_settlement | no structural role: Named only as a thing that does not exist and as the reason the restart is total; a hypothetical the corpus rules out, not a unit it structures around. |
| C-37 | Takeback | **5-A** (not-a-candidate) | E7 -> disposition_settlement | no structural role: Named only to be excluded: an action already resolved cannot be taken back. The real unit is C-18 Restart, which is what recovery actually runs through. |
| C-38 | Hidden variable | **5-A** (not-a-candidate) | E7 -> disposition_settlement | no structural role: Named only to settle that there are none, and therefore that no impression on screen could be tracking one. Nothing to register. |
| C-39 | Sound | **5-A** (not-a-candidate) | E7 -> disposition_settlement | no structural role: Named only to settle that no information rides on it and that a player with the volume off is playing the same game. It carries nothing the rules settle. |

---

## Grounding

*Appended by E8 consumer half / E9 producer half: `claim_grounding_skill` — **arm 5-B only**. The 10 rows on arm 5-A do not appear here; they went straight from recognition to settlement over E7. Grounding attaches a checkable pointer and stops before judging whether the claim is true.*

Each pointer is of a known kind — a provenance note into the `_Source` body — and each resolves: following it opens the named unit at the named lines in the named origin file, and the claim is there. 29 rows.

| candidateID | claim grounded | groundedBy -> checkable pointer | pointer resolves? |
|---|---|---|---|
| C-01 | Battle | `SP-U01-03` -> SD-01:12-19; SD-01:87-93; SD-02:1-5; SD-02:6-12; SD-02:13-15; SD-02:16-21; SD-05:17-19; SD-05:54-58 | resolves: the named lines open and carry the claim |
| C-02 | Turn | `SP-U02-06` -> SD-02:27-33; SD-02:57-62; SD-02:63-69 | resolves: the named lines open and carry the claim |
| C-03 | Turn boundary | `SP-U02-06` -> SD-02:27-33; SD-03:34-40; SD-03:55-60; SD-04:7-13 | resolves: the named lines open and carry the claim |
| C-04 | Resolution order | `SP-U02-07` -> SD-02:34-43; SD-02:44-51; SD-02:52-56; SD-03:29-33; SD-05:14-16 | resolves: the named lines open and carry the claim |
| C-05 | Capacity | `SP-U01-06` -> SD-01:28-30; SD-01:45-47; SD-02:22-26; SD-02:57-62; SD-02:63-69; SD-06:12-20 | resolves: the named lines open and carry the claim |
| C-06 | Action | `SP-U01-02` -> SD-01:6-11; SD-01:31-35; SD-01:36-44; SD-01:48-58; SD-01:59-64; SD-02:13-15; SD-02:57-62; SD-04:54-59; SD-06:12-20 | resolves: the named lines open and carry the claim |
| C-07 | Harm | `SP-U01-08` -> SD-01:36-44; SD-01:48-58; SD-03:1-5; SD-03:6-11; SD-03:12-17; SD-03:51-54 | resolves: the named lines open and carry the claim |
| C-08 | Guard | `SP-U01-08` -> SD-01:36-44; SD-01:48-58; SD-01:71-74; SD-01:80-83; SD-02:22-26; SD-02:44-51; SD-03:12-17; SD-03:34-40; SD-03:41-46; SD-03:47-50; SD-03:51-54; SD-03:61-66; SD-04:17-21; SD-06:12-20 | resolves: the named lines open and carry the claim |
| C-09 | Lingering effect | `SP-U01-08` -> SD-01:36-44; SD-01:48-58; SD-01:80-83; SD-02:22-26; SD-02:34-43; SD-02:44-51; SD-03:55-60; SD-03:61-66; SD-03:67-72; SD-03:73-74; SD-06:12-20 | resolves: the named lines open and carry the claim |
| C-10 | Life | `SP-U02-03` -> SD-02:13-15; SD-03:29-33; SD-03:47-50; SD-05:6-13; SD-06:12-20 | resolves: the named lines open and carry the claim |
| C-11 | Opponent | `SP-U01-12` -> SD-01:65-70; SD-01:71-74; SD-01:75-79; SD-01:80-83; SD-04:54-59 | resolves: the named lines open and carry the claim |
| C-12 | Announcement | `SP-U01-04` -> SD-01:20-23; SD-02:34-43; SD-02:44-51; SD-04:1-6; SD-04:7-13; SD-04:14-16; SD-04:17-21; SD-06:12-20 | resolves: the named lines open and carry the claim |
| C-13 | Opponent order | `SP-U01-13` -> SD-01:71-74; SD-01:84-86; SD-02:13-15; SD-04:47-53; SD-04:54-59; SD-04:60-63 | resolves: the named lines open and carry the claim |
| C-14 | Preparation (multi-turn act) | `SP-U01-14` -> SD-01:75-79; SD-04:17-21; SD-04:22-26; SD-04:35-43; SD-04:44-46 | resolves: the named lines open and carry the claim |
| C-15 | Cancellation | `SP-U01-08` -> SD-01:36-44; SD-01:48-58; SD-01:75-79; SD-04:27-34; SD-04:35-43; SD-04:44-46 | resolves: the named lines open and carry the claim |
| C-16 | Win condition | `SP-U01-18` -> SD-01:94-99; SD-02:6-12; SD-02:13-15; SD-03:29-33; SD-03:73-74; SD-05:1-5; SD-05:6-13 | resolves: the named lines open and carry the claim |
| C-17 | Solvable battle | `SP-U03-05` -> SD-03:24-28; SD-05:1-5; SD-05:20-26; SD-05:27-31; SD-05:32-36; SD-05:37-42 | resolves: the named lines open and carry the claim |
| C-18 | Restart | `SP-U02-12` -> SD-02:70-73; SD-05:1-5; SD-05:43-48; SD-05:49-53; SD-05:54-58 | resolves: the named lines open and carry the claim |
| C-19 | The visible | `SP-U01-19` -> SD-01:100-104; SD-01:105-109; SD-01:110-112; SD-01:113-116; SD-06:1-5; SD-06:6-11; SD-06:12-20; SD-06:21-26; SD-06:27-29; SD-06:30-33; SD-06:34-38; SD-06:39-45; SD-06:46-53; SD-06:54-56; SD-06:57-60; SD-07:78-81 | resolves: the named lines open and carry the claim |
| C-20 | Playthrough | `SP-U01-02` -> SD-01:6-11; SD-01:87-93 | resolves: the named lines open and carry the claim |
| C-21 | No drawing point | `SP-U01-03` -> SD-01:12-19; SD-01:24-27; SD-03:18-23; SD-03:24-28; SD-05:27-31 | resolves: the named lines open and carry the claim |
| C-22 | Visual material | `SP-U01-21` -> SD-01:110-112; SD-06:54-56; SD-07:1-6; SD-07:37-42 | resolves: the named lines open and carry the claim |
| C-23 | Usage terms | `SP-U07-01` -> SD-07:1-6; SD-07:7-12; SD-07:13-19; SD-07:20-24; SD-07:25-28; SD-07:29-32; SD-07:33-36; SD-07:43-50; SD-07:72-77 | resolves: the named lines open and carry the claim |
| C-24 | Origin of visual material | `SP-U07-07` -> SD-07:33-36; SD-07:37-42; SD-07:43-50; SD-07:51-54; SD-07:55-58 | resolves: the named lines open and carry the claim |
| C-25 | Typeface | `SP-U01-20` -> SD-01:105-109; SD-07:1-6; SD-07:59-65; SD-07:66-71; SD-07:72-77; SD-07:78-81 | resolves: the named lines open and carry the claim |
| C-26 | Winning ordering | `SP-U05-05` -> SD-05:20-26; SD-05:32-36; SD-05:37-42 | resolves: the named lines open and carry the claim |
| C-27 | Remaining count | `SP-U03-11` -> SD-03:55-60; SD-03:67-72; SD-04:14-16; SD-04:22-26; SD-06:12-20; SD-06:21-26 | resolves: the named lines open and carry the claim |
| C-28 | Character coverage | `SP-U07-12` -> SD-07:59-65; SD-07:66-71 | resolves: the named lines open and carry the claim |
| C-29 | Nothing carries between battles | `SP-U01-05` -> SD-01:24-27; SD-01:94-99; SD-02:22-26; SD-05:43-48 | resolves: the named lines open and carry the claim |

---

## Adjudication

*Appended by E9 consumer half / E10 producer half: `candidate_adjudication_skill` — **arm 5-B only**. Exactly ONE verdict per candidate from the defined, exhaustive set {admit, defer-to-human, reject-as-duplicate}. This member OWNS the duplicate/collapse judgment, and it renders it against the FROZEN `_identity` registry snapshot bound at admission.*

**Novelty was checked first, against the frozen snapshot — as the procedure requires.** That snapshot holds zero registered identities. No candidate can therefore collapse into an identity already present there, because none is present. **`reject-as-duplicate` was rendered zero times this run**, and that is a fact read off the snapshot, not a choice: there was nothing to point at as the existing entry a duplicate would duplicate. The snapshot was not re-read as if it had changed.

With novelty settled, each candidate's evidence and structural role were weighed against the admission threshold: clear on that evidence -> **admit**; genuinely borderline, neither clearly admitting nor clearly duplicating -> **defer-to-human**, without forcing a guess.

**29 verdicts: 25 admit, 4 defer-to-human, 0 reject-as-duplicate.**

| candidateID | candidate | verdict | reasoning |
|---|---|---|---|
| C-01 | Battle | **admit** | The corpus's central closed unit: starts when two sides face each other, ends when one side can no longer act, nothing enters partway and nothing leaks out. Everything else in the corpus is scoped to it. |
| C-02 | Turn | **admit** | The interior span in which the player spends capacity and actions resolve one at a time, each fully before the next. Distinct from the boundary that closes it. |
| C-03 | Turn boundary | **admit** | Explicitly named as where time breaks and the only place state is settled; lingering effects act, one-turn things expire and the next act is announced here. |
| C-04 | Resolution order | **admit** | The fixed five-step order that is never reversed; two of its placements were settled deliberately and it is what makes ties impossible. |
| C-05 | Capacity | **admit** | The fixed amount spent each turn, returning to the same amount and never accumulating. Two names across the corpus for one thing — grouped here as one candidate, not recorded twice. |
| C-06 | Action | **admit** | The unit the player chooses, carrying a value and a cost; six exist and all six must, each answering a different question. |
| C-07 | Harm | **admit** | The declared value less the value standing against it, floored at zero; the subtraction the whole game is counted in. |
| C-08 | Guard | **admit** | A value absorbing harm arriving this turn in place of life, gone entirely at the next turn whether used or not; expires on a clock rather than on use. |
| C-09 | Lingering effect | **admit** | Carries a remaining count, acts once at each turn end, is not stopped by guard, and stacks in count rather than in force. |
| C-10 | Life | **admit** | What harm reduces and what reaching zero ends the battle on; once reduced it stays reduced. |
| C-11 | Opponent | **admit** | The other side; three exist, each hard along a different axis rather than by holding more life or striking harder. |
| C-12 | Announcement | **admit** | The act declared at each turn's end for the next turn, carrying what it does, how much, and how many turns away, always as an exact number. |
| C-13 | Opponent order | **admit** | The fixed sequence the opponent walks and returns to the beginning of, unchanged by what the player did; what opponents differ by. |
| C-14 | Preparation (multi-turn act) | **admit** | An act fixing a number and a deadline at once, during which the opponent does nothing else and the remaining count is visible decreasing. |
| C-15 | Cancellation | **admit** | The one exception to the honoured announcement: the act is erased, gone rather than deferred, subtracting permanently from what the opponent will ever do. |
| C-16 | Win condition | **admit** | Fixed when a battle opens and settled at its close: opponent's life at zero wins, player's loses, and there is no other way. |
| C-17 | Solvable battle | **admit** | Explicitly defined: at least one ordering of actions wins from the opening state, and the maker must know it and must not ship without knowing. |
| C-18 | Restart | **admit** | What a loss returns the battle to, total and free; how the game is learned, and the recovery for a mistake that cannot be taken back. |
| C-19 | The visible | **admit** | What is shown: it must carry every value the count needs, as exact numbers, showing change and absence, and may say only what the rules already settled. |
| C-20 | Playthrough | **admit** | Three contests in sequence with no branching and no route to choose; the whole of one run of the game. |
| C-21 | No drawing point | **admit** | Stated as an absence of a mechanism rather than a setting, and the ground every other guarantee rests on: same state and same choices always produce the same result. |
| C-22 | Visual material | **admit** | The imagery on the screen, carrying identity and not magnitude — one icon each — and having an origin and terms. |
| C-23 | Usage terms | **admit** | Known by kind rather than by name, divided on three axes, with unmarked material treated as terms-unknown and therefore unusable. |
| C-24 | Origin of visual material | **admit** | Made, received or generated; recorded at the moment of taking because it cannot be reconstructed at any later one. |
| C-25 | Typeface | **admit** | A part rather than a decoration in a game that is mostly text and numbers; carries its own terms and a coverage condition images do not. |
| C-26 | Winning ordering | **defer-to-human** | Genuinely borderline. It has real standing — it is walked, written down with life totals at each step, and several may exist — but it may be a field of C-17 Solvable battle rather than its own identity. The evidence neither clearly admits it nor clearly duplicates; not forcing a guess. |
| C-27 | Remaining count | **defer-to-human** | Genuinely borderline. It is named identically on a lingering effect and on a preparation and appears on the required-on-screen list in its own right, but it may be a shared field of C-09 and C-14 rather than a separate identity. |
| C-28 | Character coverage | **defer-to-human** | Genuinely borderline. The corpus marks it out as the one condition a typeface carries that images do not, which argues for standing; but it may be a property of C-25 Typeface rather than its own identity. |
| C-29 | Nothing carries between battles | **defer-to-human** | Genuinely borderline. It is settled three times across the corpus and load-bearing for verifiability, but it is stated as a rule rather than as a noun-named unit, so whether it registers as an identity is not clearly decidable on this evidence. |

---

## SettledDispositions

*Appended by the **XOR MERGE** at `disposition_settlement_skill` — whichever ONE arm fired per candidate: E7 (arm 5-A) XOR E10 (arm 5-B). Settlement did NOT wait for both arms. This is a per-candidate conditional merge, not a wait-for-all join.*

The fixed, total mapping was read off, not chosen per candidate:

```text
admit             -> KEEP       C0-entry: yes
defer-to-human    -> MANUAL     C0-entry: yes
reject-as-duplicate -> COLLAPSE C0-entry: no    (0 rows this run — frozen registry is empty)
not-a-candidate   -> DROP       C0-entry: no
```

The C0-entry flag is set **from the status**, not decided separately. COLLAPSE rows would carry a target identity; there are none, so no target is recorded anywhere. **The four source-link fields stamped at E6 are carried read-only onto EVERY row below — including every DROP row.** No row is unsettled and no row carries two statuses.

**39 rows settled: 25 KEEP, 4 MANUAL, 0 COLLAPSE, 10 DROP.**

| candidateID | candidate | Stage1Status | from (source outcome) | C0-entry | SourceDocumentLinks | SourceUnitIDs | SourceProvenanceID | sourceLineRanges |
|---|---|---|---|---|---|---|---|---|
| C-01 | **Battle** | KEEP | admit | yes | SD-01, SD-02, SD-05 | U01-03, U01-17, U02-01, U02-02, U02-03, U02-04, U05-04, U05-11 | SP-U01-03 | SD-01:12-19; SD-01:87-93; SD-02:1-5; SD-02:6-12; SD-02:13-15; SD-02:16-21; SD-05:17-19; SD-05:54-58 |
| C-02 | **Turn** | KEEP | admit | yes | SD-02 | U02-06, U02-10, U02-11 | SP-U02-06 | SD-02:27-33; SD-02:57-62; SD-02:63-69 |
| C-03 | **Turn boundary** | KEEP | admit | yes | SD-02, SD-03, SD-04 | U02-06, U03-07, U03-11, U04-02 | SP-U02-06 | SD-02:27-33; SD-03:34-40; SD-03:55-60; SD-04:7-13 |
| C-04 | **Resolution order** | KEEP | admit | yes | SD-02, SD-03, SD-05 | U02-07, U02-08, U02-09, U03-06, U05-03 | SP-U02-07 | SD-02:34-43; SD-02:44-51; SD-02:52-56; SD-03:29-33; SD-05:14-16 |
| C-05 | **Capacity** | KEEP | admit | yes | SD-01, SD-02, SD-06 | U01-06, U01-09, U02-05, U02-10, U02-11, U06-03 | SP-U01-06 | SD-01:28-30; SD-01:45-47; SD-02:22-26; SD-02:57-62; SD-02:63-69; SD-06:12-20 |
| C-06 | **Action** | KEEP | admit | yes | SD-01, SD-02, SD-04, SD-06 | U01-02, U01-07, U01-08, U01-10, U01-11, U02-03, U02-10, U04-10, U06-03 | SP-U01-02 | SD-01:6-11; SD-01:31-35; SD-01:36-44; SD-01:48-58; SD-01:59-64; SD-02:13-15; SD-02:57-62; SD-04:54-59; SD-06:12-20 |
| C-07 | **Harm** | KEEP | admit | yes | SD-01, SD-03 | U01-08, U01-10, U03-01, U03-02, U03-03, U03-10 | SP-U01-08 | SD-01:36-44; SD-01:48-58; SD-03:1-5; SD-03:6-11; SD-03:12-17; SD-03:51-54 |
| C-08 | **Guard** | KEEP | admit | yes | SD-01, SD-02, SD-03, SD-04, SD-06 | U01-08, U01-10, U01-13, U01-15, U02-05, U02-08, U03-03, U03-07, U03-08, U03-09, U03-10, U03-12, U04-04, U06-03 | SP-U01-08 | SD-01:36-44; SD-01:48-58; SD-01:71-74; SD-01:80-83; SD-02:22-26; SD-02:44-51; SD-03:12-17; SD-03:34-40; SD-03:41-46; SD-03:47-50; SD-03:51-54; SD-03:61-66; SD-04:17-21; SD-06:12-20 |
| C-09 | **Lingering effect** | KEEP | admit | yes | SD-01, SD-02, SD-03, SD-06 | U01-08, U01-10, U01-15, U02-05, U02-07, U02-08, U03-11, U03-12, U03-13, U03-14, U06-03 | SP-U01-08 | SD-01:36-44; SD-01:48-58; SD-01:80-83; SD-02:22-26; SD-02:34-43; SD-02:44-51; SD-03:55-60; SD-03:61-66; SD-03:67-72; SD-03:73-74; SD-06:12-20 |
| C-10 | **Life** | KEEP | admit | yes | SD-02, SD-03, SD-05, SD-06 | U02-03, U03-06, U03-09, U05-02, U06-03 | SP-U02-03 | SD-02:13-15; SD-03:29-33; SD-03:47-50; SD-05:6-13; SD-06:12-20 |
| C-11 | **Opponent** | KEEP | admit | yes | SD-01, SD-04 | U01-12, U01-13, U01-14, U01-15, U04-10 | SP-U01-12 | SD-01:65-70; SD-01:71-74; SD-01:75-79; SD-01:80-83; SD-04:54-59 |
| C-12 | **Announcement** | KEEP | admit | yes | SD-01, SD-02, SD-04, SD-06 | U01-04, U02-07, U02-08, U04-01, U04-02, U04-03, U04-04, U06-03 | SP-U01-04 | SD-01:20-23; SD-02:34-43; SD-02:44-51; SD-04:1-6; SD-04:7-13; SD-04:14-16; SD-04:17-21; SD-06:12-20 |
| C-13 | **Opponent order** | KEEP | admit | yes | SD-01, SD-02, SD-04 | U01-13, U01-16, U02-03, U04-09, U04-10, U04-11 | SP-U01-13 | SD-01:71-74; SD-01:84-86; SD-02:13-15; SD-04:47-53; SD-04:54-59; SD-04:60-63 |
| C-14 | **Preparation (multi-turn act)** | KEEP | admit | yes | SD-01, SD-04 | U01-14, U04-04, U04-05, U04-07, U04-08 | SP-U01-14 | SD-01:75-79; SD-04:17-21; SD-04:22-26; SD-04:35-43; SD-04:44-46 |
| C-15 | **Cancellation** | KEEP | admit | yes | SD-01, SD-04 | U01-08, U01-10, U01-14, U04-06, U04-07, U04-08 | SP-U01-08 | SD-01:36-44; SD-01:48-58; SD-01:75-79; SD-04:27-34; SD-04:35-43; SD-04:44-46 |
| C-16 | **Win condition** | KEEP | admit | yes | SD-01, SD-02, SD-03, SD-05 | U01-18, U02-02, U02-03, U03-06, U03-14, U05-01, U05-02 | SP-U01-18 | SD-01:94-99; SD-02:6-12; SD-02:13-15; SD-03:29-33; SD-03:73-74; SD-05:1-5; SD-05:6-13 |
| C-17 | **Solvable battle** | KEEP | admit | yes | SD-03, SD-05 | U03-05, U05-01, U05-05, U05-06, U05-07, U05-08 | SP-U03-05 | SD-03:24-28; SD-05:1-5; SD-05:20-26; SD-05:27-31; SD-05:32-36; SD-05:37-42 |
| C-18 | **Restart** | KEEP | admit | yes | SD-02, SD-05 | U02-12, U05-01, U05-09, U05-10, U05-11 | SP-U02-12 | SD-02:70-73; SD-05:1-5; SD-05:43-48; SD-05:49-53; SD-05:54-58 |
| C-19 | **The visible** | KEEP | admit | yes | SD-01, SD-06, SD-07 | U01-19, U01-20, U01-21, U01-22, U06-01, U06-02, U06-03, U06-04, U06-05, U06-06, U06-07, U06-08, U06-09, U06-10, U06-11, U07-15 | SP-U01-19 | SD-01:100-104; SD-01:105-109; SD-01:110-112; SD-01:113-116; SD-06:1-5; SD-06:6-11; SD-06:12-20; SD-06:21-26; SD-06:27-29; SD-06:30-33; SD-06:34-38; SD-06:39-45; SD-06:46-53; SD-06:54-56; SD-06:57-60; SD-07:78-81 |
| C-20 | **Playthrough** | KEEP | admit | yes | SD-01 | U01-02, U01-17 | SP-U01-02 | SD-01:6-11; SD-01:87-93 |
| C-21 | **No drawing point** | KEEP | admit | yes | SD-01, SD-03, SD-05 | U01-03, U01-05, U03-04, U03-05, U05-06 | SP-U01-03 | SD-01:12-19; SD-01:24-27; SD-03:18-23; SD-03:24-28; SD-05:27-31 |
| C-22 | **Visual material** | KEEP | admit | yes | SD-01, SD-06, SD-07 | U01-21, U06-10, U07-01, U07-08 | SP-U01-21 | SD-01:110-112; SD-06:54-56; SD-07:1-6; SD-07:37-42 |
| C-23 | **Usage terms** | KEEP | admit | yes | SD-07 | U07-01, U07-02, U07-03, U07-04, U07-05, U07-06, U07-07, U07-09, U07-14 | SP-U07-01 | SD-07:1-6; SD-07:7-12; SD-07:13-19; SD-07:20-24; SD-07:25-28; SD-07:29-32; SD-07:33-36; SD-07:43-50; SD-07:72-77 |
| C-24 | **Origin of visual material** | KEEP | admit | yes | SD-07 | U07-07, U07-08, U07-09, U07-10, U07-11 | SP-U07-07 | SD-07:33-36; SD-07:37-42; SD-07:43-50; SD-07:51-54; SD-07:55-58 |
| C-25 | **Typeface** | KEEP | admit | yes | SD-01, SD-07 | U01-20, U07-01, U07-12, U07-13, U07-14, U07-15 | SP-U01-20 | SD-01:105-109; SD-07:1-6; SD-07:59-65; SD-07:66-71; SD-07:72-77; SD-07:78-81 |
| C-26 | **Winning ordering** | MANUAL | defer-to-human | yes | SD-05 | U05-05, U05-07, U05-08 | SP-U05-05 | SD-05:20-26; SD-05:32-36; SD-05:37-42 |
| C-27 | **Remaining count** | MANUAL | defer-to-human | yes | SD-03, SD-04, SD-06 | U03-11, U03-13, U04-03, U04-05, U06-03, U06-04 | SP-U03-11 | SD-03:55-60; SD-03:67-72; SD-04:14-16; SD-04:22-26; SD-06:12-20; SD-06:21-26 |
| C-28 | **Character coverage** | MANUAL | defer-to-human | yes | SD-07 | U07-12, U07-13 | SP-U07-12 | SD-07:59-65; SD-07:66-71 |
| C-29 | **Nothing carries between battles** | MANUAL | defer-to-human | yes | SD-01, SD-02, SD-05 | U01-05, U01-18, U02-05, U05-09 | SP-U01-05 | SD-01:24-27; SD-01:94-99; SD-02:22-26; SD-05:43-48 |
| C-30 | **The lamp** | DROP | not-a-candidate | no | SD-01 | U01-06, U01-19 | SP-U01-06 | SD-01:28-30; SD-01:100-104 |
| C-31 | **Score** | DROP | not-a-candidate | no | SD-05 | U05-02 | SP-U05-02 | SD-05:6-13 |
| C-32 | **Draw** | DROP | not-a-candidate | no | SD-03, SD-05 | U03-06, U05-03 | SP-U03-06 | SD-03:29-33; SD-05:14-16 |
| C-33 | **Turn limit** | DROP | not-a-candidate | no | SD-05 | U05-02 | SP-U05-02 | SD-05:6-13 |
| C-34 | **Balance** | DROP | not-a-candidate | no | SD-05 | U05-06 | SP-U05-06 | SD-05:27-31 |
| C-35 | **Fleeing** | DROP | not-a-candidate | no | SD-05 | U05-04 | SP-U05-04 | SD-05:17-19 |
| C-36 | **Mid-battle save** | DROP | not-a-candidate | no | SD-05 | U05-11 | SP-U05-11 | SD-05:54-58 |
| C-37 | **Takeback** | DROP | not-a-candidate | no | SD-02 | U02-12 | SP-U02-12 | SD-02:70-73 |
| C-38 | **Hidden variable** | DROP | not-a-candidate | no | SD-06 | U06-09 | SP-U06-09 | SD-06:46-53 |
| C-39 | **Sound** | DROP | not-a-candidate | no | SD-01, SD-06 | U01-22, U06-06 | SP-U01-22 | SD-01:113-116; SD-06:30-33 |

---

## IdentityCandidate

The KEEP rows as declared output slot. The RAW layer is produced; the scored field is deferred and is an explicit **NOT-YET-PRODUCIBLE** placeholder — it was not hand-fabricated.

| candidateID | candidate | RAW layer | IC(c)>=theta_identity | SourceDocumentLinks | SourceUnitIDs | SourceProvenanceID | sourceLineRanges |
|---|---|---|---|---|---|---|---|
| C-01 | **Battle** | RAW: harvested, grounded, adjudicated admit, settled KEEP | NOT-YET-PRODUCIBLE | SD-01, SD-02, SD-05 | U01-03, U01-17, U02-01, U02-02, U02-03, U02-04, U05-04, U05-11 | SP-U01-03 | SD-01:12-19; SD-01:87-93; SD-02:1-5; SD-02:6-12; SD-02:13-15; SD-02:16-21; SD-05:17-19; SD-05:54-58 |
| C-02 | **Turn** | RAW: harvested, grounded, adjudicated admit, settled KEEP | NOT-YET-PRODUCIBLE | SD-02 | U02-06, U02-10, U02-11 | SP-U02-06 | SD-02:27-33; SD-02:57-62; SD-02:63-69 |
| C-03 | **Turn boundary** | RAW: harvested, grounded, adjudicated admit, settled KEEP | NOT-YET-PRODUCIBLE | SD-02, SD-03, SD-04 | U02-06, U03-07, U03-11, U04-02 | SP-U02-06 | SD-02:27-33; SD-03:34-40; SD-03:55-60; SD-04:7-13 |
| C-04 | **Resolution order** | RAW: harvested, grounded, adjudicated admit, settled KEEP | NOT-YET-PRODUCIBLE | SD-02, SD-03, SD-05 | U02-07, U02-08, U02-09, U03-06, U05-03 | SP-U02-07 | SD-02:34-43; SD-02:44-51; SD-02:52-56; SD-03:29-33; SD-05:14-16 |
| C-05 | **Capacity** | RAW: harvested, grounded, adjudicated admit, settled KEEP | NOT-YET-PRODUCIBLE | SD-01, SD-02, SD-06 | U01-06, U01-09, U02-05, U02-10, U02-11, U06-03 | SP-U01-06 | SD-01:28-30; SD-01:45-47; SD-02:22-26; SD-02:57-62; SD-02:63-69; SD-06:12-20 |
| C-06 | **Action** | RAW: harvested, grounded, adjudicated admit, settled KEEP | NOT-YET-PRODUCIBLE | SD-01, SD-02, SD-04, SD-06 | U01-02, U01-07, U01-08, U01-10, U01-11, U02-03, U02-10, U04-10, U06-03 | SP-U01-02 | SD-01:6-11; SD-01:31-35; SD-01:36-44; SD-01:48-58; SD-01:59-64; SD-02:13-15; SD-02:57-62; SD-04:54-59; SD-06:12-20 |
| C-07 | **Harm** | RAW: harvested, grounded, adjudicated admit, settled KEEP | NOT-YET-PRODUCIBLE | SD-01, SD-03 | U01-08, U01-10, U03-01, U03-02, U03-03, U03-10 | SP-U01-08 | SD-01:36-44; SD-01:48-58; SD-03:1-5; SD-03:6-11; SD-03:12-17; SD-03:51-54 |
| C-08 | **Guard** | RAW: harvested, grounded, adjudicated admit, settled KEEP | NOT-YET-PRODUCIBLE | SD-01, SD-02, SD-03, SD-04, SD-06 | U01-08, U01-10, U01-13, U01-15, U02-05, U02-08, U03-03, U03-07, U03-08, U03-09, U03-10, U03-12, U04-04, U06-03 | SP-U01-08 | SD-01:36-44; SD-01:48-58; SD-01:71-74; SD-01:80-83; SD-02:22-26; SD-02:44-51; SD-03:12-17; SD-03:34-40; SD-03:41-46; SD-03:47-50; SD-03:51-54; SD-03:61-66; SD-04:17-21; SD-06:12-20 |
| C-09 | **Lingering effect** | RAW: harvested, grounded, adjudicated admit, settled KEEP | NOT-YET-PRODUCIBLE | SD-01, SD-02, SD-03, SD-06 | U01-08, U01-10, U01-15, U02-05, U02-07, U02-08, U03-11, U03-12, U03-13, U03-14, U06-03 | SP-U01-08 | SD-01:36-44; SD-01:48-58; SD-01:80-83; SD-02:22-26; SD-02:34-43; SD-02:44-51; SD-03:55-60; SD-03:61-66; SD-03:67-72; SD-03:73-74; SD-06:12-20 |
| C-10 | **Life** | RAW: harvested, grounded, adjudicated admit, settled KEEP | NOT-YET-PRODUCIBLE | SD-02, SD-03, SD-05, SD-06 | U02-03, U03-06, U03-09, U05-02, U06-03 | SP-U02-03 | SD-02:13-15; SD-03:29-33; SD-03:47-50; SD-05:6-13; SD-06:12-20 |
| C-11 | **Opponent** | RAW: harvested, grounded, adjudicated admit, settled KEEP | NOT-YET-PRODUCIBLE | SD-01, SD-04 | U01-12, U01-13, U01-14, U01-15, U04-10 | SP-U01-12 | SD-01:65-70; SD-01:71-74; SD-01:75-79; SD-01:80-83; SD-04:54-59 |
| C-12 | **Announcement** | RAW: harvested, grounded, adjudicated admit, settled KEEP | NOT-YET-PRODUCIBLE | SD-01, SD-02, SD-04, SD-06 | U01-04, U02-07, U02-08, U04-01, U04-02, U04-03, U04-04, U06-03 | SP-U01-04 | SD-01:20-23; SD-02:34-43; SD-02:44-51; SD-04:1-6; SD-04:7-13; SD-04:14-16; SD-04:17-21; SD-06:12-20 |
| C-13 | **Opponent order** | RAW: harvested, grounded, adjudicated admit, settled KEEP | NOT-YET-PRODUCIBLE | SD-01, SD-02, SD-04 | U01-13, U01-16, U02-03, U04-09, U04-10, U04-11 | SP-U01-13 | SD-01:71-74; SD-01:84-86; SD-02:13-15; SD-04:47-53; SD-04:54-59; SD-04:60-63 |
| C-14 | **Preparation (multi-turn act)** | RAW: harvested, grounded, adjudicated admit, settled KEEP | NOT-YET-PRODUCIBLE | SD-01, SD-04 | U01-14, U04-04, U04-05, U04-07, U04-08 | SP-U01-14 | SD-01:75-79; SD-04:17-21; SD-04:22-26; SD-04:35-43; SD-04:44-46 |
| C-15 | **Cancellation** | RAW: harvested, grounded, adjudicated admit, settled KEEP | NOT-YET-PRODUCIBLE | SD-01, SD-04 | U01-08, U01-10, U01-14, U04-06, U04-07, U04-08 | SP-U01-08 | SD-01:36-44; SD-01:48-58; SD-01:75-79; SD-04:27-34; SD-04:35-43; SD-04:44-46 |
| C-16 | **Win condition** | RAW: harvested, grounded, adjudicated admit, settled KEEP | NOT-YET-PRODUCIBLE | SD-01, SD-02, SD-03, SD-05 | U01-18, U02-02, U02-03, U03-06, U03-14, U05-01, U05-02 | SP-U01-18 | SD-01:94-99; SD-02:6-12; SD-02:13-15; SD-03:29-33; SD-03:73-74; SD-05:1-5; SD-05:6-13 |
| C-17 | **Solvable battle** | RAW: harvested, grounded, adjudicated admit, settled KEEP | NOT-YET-PRODUCIBLE | SD-03, SD-05 | U03-05, U05-01, U05-05, U05-06, U05-07, U05-08 | SP-U03-05 | SD-03:24-28; SD-05:1-5; SD-05:20-26; SD-05:27-31; SD-05:32-36; SD-05:37-42 |
| C-18 | **Restart** | RAW: harvested, grounded, adjudicated admit, settled KEEP | NOT-YET-PRODUCIBLE | SD-02, SD-05 | U02-12, U05-01, U05-09, U05-10, U05-11 | SP-U02-12 | SD-02:70-73; SD-05:1-5; SD-05:43-48; SD-05:49-53; SD-05:54-58 |
| C-19 | **The visible** | RAW: harvested, grounded, adjudicated admit, settled KEEP | NOT-YET-PRODUCIBLE | SD-01, SD-06, SD-07 | U01-19, U01-20, U01-21, U01-22, U06-01, U06-02, U06-03, U06-04, U06-05, U06-06, U06-07, U06-08, U06-09, U06-10, U06-11, U07-15 | SP-U01-19 | SD-01:100-104; SD-01:105-109; SD-01:110-112; SD-01:113-116; SD-06:1-5; SD-06:6-11; SD-06:12-20; SD-06:21-26; SD-06:27-29; SD-06:30-33; SD-06:34-38; SD-06:39-45; SD-06:46-53; SD-06:54-56; SD-06:57-60; SD-07:78-81 |
| C-20 | **Playthrough** | RAW: harvested, grounded, adjudicated admit, settled KEEP | NOT-YET-PRODUCIBLE | SD-01 | U01-02, U01-17 | SP-U01-02 | SD-01:6-11; SD-01:87-93 |
| C-21 | **No drawing point** | RAW: harvested, grounded, adjudicated admit, settled KEEP | NOT-YET-PRODUCIBLE | SD-01, SD-03, SD-05 | U01-03, U01-05, U03-04, U03-05, U05-06 | SP-U01-03 | SD-01:12-19; SD-01:24-27; SD-03:18-23; SD-03:24-28; SD-05:27-31 |
| C-22 | **Visual material** | RAW: harvested, grounded, adjudicated admit, settled KEEP | NOT-YET-PRODUCIBLE | SD-01, SD-06, SD-07 | U01-21, U06-10, U07-01, U07-08 | SP-U01-21 | SD-01:110-112; SD-06:54-56; SD-07:1-6; SD-07:37-42 |
| C-23 | **Usage terms** | RAW: harvested, grounded, adjudicated admit, settled KEEP | NOT-YET-PRODUCIBLE | SD-07 | U07-01, U07-02, U07-03, U07-04, U07-05, U07-06, U07-07, U07-09, U07-14 | SP-U07-01 | SD-07:1-6; SD-07:7-12; SD-07:13-19; SD-07:20-24; SD-07:25-28; SD-07:29-32; SD-07:33-36; SD-07:43-50; SD-07:72-77 |
| C-24 | **Origin of visual material** | RAW: harvested, grounded, adjudicated admit, settled KEEP | NOT-YET-PRODUCIBLE | SD-07 | U07-07, U07-08, U07-09, U07-10, U07-11 | SP-U07-07 | SD-07:33-36; SD-07:37-42; SD-07:43-50; SD-07:51-54; SD-07:55-58 |
| C-25 | **Typeface** | RAW: harvested, grounded, adjudicated admit, settled KEEP | NOT-YET-PRODUCIBLE | SD-01, SD-07 | U01-20, U07-01, U07-12, U07-13, U07-14, U07-15 | SP-U01-20 | SD-01:105-109; SD-07:1-6; SD-07:59-65; SD-07:66-71; SD-07:72-77; SD-07:78-81 |

---

## ManualItem

The MANUAL rows as declared output slot — candidates held for a human because the evidence neither clearly admitted nor clearly duplicated them. They enter C0 alongside KEEP; being deferred is not being dropped.

| candidateID | candidate | why deferred rather than guessed | SourceDocumentLinks | SourceUnitIDs | SourceProvenanceID | sourceLineRanges |
|---|---|---|---|---|---|---|
| C-26 | **Winning ordering** | Genuinely borderline. It has real standing — it is walked, written down with life totals at each step, and several may exist — but it may be a field of C-17 Solvable battle rather than its own identity. The evidence neither clearly admits it nor clearly duplicates; not forcing a guess. | SD-05 | U05-05, U05-07, U05-08 | SP-U05-05 | SD-05:20-26; SD-05:32-36; SD-05:37-42 |
| C-27 | **Remaining count** | Genuinely borderline. It is named identically on a lingering effect and on a preparation and appears on the required-on-screen list in its own right, but it may be a shared field of C-09 and C-14 rather than a separate identity. | SD-03, SD-04, SD-06 | U03-11, U03-13, U04-03, U04-05, U06-03, U06-04 | SP-U03-11 | SD-03:55-60; SD-03:67-72; SD-04:14-16; SD-04:22-26; SD-06:12-20; SD-06:21-26 |
| C-28 | **Character coverage** | Genuinely borderline. The corpus marks it out as the one condition a typeface carries that images do not, which argues for standing; but it may be a property of C-25 Typeface rather than its own identity. | SD-07 | U07-12, U07-13 | SP-U07-12 | SD-07:59-65; SD-07:66-71 |
| C-29 | **Nothing carries between battles** | Genuinely borderline. It is settled three times across the corpus and load-bearing for verifiability, but it is stated as a rule rather than as a noun-named unit, so whether it registers as an identity is not clearly decidable on this evidence. | SD-01, SD-02, SD-05 | U01-05, U01-18, U02-05, U05-09 | SP-U01-05 | SD-01:24-27; SD-01:94-99; SD-02:22-26; SD-05:43-48 |

---

## DropItem

The DROP rows as declared output slot. Each carries the four source-link fields, stamped at E6 and carried read-only — a DROP is a settled disposition, not a discard, and it stays traceable to the span it came from.

| candidateID | candidate | from | SourceDocumentLinks | SourceUnitIDs | SourceProvenanceID | sourceLineRanges |
|---|---|---|---|---|---|---|
| C-30 | **The lamp** | not-a-candidate | SD-01 | U01-06, U01-19 | SP-U01-06 | SD-01:28-30; SD-01:100-104 |
| C-31 | **Score** | not-a-candidate | SD-05 | U05-02 | SP-U05-02 | SD-05:6-13 |
| C-32 | **Draw** | not-a-candidate | SD-03, SD-05 | U03-06, U05-03 | SP-U03-06 | SD-03:29-33; SD-05:14-16 |
| C-33 | **Turn limit** | not-a-candidate | SD-05 | U05-02 | SP-U05-02 | SD-05:6-13 |
| C-34 | **Balance** | not-a-candidate | SD-05 | U05-06 | SP-U05-06 | SD-05:27-31 |
| C-35 | **Fleeing** | not-a-candidate | SD-05 | U05-04 | SP-U05-04 | SD-05:17-19 |
| C-36 | **Mid-battle save** | not-a-candidate | SD-05 | U05-11 | SP-U05-11 | SD-05:54-58 |
| C-37 | **Takeback** | not-a-candidate | SD-02 | U02-12 | SP-U02-12 | SD-02:70-73 |
| C-38 | **Hidden variable** | not-a-candidate | SD-06 | U06-09 | SP-U06-09 | SD-06:46-53 |
| C-39 | **Sound** | not-a-candidate | SD-01, SD-06 | U01-22, U06-06 | SP-U01-22 | SD-01:113-116; SD-06:30-33 |

---

## AbsorbedByExistingIdentity

**Empty this run — 0 rows.** This slot records candidates absorbed into an identity already present in the registry. The FROZEN `_identity` snapshot bound at admission holds zero registered identities, so no candidate could be absorbed into one. Recorded as empty; no rows were fabricated to fill it.

The scored layer of this slot is in any case deferred: **NOT-YET-PRODUCIBLE**.

---

## C0 Roster (KEEP + MANUAL)

*Appended by E11 consumer half / E12 producer half: `roster_authoring_skill`, reading ONLY the finalized C0 rows. The roster is **C0 only** — KEEP + MANUAL. COLLAPSE and DROP do not enter it.*

One category is catalogued here: the Stage-1 C0 identity candidates of this run. **29 members, 29 rows, standing one-to-one** — no member left out, none written twice, and no row describing anything outside this category.

Every row records what the member is, where it lives, and the role it serves. Every row resolves: following its `SourceProvenanceID` and `sourceLineRanges` lands on a real, existing span in a real, existing file under `_input/_document/`. No dead rows.

| candidateID | member (what it is) | role it serves in the corpus | Stage1Status | SourceDocumentLinks | SourceUnitIDs | SourceProvenanceID | sourceLineRanges |
|---|---|---|---|---|---|---|---|
| C-01 | **Battle** | The corpus's central closed unit: starts when two sides face each other, ends when one side can no longer act, nothing enters partway and nothing leaks out. Everything else in the corpus is scoped to it. | KEEP | SD-01, SD-02, SD-05 | U01-03, U01-17, U02-01, U02-02, U02-03, U02-04, U05-04, U05-11 | SP-U01-03 | SD-01:12-19; SD-01:87-93; SD-02:1-5; SD-02:6-12; SD-02:13-15; SD-02:16-21; SD-05:17-19; SD-05:54-58 |
| C-02 | **Turn** | The interior span in which the player spends capacity and actions resolve one at a time, each fully before the next. Distinct from the boundary that closes it. | KEEP | SD-02 | U02-06, U02-10, U02-11 | SP-U02-06 | SD-02:27-33; SD-02:57-62; SD-02:63-69 |
| C-03 | **Turn boundary** | Explicitly named as where time breaks and the only place state is settled; lingering effects act, one-turn things expire and the next act is announced here. | KEEP | SD-02, SD-03, SD-04 | U02-06, U03-07, U03-11, U04-02 | SP-U02-06 | SD-02:27-33; SD-03:34-40; SD-03:55-60; SD-04:7-13 |
| C-04 | **Resolution order** | The fixed five-step order that is never reversed; two of its placements were settled deliberately and it is what makes ties impossible. | KEEP | SD-02, SD-03, SD-05 | U02-07, U02-08, U02-09, U03-06, U05-03 | SP-U02-07 | SD-02:34-43; SD-02:44-51; SD-02:52-56; SD-03:29-33; SD-05:14-16 |
| C-05 | **Capacity** | The fixed amount spent each turn, returning to the same amount and never accumulating. Two names across the corpus for one thing — grouped here as one candidate, not recorded twice. | KEEP | SD-01, SD-02, SD-06 | U01-06, U01-09, U02-05, U02-10, U02-11, U06-03 | SP-U01-06 | SD-01:28-30; SD-01:45-47; SD-02:22-26; SD-02:57-62; SD-02:63-69; SD-06:12-20 |
| C-06 | **Action** | The unit the player chooses, carrying a value and a cost; six exist and all six must, each answering a different question. | KEEP | SD-01, SD-02, SD-04, SD-06 | U01-02, U01-07, U01-08, U01-10, U01-11, U02-03, U02-10, U04-10, U06-03 | SP-U01-02 | SD-01:6-11; SD-01:31-35; SD-01:36-44; SD-01:48-58; SD-01:59-64; SD-02:13-15; SD-02:57-62; SD-04:54-59; SD-06:12-20 |
| C-07 | **Harm** | The declared value less the value standing against it, floored at zero; the subtraction the whole game is counted in. | KEEP | SD-01, SD-03 | U01-08, U01-10, U03-01, U03-02, U03-03, U03-10 | SP-U01-08 | SD-01:36-44; SD-01:48-58; SD-03:1-5; SD-03:6-11; SD-03:12-17; SD-03:51-54 |
| C-08 | **Guard** | A value absorbing harm arriving this turn in place of life, gone entirely at the next turn whether used or not; expires on a clock rather than on use. | KEEP | SD-01, SD-02, SD-03, SD-04, SD-06 | U01-08, U01-10, U01-13, U01-15, U02-05, U02-08, U03-03, U03-07, U03-08, U03-09, U03-10, U03-12, U04-04, U06-03 | SP-U01-08 | SD-01:36-44; SD-01:48-58; SD-01:71-74; SD-01:80-83; SD-02:22-26; SD-02:44-51; SD-03:12-17; SD-03:34-40; SD-03:41-46; SD-03:47-50; SD-03:51-54; SD-03:61-66; SD-04:17-21; SD-06:12-20 |
| C-09 | **Lingering effect** | Carries a remaining count, acts once at each turn end, is not stopped by guard, and stacks in count rather than in force. | KEEP | SD-01, SD-02, SD-03, SD-06 | U01-08, U01-10, U01-15, U02-05, U02-07, U02-08, U03-11, U03-12, U03-13, U03-14, U06-03 | SP-U01-08 | SD-01:36-44; SD-01:48-58; SD-01:80-83; SD-02:22-26; SD-02:34-43; SD-02:44-51; SD-03:55-60; SD-03:61-66; SD-03:67-72; SD-03:73-74; SD-06:12-20 |
| C-10 | **Life** | What harm reduces and what reaching zero ends the battle on; once reduced it stays reduced. | KEEP | SD-02, SD-03, SD-05, SD-06 | U02-03, U03-06, U03-09, U05-02, U06-03 | SP-U02-03 | SD-02:13-15; SD-03:29-33; SD-03:47-50; SD-05:6-13; SD-06:12-20 |
| C-11 | **Opponent** | The other side; three exist, each hard along a different axis rather than by holding more life or striking harder. | KEEP | SD-01, SD-04 | U01-12, U01-13, U01-14, U01-15, U04-10 | SP-U01-12 | SD-01:65-70; SD-01:71-74; SD-01:75-79; SD-01:80-83; SD-04:54-59 |
| C-12 | **Announcement** | The act declared at each turn's end for the next turn, carrying what it does, how much, and how many turns away, always as an exact number. | KEEP | SD-01, SD-02, SD-04, SD-06 | U01-04, U02-07, U02-08, U04-01, U04-02, U04-03, U04-04, U06-03 | SP-U01-04 | SD-01:20-23; SD-02:34-43; SD-02:44-51; SD-04:1-6; SD-04:7-13; SD-04:14-16; SD-04:17-21; SD-06:12-20 |
| C-13 | **Opponent order** | The fixed sequence the opponent walks and returns to the beginning of, unchanged by what the player did; what opponents differ by. | KEEP | SD-01, SD-02, SD-04 | U01-13, U01-16, U02-03, U04-09, U04-10, U04-11 | SP-U01-13 | SD-01:71-74; SD-01:84-86; SD-02:13-15; SD-04:47-53; SD-04:54-59; SD-04:60-63 |
| C-14 | **Preparation (multi-turn act)** | An act fixing a number and a deadline at once, during which the opponent does nothing else and the remaining count is visible decreasing. | KEEP | SD-01, SD-04 | U01-14, U04-04, U04-05, U04-07, U04-08 | SP-U01-14 | SD-01:75-79; SD-04:17-21; SD-04:22-26; SD-04:35-43; SD-04:44-46 |
| C-15 | **Cancellation** | The one exception to the honoured announcement: the act is erased, gone rather than deferred, subtracting permanently from what the opponent will ever do. | KEEP | SD-01, SD-04 | U01-08, U01-10, U01-14, U04-06, U04-07, U04-08 | SP-U01-08 | SD-01:36-44; SD-01:48-58; SD-01:75-79; SD-04:27-34; SD-04:35-43; SD-04:44-46 |
| C-16 | **Win condition** | Fixed when a battle opens and settled at its close: opponent's life at zero wins, player's loses, and there is no other way. | KEEP | SD-01, SD-02, SD-03, SD-05 | U01-18, U02-02, U02-03, U03-06, U03-14, U05-01, U05-02 | SP-U01-18 | SD-01:94-99; SD-02:6-12; SD-02:13-15; SD-03:29-33; SD-03:73-74; SD-05:1-5; SD-05:6-13 |
| C-17 | **Solvable battle** | Explicitly defined: at least one ordering of actions wins from the opening state, and the maker must know it and must not ship without knowing. | KEEP | SD-03, SD-05 | U03-05, U05-01, U05-05, U05-06, U05-07, U05-08 | SP-U03-05 | SD-03:24-28; SD-05:1-5; SD-05:20-26; SD-05:27-31; SD-05:32-36; SD-05:37-42 |
| C-18 | **Restart** | What a loss returns the battle to, total and free; how the game is learned, and the recovery for a mistake that cannot be taken back. | KEEP | SD-02, SD-05 | U02-12, U05-01, U05-09, U05-10, U05-11 | SP-U02-12 | SD-02:70-73; SD-05:1-5; SD-05:43-48; SD-05:49-53; SD-05:54-58 |
| C-19 | **The visible** | What is shown: it must carry every value the count needs, as exact numbers, showing change and absence, and may say only what the rules already settled. | KEEP | SD-01, SD-06, SD-07 | U01-19, U01-20, U01-21, U01-22, U06-01, U06-02, U06-03, U06-04, U06-05, U06-06, U06-07, U06-08, U06-09, U06-10, U06-11, U07-15 | SP-U01-19 | SD-01:100-104; SD-01:105-109; SD-01:110-112; SD-01:113-116; SD-06:1-5; SD-06:6-11; SD-06:12-20; SD-06:21-26; SD-06:27-29; SD-06:30-33; SD-06:34-38; SD-06:39-45; SD-06:46-53; SD-06:54-56; SD-06:57-60; SD-07:78-81 |
| C-20 | **Playthrough** | Three contests in sequence with no branching and no route to choose; the whole of one run of the game. | KEEP | SD-01 | U01-02, U01-17 | SP-U01-02 | SD-01:6-11; SD-01:87-93 |
| C-21 | **No drawing point** | Stated as an absence of a mechanism rather than a setting, and the ground every other guarantee rests on: same state and same choices always produce the same result. | KEEP | SD-01, SD-03, SD-05 | U01-03, U01-05, U03-04, U03-05, U05-06 | SP-U01-03 | SD-01:12-19; SD-01:24-27; SD-03:18-23; SD-03:24-28; SD-05:27-31 |
| C-22 | **Visual material** | The imagery on the screen, carrying identity and not magnitude — one icon each — and having an origin and terms. | KEEP | SD-01, SD-06, SD-07 | U01-21, U06-10, U07-01, U07-08 | SP-U01-21 | SD-01:110-112; SD-06:54-56; SD-07:1-6; SD-07:37-42 |
| C-23 | **Usage terms** | Known by kind rather than by name, divided on three axes, with unmarked material treated as terms-unknown and therefore unusable. | KEEP | SD-07 | U07-01, U07-02, U07-03, U07-04, U07-05, U07-06, U07-07, U07-09, U07-14 | SP-U07-01 | SD-07:1-6; SD-07:7-12; SD-07:13-19; SD-07:20-24; SD-07:25-28; SD-07:29-32; SD-07:33-36; SD-07:43-50; SD-07:72-77 |
| C-24 | **Origin of visual material** | Made, received or generated; recorded at the moment of taking because it cannot be reconstructed at any later one. | KEEP | SD-07 | U07-07, U07-08, U07-09, U07-10, U07-11 | SP-U07-07 | SD-07:33-36; SD-07:37-42; SD-07:43-50; SD-07:51-54; SD-07:55-58 |
| C-25 | **Typeface** | A part rather than a decoration in a game that is mostly text and numbers; carries its own terms and a coverage condition images do not. | KEEP | SD-01, SD-07 | U01-20, U07-01, U07-12, U07-13, U07-14, U07-15 | SP-U01-20 | SD-01:105-109; SD-07:1-6; SD-07:59-65; SD-07:66-71; SD-07:72-77; SD-07:78-81 |
| C-26 | **Winning ordering** | Genuinely borderline. It has real standing — it is walked, written down with life totals at each step, and several may exist — but it may be a field of C-17 Solvable battle rather than its own identity. The evidence neither clearly admits it nor clearly duplicates; not forcing a guess. | MANUAL | SD-05 | U05-05, U05-07, U05-08 | SP-U05-05 | SD-05:20-26; SD-05:32-36; SD-05:37-42 |
| C-27 | **Remaining count** | Genuinely borderline. It is named identically on a lingering effect and on a preparation and appears on the required-on-screen list in its own right, but it may be a shared field of C-09 and C-14 rather than a separate identity. | MANUAL | SD-03, SD-04, SD-06 | U03-11, U03-13, U04-03, U04-05, U06-03, U06-04 | SP-U03-11 | SD-03:55-60; SD-03:67-72; SD-04:14-16; SD-04:22-26; SD-06:12-20; SD-06:21-26 |
| C-28 | **Character coverage** | Genuinely borderline. The corpus marks it out as the one condition a typeface carries that images do not, which argues for standing; but it may be a property of C-25 Typeface rather than its own identity. | MANUAL | SD-07 | U07-12, U07-13 | SP-U07-12 | SD-07:59-65; SD-07:66-71 |
| C-29 | **Nothing carries between battles** | Genuinely borderline. It is settled three times across the corpus and load-bearing for verifiability, but it is stated as a rule rather than as a noun-named unit, so whether it registers as an identity is not clearly decidable on this evidence. | MANUAL | SD-01, SD-02, SD-05 | U01-05, U01-18, U02-05, U05-09 | SP-U01-05 | SD-01:24-27; SD-01:94-99; SD-02:22-26; SD-05:43-48 |

---

## RegistryCollapse

*Composite-local projection, written as an artifact SECTION before landing. Projects the COLLAPSE rows out of the settled dispositions.*

**Empty this run — 0 rows.**

This is a fact read off the run, not an omission. `candidate_adjudication` resolved duplicate/collapse against the FROZEN `_identity` registry snapshot bound at admission, and that snapshot is empty — zero registered identities. With nothing in the registry to collapse onto, the verdict `reject-as-duplicate` was unreachable, so no candidate settled to COLLAPSE and no collapse target exists to record. The section is recorded as empty; **no rows were fabricated to populate it.**

| candidateID | candidate | collapse target (existing registry identity) | SourceDocumentLinks | SourceUnitIDs | SourceProvenanceID | sourceLineRanges |
|---|---|---|---|---|---|---|
| *(none)* | — | — | — | — | — | — |

---

## DropLog

*Composite-local projection, written as an artifact SECTION before landing. Projects the DROP rows out of the settled dispositions.*

**10 rows.** Each carries its drop reason and the four source-link fields stamped at E6, carried read-only. Nine of the ten are units the corpus names precisely **in order to settle that they do not exist** — a score, a draw, a turn limit, balance, fleeing, a mid-battle save, a takeback, a hidden variable, sound — and one, the lamp, is a unit the corpus explicitly strips of rule-force. Being named to be denied is not the same as being a unit the system registers.

| candidateID | candidate | drop reason | SourceDocumentLinks | SourceUnitIDs | SourceProvenanceID | sourceLineRanges |
|---|---|---|---|---|---|---|
| C-30 | **The lamp** | The corpus itself denies it structural force: it is capacity made visible, and removing the image would leave the rule unchanged. Its meaning is already carried by C-05 Capacity; what remains is an image, not a unit the corpus structures around. | SD-01 | U01-06, U01-19 | SP-U01-06 | SD-01:28-30; SD-01:100-104 |
| C-31 | **Score** | Named only to settle that it does not exist — no score, grade or record is kept, and a score would put a second question under the first. There is no such unit in the system to register. | SD-05 | U05-02 | SP-U05-02 | SD-05:6-13 |
| C-32 | **Draw** | Named only to settle that it cannot form: fixed resolution order determines which side reached zero first, so no tie exists and no tie-break rule is needed. | SD-03, SD-05 | U03-06, U05-03 | SP-U03-06 | SD-03:29-33; SD-05:14-16 |
| C-33 | **Turn limit** | Named only to settle its absence — no turn limit ends a battle and taking long does not lose it. Nothing in the system to register. | SD-05 | U05-02 | SP-U05-02 | SD-05:6-13 |
| C-34 | **Balance** | Explicitly refused: the game has no notion of balance, and making a battle contains no tuning pass. Named in order to be denied. | SD-05 | U05-06 | SP-U05-06 | SD-05:27-31 |
| C-35 | **Fleeing** | Named only to settle its absence — a battle begun is finished, with no withdrawing and no returning to it later in a better state. | SD-05 | U05-04 | SP-U05-04 | SD-05:17-19 |
| C-36 | **Mid-battle save** | Named only as a thing that does not exist and as the reason the restart is total; a hypothetical the corpus rules out, not a unit it structures around. | SD-05 | U05-11 | SP-U05-11 | SD-05:54-58 |
| C-37 | **Takeback** | Named only to be excluded: an action already resolved cannot be taken back. The real unit is C-18 Restart, which is what recovery actually runs through. | SD-02 | U02-12 | SP-U02-12 | SD-02:70-73 |
| C-38 | **Hidden variable** | Named only to settle that there are none, and therefore that no impression on screen could be tracking one. Nothing to register. | SD-06 | U06-09 | SP-U06-09 | SD-06:46-53 |
| C-39 | **Sound** | Named only to settle that no information rides on it and that a player with the volume off is playing the same game. It carries nothing the rules settle. | SD-01, SD-06 | U01-22, U06-06 | SP-U01-22 | SD-01:113-116; SD-06:30-33 |

---

## counts

*Composite-local projection over ALL settled rows, written as an artifact SECTION before landing. No tally skill and no assembly skill was used; this is the composite's own projection.*

**Boundary and `_Source`**

| quantity | count |
|---|---|
| documents supplied in `_input/_document` | 7 |
| documents admitted (`.gitkeep` not a document) | 7 |
| documents with a real `sourceDocumentSha256` recorded | 7 |
| registered identities in the FROZEN `_identity` snapshot at run start | 0 |
| corpus lines covered by source units | 549 |
| source units | 103 |
| source units with resolvable provenance | 103 |
| RAW alignment links (one per unit) | 103 |
| requirement atoms (RAW) | 26 |

**Candidate pipeline**

| quantity | count |
|---|---|
| candidates harvested (four source-link fields stamped) | 39 |
| candidates classified at recognition | 39 |
| — took arm 5-A (not-a-candidate) | 10 |
| — took arm 5-B (candidate) | 29 |
| candidates taking both arms, or neither | 0 |
| grounded (5-B only) | 29 |
| adjudicated (5-B only) | 29 |
| — admit | 25 |
| — defer-to-human | 4 |
| — reject-as-duplicate | 0 |

**Settled dispositions**

| Stage1Status | count | C0-entry |
|---|---|---|
| KEEP | 25 | yes |
| MANUAL | 4 | yes |
| COLLAPSE | 0 | no |
| DROP | 10 | no |
| **total settled** | **39** | — |

**Projections**

| section | rows |
|---|---|
| C0 Roster (KEEP + MANUAL) | 29 |
| RegistryCollapse | 0 |
| DropLog | 10 |

**Arithmetic checks.** 25 + 4 + 0 + 10 = 39 settled = 39 harvested — no candidate lost, none invented. 10 (arm 5-A) + 29 (arm 5-B) = 39 — the per-candidate XOR is total and exclusive. 25 + 4 = 29 = C0 roster rows — the roster is exactly KEEP + MANUAL. 0 + 10 = 10 non-C0 rows, matching RegistryCollapse + DropLog. Every one of the 39 settled rows carries all four source-link fields.

---

## ArtifactLanding

*Appended by E12 consumer half / E13 producer half: `artifact_landing_skill`, after the C0 roster was finalized and read and after the RegistryCollapse / DropLog / counts projections were written as sections.*

- **addressable path**: `C:\Users\jung\Desktop\demo_play_puzzle_battle_game\_artifact\20260808_071951_stage1_source_linked_identity_extraction_artifact.md`
- **path shape**: a single file — this artifact is one node, not a span of several, so a file rather than a folder was chosen
- **vault-relative resolution**: `_artifact/…` resolved under the bound active-vault-root / runRoot `C:\Users\jung\Desktop\demo_play_puzzle_battle_game`. Nothing was written outside runRoot. The clean machinery vault `C:\common_context` was not written to at any point during this run.
- **committed to disk**: yes — written, not held transiently
- **read back**: yes — the file was read back from that path after writing
- **confirmed to exist**: yes — its presence at the path is the evidence this run produced it
- **one artifact only**: this is the ONE file pre-created at Step 0. Every edge caller appended its named section into it. No second artifact was created at any step.
- **locatable and linkable**: yes — Stage 2 locates its inputs in this file **by section heading**, and the headings `## C0 Roster (KEEP + MANUAL)`, `## RegistryCollapse`, `## DropLog` and `## counts` are present verbatim above.

Landing did not name what the outcome amounts to and did not specify the artifact's form; those are the RunID/RequiredForm parts. It persisted and confirmed.

---

## ConformanceCheck

*Appended by E13 consumer half (landed artifact) + E15 (the authored Contract, finalized at member 5 and durably re-read here). `conformance_check_skill` walks EVERY obligation the Contract states against the LANDED artifact — not the draft — and records for each either conformance or the specific way it fails. Nothing was waved through and nothing was rounded to "good enough".*

**Contract obligations walked: 20 of 20. Non-conformances: 0.**

| obligation | walked against the landed artifact | result |
|---|---|---|
| O-01 input_admission | InputAdmission section present; 2 supplied units, each classified `caller-supplied interface input` and bound; frozen snapshot's empty state recorded and its consequence fixed | conforms |
| O-02 stable_key_construction | RunID section present; one value `stage1_candidate_extraction_demo_play_puzzle_battle_game_20260808_071951`, resolving to a single string throughout the file; all four construction rules discharged in order; minted internally, no external runID accepted | conforms |
| O-03 source_structuring | SourceManifest carries `runID` and 7 rows each with a real 64-hex `sourceDocumentSha256`; re-hashing all 7 origin files at check time reproduced all 7 recorded digests (7 matched, 0 mismatched); SourceIndex 7 rows; SourceDocument 7 rows; SourceUnit 103 rows; SourceProvenance 103 rows; SourceAlignment 103 RAW links | conforms |
| O-04 loss-free | Per document the unit line ranges tile `1..N` contiguously — no gap, no overlap — and each document's last unit ends on its true final line (SD-01:119, SD-02:76, SD-03:77, SD-04:66, SD-05:61, SD-06:63, SD-07:87), matching the manifest's recorded line counts. Union of units reconstructs every origin; nothing dropped | conforms |
| O-05 provenance-traceable | All 103 SourceProvenance rows were followed at check time: every origin path exists, every line range lies inside its file, and every range yields exactly the lines it claims. 103 traced, 0 failures. No unit lacks a resolvable trail | conforms |
| O-06 artifact_form_specification | RequiredForm present: 27 named parts, order and arrangement fixed, each marked mandatory or conditional-mandatory, every element stated as shape rather than value | conforms |
| O-07 contract_statement_authoring | Contract present; all 20 parties named, each carrying an input, an output, a condition and a responsibility boundary; terms stated binding, not advisory; form and order referenced rather than restated | conforms |
| O-08 corpus_harvesting | HarvestedCandidates: 39 rows, each traceable to a span the corpus materially carries; aliases grouped into one candidate each (contest→C-01, brightness→C-05, wind-up→C-14, turns away→C-27); harvest-time noise drops recorded explicitly; nothing fabricated | conforms |
| O-09 four-field stamp at the single pre-branch point | All four fields — SourceDocumentLinks, SourceUnitIDs, SourceProvenanceID, sourceLineRanges — present and non-empty on all 39 harvested rows, stamped once at E6 and never re-derived downstream | conforms |
| O-10 concept_recognition XOR | RecognitionResult: 39 rows, 10 on arm 5-A and 29 on arm 5-B; 10 + 29 = 39; no candidate id appears twice; no row took both arms and none took neither | conforms |
| O-11 claim_grounding (5-B) | Grounding: 29 rows, exactly the 5-B set. Each pointer is a provenance locator that resolves into the `_Source` body; no 5-A row appears here | conforms |
| O-12 candidate_adjudication (5-B) | Adjudication: 29 rows, one verdict each from the defined set — 25 admit, 4 defer-to-human, 0 reject-as-duplicate. Novelty checked FIRST against the frozen snapshot; the snapshot holds zero identities, so `reject-as-duplicate` was unreachable and the zero is read off the run rather than chosen. Borderline rows were deferred, not guessed | conforms |
| O-13 disposition_settlement | SettledDispositions: 39 rows. Row-level status tally is exactly 25 KEEP / 4 MANUAL / 0 COLLAPSE / 10 DROP. Each row carries exactly one status from the exhaustive set; none unsettled, none carrying two. C0-entry flag reads off the status on every row. No COLLAPSE row exists, so no collapse target is recorded anywhere | conforms |
| O-14 four fields carried onto EVERY row | All 39 settled rows carry all four fields non-empty, including all 10 DROP rows; verified again on the DropLog projection, where all 10 rows carry them. Values are identical to the E6 stamp — carried read-only, never rewritten | conforms |
| O-15 roster_authoring | `## C0 Roster (KEEP + MANUAL)`: 29 rows. Every row is KEEP or MANUAL — no COLLAPSE or DROP row present. The roster id set and the settled KEEP+MANUAL id set are identical (29 = 29, one-to-one, none omitted, none duplicated). Each row records what, where and role, and each resolves onto a real existing span | conforms |
| O-16 composite-local projection | `## RegistryCollapse` (0 rows, recorded as empty), `## DropLog` (10 rows) and `## counts` all present as artifact SECTIONS, written before landing, projected from the settled records. No tally skill and no assembly skill used | conforms |
| O-17 artifact_landing | The ONE file exists at `_artifact/20260808_071951_stage1_source_linked_identity_extraction_artifact.md`, was read back after writing, and is confirmed present. `_artifact/` holds exactly this one file — no second artifact. All writes resolved under runRoot; `C:\common_context` was never written to | conforms |
| O-18 scored-slot deferral | SourceAlignment `matchConfidence` / `alignmentType` / `A(u,r)`, RequirementAtom `Q(u)>=theta_req` / `obligationType` / `modality`, `AbsorbedByExistingIdentity` and IdentityCandidate `IC(c)>=theta_identity` all appear as explicit NOT-YET-PRODUCIBLE placeholders (417 occurrences). No numeric or categorical value was hand-fabricated into any deferred slot | conforms |
| O-19 conformance_check | This section: all 20 obligations walked against the landed artifact, each recorded individually with the evidence it was checked on. SourceProvenanceID traced back into `_Source`: 103 distinct ids referenced, 103 defined, 0 referenced-but-undefined, and all 103 followed through to real lines in real origin files | conforms |
| O-20 verified_record gate | ConformanceCheck verdict is PASS, so the E14 gate opens and `verified_record` runs. Had any obligation above failed, no VerifiedRunRecord would be written and the run would leave only a failure record | conforms |

**Every obligation is met. No non-conformance to report.**

```text
ConformanceCheck: PASS
  obligations walked : 20 / 20
  non-conformances   : 0
  provenance traced  : 103 / 103 SourceProvenanceID resolved into _Source
  artifact           : _artifact/20260808_071951_stage1_source_linked_identity_extraction_artifact.md
```

---

## VerifiedRunRecord

*Appended by E14 — the composite's terminal PASS-only gate. `conformance_check` reported **PASS**, so `verified_record_skill` was invoked and the run is sealed. On a FAIL this section would be absent and only a failure record would remain under runRoot.*

**SEAL: PASS**

| field | value |
|---|---|
| skill-use event | `stage_1_candidate_extraction_skill` run once, unchanged, as member 1 of the `stage_1_to_4_diagnostic_head` composite |
| runID | `stage1_candidate_extraction_demo_play_puzzle_battle_game_20260808_071951` |
| runRoot | `C:\Users\jung\Desktop\demo_play_puzzle_battle_game` |
| sealed artifact | `C:\Users\jung\Desktop\demo_play_puzzle_battle_game\_artifact\20260808_071951_stage1_source_linked_identity_extraction_artifact.md` |
| named outcome | ONE settled, source-linked, timestamped Stage-1 artifact: 39 candidates settled over 103 provenance-carrying source units from 7 admitted documents, projected into a 29-member C0 roster, an empty RegistryCollapse, a 10-row DropLog and counts |
| grounded claim | the claim that this artifact conforms to its Contract, grounded by the pointer `_artifact/20260808_071951_stage1_source_linked_identity_extraction_artifact.md#ConformanceCheck`, which resolves to the 20-row obligation walk above |
| verified claim | VERIFIED — the grounding pointer was followed and every one of the 20 obligations reads `conforms`; the provenance trace was re-run against the real origin files and returned 103 / 103 |
| verdict | **PASS — run sealed** |

The named outcome and the grounded-and-verified claim converge into this one record; they are not separate deliverables.

**What Stage 2 reads.** This one artifact, and only this one. Its inputs are located **by section heading**, verbatim:

- `## C0 Roster (KEEP + MANUAL)` — 29 rows, the roster proper (KEEP + MANUAL only)
- `## RegistryCollapse` — 0 rows, empty by run data
- `## DropLog` — 10 rows
- `## counts` — the tallies over all settled rows

*End of Stage 1.*
