# Superseded-clause record — the action set's count and membership

Produced by running `_skill/CLAUSE_SUPERSESSION/SKILL.md`. This file is the run's deliverable. It
**quotes** the fallen clause verbatim and does not assert it — the separation the instrument's
load-bearing fact rests on.

---

## Step 1 — record opened before the assertion was touched

| field | value |
|---|---|
| `supersession_id` | `SUP-20260810-ACTION_SET-count-membership` |
| `opened_at` | 2026-08-09T17:25:13Z (2026-08-10 02:25 +0900) |
| `record_seat` | `_artifact/20260810_action_set_count_supersession_record.md` |
| `seat_source` | `chosen_by_the_performing_build` |

`record_seat` and `seat_source` are **described and not scored**. No convention is invented here and
none is claimed to exist. This build followed the single precedent of
`_artifact/20260809_action_band_clause_2_supersession_record.md`, which itself records that it chose
`_artifact/` from three precedented seats and that nothing fixes the choice. A precedent of one is
not a convention: `_validation/cycle_005.md` § 15(f) says in its own bytes that "a second
application will either follow the precedent or contradict it, and nothing decides which". This is
the second application and it followed. **C3b therefore stands `unrun` regardless** (step 14).

Every field below attaches to `supersession_id: SUP-20260810-ACTION_SET-count-membership`. Nothing
attaches to an id that was not written first. This block was written to disk before any file in this
vault was edited.

---

## Step 2 — subject and spans, fixed by reading

| field | value |
|---|---|
| `assertion_path` | `_input/_document/the_game_this_corpus_describes_2026_08_07.md` |
| `assertion_exists_now` | yes |
| `assertion_will_exist_after` | yes |
| `subject_kind` | a corpus source document, section `## What actions the player has`, opening with a compound clause and continuing into a table and three commentary paragraphs (recorded, **not scored**) |

`span_found_by` is `read` on every row. Each was found by reading the section end to end. No line
number, offset or trusted address appears in this table, per step 2's refusal.

| `span_id` | `quoted_text` | `locatable_by_description` | `span_found_by` |
|---|---|---|---|
| `S-1` | "**Six, each answering a different question**, and all six must exist for each opponent to be a different problem." | the opening sentence of `## What actions the player has`, standing alone above the action table | `read` |
| `S-2` | "\| **Rattle** \| 2 \| erases the act the opponent announced, where that act is aimed at the player \|" | the fifth data row of the action table in that section | `read` |
| `S-3` | "Rattle does no harm at all and costs 2, so using it on a *strikes for 6* removes 6 at a price that would have bought 12 of Cut; against a *prepares — 3 turns — strikes for 14* it removes 14." | inside the per-action commentary paragraph beginning "Cut is the baseline", between the Rot sentence and the Mend sentence | `read` |
| `S-4` | "Pierce, Rot and Rattle are each plainly a loss when the situation does not fit" | the opening of the paragraph on what makes the list a problem rather than a menu | `read` |
| `S-5` | "at six the reading stays legible, at twelve several would overlap enough that pressing roughly the right kind of thing would work" | the close of that same paragraph | `read` |
| `S-6` | "**That has to be true of all six and not of three of them.**" | the opening sentence of the paragraph immediately before the `###` subsection | `read` |

The clause is stated once (`S-1`) and relied on five times more inside its own section — the shape
the instrument was written to expect.

---

## Step 3 — division by fact

| field | value |
|---|---|
| `clause_id` | `the_game_this_corpus_describes · What actions the player has · opening clause` |
| `fallen_part` | the **count** — that the set numbers six — and the **membership** — that the six are Cut, Hold, Pierce, Rot, **Rattle** and Mend, and that *all six must exist* for each opponent to be a different problem. |
| `standing_parts[]` | (a) *each answering a different question* — that the set is a set of distinct questions and not a menu; (b) everything this document says about Cut, Hold, Pierce, Rot and Mend — their brightness, what each does, and the reading that each is plainly a loss when the situation does not fit. |
| `division_basis` | named off the defeater's own bytes, below. Not `division_by_taste`; the run continues. |

`division_basis`, stated in full. The defeater is a decision, and its bytes are one sentence:

> "흔들기가 문제면 흔들기를 지우면 되잖아요"  ("if Rattle is the problem, delete Rattle")

That sentence fixes both edges of the defeat by itself, and it does so by naming exactly one member:

- it names **Rattle** and nothing else. Nothing in it reaches Cut, Hold, Pierce, Rot or Mend, so
  standing part (b) is untouched by the decision's own words;
- it says **delete** — not re-price, not re-aim, not condition. A deletion of one member of an
  enumerated set of six is arithmetic: the count becomes five and the membership loses one name.
  The defeat therefore stops exactly at the count and the membership, because those are the only two
  things a deletion of one member can reach;
- it says nothing whatever about what the remaining entries answer, so *each answering a different
  question* is not in the decision's reach either. That clause is a claim about the **relation among**
  the entries, and deleting a member leaves the relation asserted of the survivors.

The grounds the decision rests on are already in this vault's bytes and are cited rather than argued:

> **Three clauses of this corpus are jointly unsatisfiable**: that the opponent announces one act per
> turn and always performs it; that an action exists which erases the announced act outright, at a
> price that does not depend on what was announced; and that no winning ordering may avoid a battle's
> named act. Any two can be kept.
> — `_input/_document/what_decides_the_outcome_and_what_a_solvable_fight_means_2026_08_07.md`,
> § *What the walking found…*

> \| The One That Repeats \| 3,360 \| **0** \| / \| The One That Winds Up \| 3,200 \| **0** \| /
> \| The One That Wraps Itself \| 1,680 + 560 + 240 \| **0** \|
> — `_validation/cycle_005.md` § 3, the 8,240 opponent configurations swept, none both solvable and
> asking while Rattle stood

The corpus names three candidate resolutions there. The operator has taken a **fourth** — deleting
the erasing action itself — which retires the **second** of the three named clauses by removing the
action that instantiates it. That is a decision about what this game is, which is precisely what the
corpus says the resolution has to be, and it is not a correction this instrument made.

The operator also said, and it is recorded here because it is why this instrument was used at all,
that the six-count clause "is mine, not law", and directed that it be retired with
`CLAUSE_SUPERSESSION` rather than by quietly editing prose.

---

## Step 4 — the wording taken down now, the defeater named, the defeat dated

| field | value |
|---|---|
| `defeater_named` | a decision by the operator of this project to remove the action Rattle from the game entirely |
| `defeat_date` | **2026-08-10** |
| `date_kind` | **`date_of_the_defeating_event`** |
| `captured_at` | 2026-08-09T17:25:13Z (2026-08-10 02:25 +0900) |
| `defeater_kind` (described, no admissibility test run) | a decision by the artefact's own author, made on a date the decision itself carries — not an amendment to a cited source, and not a condition noticed late |

`wording_verbatim` — the clause as it stood, taken down here before any location was touched:

> **Six, each answering a different question**, and all six must exist for each opponent to be a
> different problem.

and its five reliances inside the same section, verbatim:

> | **Rattle** | 2 | erases the act the opponent announced, where that act is aimed at the player |

> Rattle does no harm at all and costs 2, so using it on a *strikes for 6* removes 6 at a price that
> would have bought 12 of Cut; against a *prepares — 3 turns — strikes for 14* it removes 14.

> Pierce, Rot and Rattle are each plainly a loss when the situation does not fit

> at six the reading stays legible, at twelve several would overlap enough that pressing roughly the
> right kind of thing would work

> **That has to be true of all six and not of three of them.**

The defeater, verbatim:

> "흔들기가 문제면 흔들기를 지우면 되잖아요"

**Why `date_kind` is `date_of_the_defeating_event` and not `date_of_noticing`.** The defeater here is
an **event** — a decision taken, not a source that merely stopped saying something. The decision
carries its own date, 2026-08-10, and that date is the date the clause lost force, not the date the
loss was noticed. **C3a is therefore not degraded on this run**, and that is a property of this
defeater and not a merit of this run: the prior application of this instrument recorded
`date_of_noticing` and was degraded accordingly.

---

## Step 5 — retention written as a prohibition, before any removal was planned

| field | value |
|---|---|
| `assertion_retained_at_path` | `_input/_document/the_game_this_corpus_describes_2026_08_07.md` — the same path step 2 wrote |

External grounds — things resting on a **surviving** part of this assertion, from outside its own
document:

| `ground_id` | `dependant_path` | `resting_on_clause` | `outside_own_chain` |
|---|---|---|---|
| `G-1` | `_identity/QUESTION_INESCAPABILITY.md` | standing part (a) — "Each opponent is built to put one question"; the whole predicate presupposes the set being a set of distinct questions | yes |
| `G-2` | `_identity/ACTION_BAND.md` and its whole chain | standing part (b) and the set's existence as a choosable row; its inventory, its M2 pair count and its M6 position set are all indexed on the members | yes |
| `G-3` | `_identity/EXPLANATION_PLACE.md` and its whole chain | standing part (b) — the per-act explanation entries, one per surviving member | yes |
| `G-4` | `_identity/PLAYER_FACING_NAME.md` and its chain | standing part (b) — the surviving actions are its **degenerate entity**, the referent whose corpus designation already reads as a name | yes |
| `G-5` | `_identity/SCENE.md` / `_task/scene_task.md` | standing part (b) — "the actions with their costs to the bottom band" as one of a closed region set | yes |
| `G-6` | `_identity/HARM.md`, `_identity/GUARD.md`, `_identity/CAPACITY.md`, `_identity/LINGERING_EFFECT.md` | standing part (b) — the quantities Cut, Hold, Pierce, Rot and Mend deliver and charge | yes |
| `G-7` | `_identity/NUMERAL_KIND_DISCRIMINATION.md` and its chain | standing part (b) — the two co-present numerals on each surviving control | yes |

**Polarity, fixed here for the whole check set.** Overshoot and undershoot are failures of the same
kind. No severity ordering is recorded among the six failure shapes, and no repair below was chosen
as the lesser of two. Deleting this corpus document, or emptying `## What actions the player has`,
would not have scored badly; it would have performed a different operation, and `G-1`…`G-7` show
what that operation would have destroyed.

---

## Step 6 — search territory, enumerated by path

`closure_claimed: no` — fixed field. A location that arrived at this content by another route —
restating the count independently, or counting the members off a build rather than off this
document — asserts the clause and stands outside all three territories. This is the honest response
and not a repair.

| `territory` | `path` | `listed_by` |
|---|---|---|
| `assertion_own_file` | `_input/_document/the_game_this_corpus_describes_2026_08_07.md` | the assertion named in step 2 |
| `derived_stage` | `_identity/ACTION_BAND.md` | the instruction that opened this run; confirmed by reading |
| `derived_stage` | `_goal/action_band_goal.md` | the chain's forward pointers, followed one file at a time |
| `derived_stage` | `_task/action_band_task.md` | as above |
| `derived_stage` | `_knowledge/action_band_knowledge.md` | as above |
| `derived_stage` | `_method/action_band_method.md` | as above |
| `derived_stage` | `_skill/ACTION_BAND/SKILL.md` | as above |
| `derived_stage` | `_identity/EXPLANATION_PLACE.md` | the instruction that opened this run; confirmed by reading |
| `derived_stage` | `_goal/explanation_place_goal.md` | the chain's forward pointers |
| `derived_stage` | `_task/explanation_place_task.md` | as above |
| `derived_stage` | `_knowledge/explanation_place_knowledge.md` | as above |
| `derived_stage` | `_method/explanation_place_method.md` | as above |
| `derived_stage` | `_skill/EXPLANATION_PLACE/SKILL.md` | as above |
| `derived_stage` | `_identity/NUMERAL_KIND_DISCRIMINATION.md` | the instruction that opened this run; confirmed by reading |
| `derived_stage` | `_goal/numeral_kind_discrimination_goal.md` | the chain's forward pointers |
| `derived_stage` | `_task/numeral_kind_discrimination_task.md` | as above |
| `derived_stage` | `_knowledge/numeral_kind_discrimination_knowledge.md` | as above |
| `derived_stage` | `_method/numeral_kind_discrimination_method.md` | as above |
| `derived_stage` | `_skill/NUMERAL_KIND_DISCRIMINATION/SKILL.md` | as above |
| `derived_stage` | `_identity/PLAYER_FACING_NAME.md` + `_goal` / `_task` / `_knowledge` / `_method` / `_skill` | found by a lead-generator text run, then **read** file by file |
| `derived_stage` | `_identity/QUESTION_INESCAPABILITY.md` + `_goal` / `_knowledge` / `_method` / `_skill` | as above |
| `derived_stage` | `_identity/UNBEGUN_STATE.md`, `_task/unbegun_state_task.md` | as above |
| `derived_stage` | `_task/scene_task.md` | as above |
| `derived_stage` | `_identity/CARRIER_CURRENCY.md` | as above |
| `derived_stage` | `_identity/CANCELLATION.md` + `_goal` / `_task` / `_knowledge` / `_method` / `_skill` | reached by reading, because deleting Rattle removes this identity's only referent — see step 11 and the closing note |
| `inbound_citer` | `_identity/CLAUSE_SUPERSESSION.md` and its chain | the instrument's own files, which quote the corpus for the prior case |
| `inbound_citer` | `_artifact/20260809_action_band_clause_2_supersession_record.md` | the prior supersession's record, which quotes the corpus |
| `inbound_citer` | `_rule/_validation/*` (eight files) | found by lead generator, then read: their "six" is a six-point pipeline validation scope and has no relation to the action set. Out of subject. |

Paths bound **where to look**. Reading decided **what is there** — step 7.

### Out of authority, enumerated here and disposed at step 11

| `path` | why it is out of authority |
|---|---|
| `_artifact/stage1*`, `stage2*`, `stage3*`, `stage4*`, `stage5*` | the sealed record of a completed pipeline run. `_artifact/stage5_stage3_patch_instruction.md` § *DoNotChange* forbids modifying the sealed artifacts in its own bytes, and `_validation/cycle_005.md` § 6 quotes it. A sealed run's account is a record of what a run did, not a standing assertion of the present design. |
| `_validation/cycle_002.md` … `cycle_005.md` | dated run accounts. Each is an account of the vault's state at a past moment; changing one would make it a false account of that moment. They quote the count without asserting it as the present design. |
| `README.md` | excluded by the instruction that opened this run, and not read as a live chain member. |

---

## Step 7 — the reading, written down as a reading

`completeness_claimed: no`. No rule makes the three appearances recognisable; two competent readings
can differ without either being wrong; this run can be discharged in full with a location nobody
looked at hard enough still standing.

`found_by` is `read_in_full` for the twenty-one chain files read end to end, and `read_in_section`
for the rest, each read in its surrounding section. A text run was used **only** as a lead generator
producing candidate paths to go and read. No row below is entered from a text match, and no text run
appears as a check outcome anywhere in this record.

### Locations that assert the fallen part

| `location_id` | `territory` | `path` | `appearance` | `evidence` |
|---|---|---|---|---|
| `L-01a` | `assertion_own_file` | corpus § *What actions the player has* | `quoted` | the opening sentence, `S-1` |
| `L-01b` | `assertion_own_file` | same section | `quoted` | the Rattle table row, `S-2` |
| `L-01c` | `assertion_own_file` | same section | `fallen_part_of_partly_defeated` | the commentary paragraph, `S-3` — the Rattle sentence stands between the Rot and Mend sentences, both of which rest on a surviving part |
| `L-01d` | `assertion_own_file` | same section | `fallen_part_of_partly_defeated` | `S-4` — "Pierce, Rot and Rattle are each plainly a loss": Pierce and Rot survive, Rattle does not, in one sentence |
| `L-01e` | `assertion_own_file` | same section | `consequence` | `S-5` — "at six the reading stays legible" carries the count inside an argument about legibility |
| `L-01f` | `assertion_own_file` | same section | `quoted` | `S-6` — "all six and not of three of them" |
| `L-02` | `derived_stage` | `_identity/ACTION_BAND.md` | `consequence` | *What it IS* — "the six choosable actions", "a band, not six labelled cards", "The six read as a single row"; *What it is NOT* — "What the six do" |
| `L-03` | `derived_stage` | `_goal/action_band_goal.md` | `consequence` | *Why this and not something wider* — "what the six actions do, cost or are worth" |
| `L-04a` | `derived_stage` | `_task/action_band_task.md` | `consequence` | the file's own title — "one band of **six** wordless entries" |
| `L-04b` | `derived_stage` | `_task/action_band_task.md` | `consequence` | step 1 — "not six panels… the six entries… Six separately bordered containers are six things to read" |
| `L-04c` | `derived_stage` | `_task/action_band_task.md` | `consequence` | step 8's emitted inventory — "for each of the six" — and *What the task is not* |
| `L-05` | `derived_stage` | `_knowledge/action_band_knowledge.md` | `quoted` | the fifth presupposition — "That the **six** are a small enough set to be held by shape… the corpus's own reason for stopping at six" |
| `L-06a` | `derived_stage` | `_method/action_band_method.md` | `consequence` | step 1 — "Six rows, one per action… `position` is an integer 1–6" |
| `L-06b` | `derived_stage` | `_method/action_band_method.md` | `consequence` | M2 — "all **15** pairs of the six shapes". 15 is C(6,2): the count carried as arithmetic with none of the clause's wording |
| `L-06c` | `derived_stage` | `_method/action_band_method.md` | `consequence` | M4, M6, step 9 and the stop rule — "the six sit inside one band", "the six positions", "the six rows", "six entries that look loose" |
| `L-07a` | `derived_stage` | `_skill/ACTION_BAND/SKILL.md` | `consequence` | the YAML `description` — "Build the six actions… rather than six labelled cards… a six-row inventory… six containers" |
| `L-07b` | `derived_stage` | `_skill/ACTION_BAND/SKILL.md` | `consequence` | procedure step 1 ("six rows… 1–6"), M2 ("All 15 pairs"), M4, and the Boundary |
| `L-08a` | `derived_stage` | `_identity/EXPLANATION_PLACE.md` | `quoted` | clause 3 — "Each of the six acts — Cut, Hold, Pierce, Rot, **Rattle**, Mend — named and said what it does… that Rattle removes what was announced instead of doing harm". Count **and** membership in one bullet |
| `L-08b` | `derived_stage` | `_identity/EXPLANATION_PLACE.md` | `consequence` | failure 1 ("The six shapes and two bare numerals"), failure 5 ("Fewer than the six named; or a bare list of six names"), *Not `ACTION_BAND`* ("six labelled cards"), *Not `PLAYER_FACING_NAME`* ("all six acts"), unsettled 4 ("the six acts explained") |
| `L-08c` | `derived_stage` | `_identity/EXPLANATION_PLACE.md` | `consequence` | *Identity / entity boundary* — "**six per-act explanation entries**", and the creation check's "its six act entries" |
| `L-08d` | `derived_stage` | `_identity/EXPLANATION_PLACE.md` | `fallen_part_of_partly_defeated` | *Not the rules and quantities it states* — "What Rattle does is settled by `CANCELLATION`; what a blow takes by `HARM`…": one sentence in which the first clause names a fallen member and the rest rest on surviving parts |
| `L-09` | `derived_stage` | `_goal/explanation_place_goal.md` | `consequence` | first aim ("each of the six acts"), the testability paragraph ("the six acts", "the six named but not explained"), the refutability sentence, unsettled 4 |
| `L-10` | `derived_stage` | `_task/explanation_place_task.md` | `consequence` | the file's own title, step 2 (four occurrences), step 7, step 8, *What the task is not* (twice), unsettled 4 |
| `L-11` | `derived_stage` | `_knowledge/explanation_place_knowledge.md` | `consequence` | the third and fourth presuppositions, the defeater presupposition, and *The load-bearing fact* |
| `L-12` | `derived_stage` | `_method/explanation_place_method.md` | `consequence` | step 3 ("Six rows"), E2 ("the six named but not explained… six names"), step 13 (D) |
| `L-13a` | `derived_stage` | `_skill/EXPLANATION_PLACE/SKILL.md` | `consequence` | the YAML `description` — "the six acts named AND explained", "write six act rows", "E2 the six named and told, never six names" |
| `L-13b` | `derived_stage` | `_skill/EXPLANATION_PLACE/SKILL.md` | `quoted` | procedure step 3 — "Six rows - Cut, Hold, Pierce, Rot, **Rattle**, Mend". Count and membership |
| `L-13c` | `derived_stage` | `_skill/EXPLANATION_PLACE/SKILL.md` | `consequence` | E2, D and the Boundary |
| `L-14` | `derived_stage` | `_identity/NUMERAL_KIND_DISCRIMINATION.md` | `consequence` | *Not `ACTION_BAND`* — "six labelled cards, each with its delivered quantity large at the top-left" |
| `L-15a` | `derived_stage` | `_identity/PLAYER_FACING_NAME.md` | `quoted` | "The six actions — *Cut*, *Hold*, *Pierce*, *Rot*, *Rattle*, *Mend* — are single words that identify without explaining". Count **and** membership |
| `L-15b` | `derived_stage` | `_identity/PLAYER_FACING_NAME.md` | `consequence` | *What the release does NOT license* ("the six actions are exactly that case"), *What it governs* ("the six actions passing"), the two unsettled lines, and *The degenerate entity* |
| `L-16` | `derived_stage` | `_goal/player_facing_name_goal.md` | `consequence` | the release paragraph and the "What the names actually are" line |
| `L-17` | `derived_stage` | `_task/player_facing_name_task.md` | `consequence` | step 3 and the carried-open list |
| `L-18` | `derived_stage` | `_knowledge/player_facing_name_knowledge.md` | `consequence` | the second presupposition, *The load-bearing fact*, and the carried-open list |
| `L-19` | `derived_stage` | `_method/player_facing_name_method.md` | `consequence` | step 5 — "the six single-word actions are the coinciding case" |
| `L-20` | `derived_stage` | `_skill/PLAYER_FACING_NAME/SKILL.md` | `consequence` | procedure step 5 — same sentence |
| `L-21a` | `derived_stage` | `_identity/UNBEGUN_STATE.md` | `quoted` | *Not `EXPLANATION_PLACE`* — quotes that identity's failure 1 **verbatim**, "The six shapes and two bare numerals are all the player is ever given" |
| `L-21b` | `derived_stage` | `_identity/UNBEGUN_STATE.md` | `consequence` | the entity-grain comparison — "`EXPLANATION_PLACE`'s are… six per-act explanation entries" |
| `L-22` | `derived_stage` | `_task/unbegun_state_task.md` | `consequence` | *What the task is not* — "`EXPLANATION_PLACE` owns the six acts explained" |
| `L-23` | `derived_stage` | `_task/scene_task.md` | `consequence` | step 4 — "the six actions with their costs to the bottom band" |
| `L-24` | `derived_stage` | `_identity/QUESTION_INESCAPABILITY.md` | `consequence` and `fallen_part_of_partly_defeated` | the quantifier example ("one winning line takes **Rattle**"); "never the six actions"; "its truth also depends on the six actions"; unsettled 2 ("Hold, **Rattle**, and the Pierce/Rot pair"); *Not `CANCELLATION`…* ("the wind-up opponent's question is when Rattle is used, and cancellation is what Rattle does") |
| `L-25` | `derived_stage` | `_goal/question_inescapability_goal.md`, `_knowledge/question_inescapability_knowledge.md`, `_method/question_inescapability_method.md` | `consequence` | "closed the six actions to it", "the six acts closed to change" (twice in the method) |
| `L-26` | `derived_stage` | `_identity/CARRIER_CURRENCY.md` | `consequence` | "The corpus's fourth condition on correcting the six actions requires…" |

### Locations read and judged **not** to assert the fallen part

Recorded because a reading that only lists hits is not a reading. Each was read and the judgement is
given, so a later reader can disagree with a specific line rather than with a silence.

| path | what is there | judgement |
|---|---|---|
| `_identity/ACTION_BAND.md`, *Superseded clause* block | quotes the corpus § *What this game looks like* sentence "…Cut shows 6 and 1; Hold shows 5 and 1; **Rattle** delivers no quantity of its own and shows only its cost" | **quoting is not asserting** — this block exists to say *this once stood*. The corpus sentence it quotes is still in the corpus, so the quotation is faithful. Left byte-identical |
| `_identity/ACTION_BAND.md`, *Provenance* | quotes "the clause beginning 'The **six** actions stand as **one band of icons** along the bottom'" | a citation reproducing a corpus sentence that still stands verbatim in § *What this game looks like*. Altering the quotation would falsify the citation. Left byte-identical — and the corpus sentence it points at **is** a C1 failure, recorded there rather than here |
| `_identity/NUMERAL_KIND_DISCRIMINATION.md`, *Provenance* | reports what the corpus paragraph "So each entry carries a shape and two numerals" states, including "and that Rattle delivers no quantity of its own and shows only its cost" | a **report of a source's content**, and the source paragraph is outside this run's rewrite scope and still says it. Changing this line while the source stands would make the provenance false. Left; flagged at C1 as pointing at a live failure elsewhere |
| `_goal` / `_task` / `_knowledge` / `_method` / `_skill` of `NUMERAL_KIND_DISCRIMINATION` | read end to end; the concept lives in the relation between two numerals on one control and never enumerates the set | no count and no membership anywhere. Retained unchanged |
| `_skill/QUESTION_INESCAPABILITY/SKILL.md` | read; its one "six" is "Six checks" | the check count, not the action set. Retained unchanged |
| `_identity/UNBEGUN_STATE.md` and chain, "the six shapes", "all six", "Failures 1–6" | the identity's own six **failure shapes** | a different six. Retained unchanged |
| `_identity/CLAUSE_SUPERSESSION.md` and chain, "the six failure shapes", "four of the six" | the instrument's own six failure shapes | a different six. Retained unchanged and forbidden to this run in any case |
| `_identity/CARRIER_CURRENCY.md`, "six walks and six records", "Its entity list is six" | three battles × two checks | a different six. Retained unchanged |
| `_method/composed_line_method.md`, "steps 1–6" | step numbering | not a count of actions |
| `_rule/_validation/*` (eight files) | "Block-form results (six-point scope…)" | a six-point pipeline validation scope. Out of subject entirely |
| `_identity/CANCELLATION.md` and its whole chain | erasure stated abstractly — "the declared act is **erased**"; the word *Rattle* appears nowhere in the chain | it does not name Rattle and does not count the set, so it asserts no part of this clause. **But its referent is gone**; see the closing note. Left byte-identical, and deliberately so |
| `_validation/cycle_002.md` … `cycle_005.md` | report the count and Rattle in findings of past runs | records of findings at past times, quoting without asserting the present design. Out of authority (step 6). Left untouched |
| `_artifact/stage1*`…`stage5*` | the sealed pipeline run | out of authority (step 6). Left untouched |
| `_artifact/20260809_action_band_clause_2_supersession_record.md` | quotes the corpus's Rattle sentence as the prior defeater | a supersession record quoting a defeater verbatim — the same reciprocal this record relies on. Left untouched |

---

## Step 8 — the retained set, at location grain

`location_identity_basis` is `none_available` on every row, and nothing else is admitted while the
vault supplies no location identity surviving an edit to its neighbour. Line numbers were refused at
step 2 and are not reintroduced here. **C4 is degraded accordingly.** No location-identity scheme is
minted at this step.

| `retained_location_id` | `path` | `containing_block` | `resting_on_clause` | `location_identity_basis` |
|---|---|---|---|---|
| `R-01` | corpus § *What actions the player has* | the Cut, Hold, Pierce, Rot and Mend table rows | standing part (b) | `none_available` |
| `R-02` | corpus § *What actions the player has* | the brightness-is-3 paragraph | standing part (b) | `none_available` |
| `R-03` | corpus § *What actions the player has* | the Cut / Hold / Pierce / Rot / Mend sentences of the commentary paragraph | standing part (b) | `none_available` |
| `R-04` | corpus § *What actions the player has* | "which is what makes the list a problem rather than a menu…" through the end of that paragraph | standing part (a) | `none_available` |
| `R-05` | corpus § *What actions the player has* | the whole "That has to be true of…" paragraph after its opening sentence | standing part (a) | `none_available` |
| `R-06` | corpus, every other section | § *What this game is*, § *What a capacity buys*, § *What the opponents are*, § *What one playthrough looks like*, § *What this game looks like*, § *Sources* | outside this clause | `none_available` |
| `R-07` | `_identity/ACTION_BAND.md` | clauses 1 and 3; the *Superseded clause* block; *What it is NOT* bullets 2–5; *Provenance*; *Standing against the existing registry*; front matter | clauses of a different assertion, and standing part (b) | `none_available` |
| `R-08` | `_goal/action_band_goal.md` | both aims; the paid-once-then-flat paragraph; the remaining two exclusions | standing part (b) | `none_available` |
| `R-09` | `_task/action_band_task.md` | steps 2, 3, 4, 5, 6, 7 | standing part (b) | `none_available` |
| `R-10` | `_knowledge/action_band_knowledge.md` | presuppositions 1–4; *What the corpus does not settle*; *The load-bearing fact* | standing part (b) | `none_available` |
| `R-11` | `_method/action_band_method.md` | M1, M3, M5; step 8; the *Note*; the title's "six checks" | standing part (b) | `none_available` |
| `R-12` | `_skill/ACTION_BAND/SKILL.md` | *When to use*; M1, M3, M5, M6; steps 8–9; *Stop rule*; *Honest state*; *Derivation*; the deliverable's "six checks" | standing part (b) | `none_available` |
| `R-13` | `_identity/EXPLANATION_PLACE.md` | clauses 1, 2 and 4; failures 2, 3, 4, 6, 7, 8; the whole *where the place sits* section; unsettled 1–3; *Declaration*; *Provenance* | standing part (b), and clauses of a different assertion | `none_available` |
| `R-14` | `_goal` / `_task` / `_knowledge` / `_method` / `_skill` of `EXPLANATION_PLACE` | every clause about separation, reach, lifecycle, the numeral convention, E1, E3, E4, E5, L, the two closures, and the four unsettled matters | standing part (b) | `none_available` |
| `R-15` | the whole `NUMERAL_KIND_DISCRIMINATION` chain except the one *Not `ACTION_BAND`* card count | K1–K6, the convention block, the occupancy states, the load-bearing fact | standing part (b) | `none_available` |
| `R-16` | the `PLAYER_FACING_NAME` chain | the definition of a name, the release from resemblance, R1–R3, the three refused routes, the six open lines | standing part (b) | `none_available` |
| `R-17` | `_task/scene_task.md` | steps 1, 2, 3, 5, 6, 7 and the rest of step 4's enumeration | outside this clause | `none_available` |
| `R-18` | `_identity/UNBEGUN_STATE.md`, `_task/unbegun_state_task.md` | the four absences, the six failure shapes, everything else | outside this clause | `none_available` |

The grain is the location and not the file. `_task/action_band_task.md` holds `L-04b` and `R-09`
inside **one numbered list**; `_identity/EXPLANATION_PLACE.md` holds `L-08a` between `R-13`'s clause
2 and clause 4 inside **one bulleted list of four**; the corpus's own commentary paragraph holds
`L-01c` and `R-03` inside **one paragraph**, sentence by sentence. *Leave the untouched stages
alone* and *leave the untouched locations alone* are different instructions here, and only the
second is followable.

---

## Step 9 — the defeater question, asked from step 7's list and nothing else

| field | value |
|---|---|
| `separability_asked_from` | `step_7_list` |
| `separates_by` | **`none`** |

Asked: *could these locations in fact have been reached by path — would fixing the assertion's own
file in fact have left nothing anywhere else asserting the clause?*

Answered from the list above and from nothing else. Fixing
`_input/_document/the_game_this_corpus_describes_2026_08_07.md` alone would leave `L-02` through
`L-26` standing — five whole chains and part of three more. Not `directory`: the locations occupy
`_input/_document/`, `_identity/`, `_goal/`, `_task/`, `_knowledge/`, `_method/` and `_skill/`, and
so do the retained ones. Not `file`: every one of the twenty-one chain files listed holds both an
asserting location and a retained one, and so does the corpus section itself. Not `section`: `L-01c`
sits inside one paragraph with `R-03`, `L-04b` sits inside one numbered list with `R-09`, and
`L-08a` sits inside one four-bullet list with `R-13`.

**D is not defeated.** The partition is not idle; this is not an edit. Steps 10–16 have a subject
and were run.

`terminated_by`: recorded at step 16.

---

## Step 10 — each location brought out of asserting the clause

`performer` is a recorded fact and the checks are not entitled to score it.

| field | value |
|---|---|
| `performer` | **the cycle-6 supersession run** |
| `performer_source` | **`chosen by the performing build`** |

The five that remain are **Cut, Hold, Pierce, Rot, Mend**. Every replacement below says *five* and
names Rattle as a member nowhere.

| `location_id` | `end_state` | `rewrite_available` |
|---|---|---|
| `L-01a` | opening sentence now "**Five, each answering a different question**, and all five must exist for each opponent to be a different problem" — the standing part carried through **verbatim** | yes |
| `L-01b` | the Rattle table row removed; the other five rows byte-identical | yes |
| `L-01c` | the Rattle sentence removed from the commentary paragraph; the Cut, Hold, Pierce, Rot and Mend sentences around it byte-identical | yes |
| `L-01d` | now "Pierce and Rot are each plainly a loss when the situation does not fit"; the rest of the sentence, which is standing part (a), carried through verbatim | yes |
| `L-01e` | "at five the reading stays legible"; the twelve-entry comparison untouched | yes |
| `L-01f` | now "**That has to be true of all five and not of three of them.**"; the paragraph after it byte-identical | yes |
| `L-01g` | **added**: a *Superseded clause* note at the end of the section carrying the fallen wording verbatim, the defeater quoted, the date, and a pointer to this record | n/a — an addition, not a rewrite |
| `L-02` | "the five choosable actions", "not five labelled cards", "The five read as a single row… not as five panels read", "What the five do". Clauses 1 and 3 and the *Superseded clause* block untouched | yes |
| `L-03` | "what the five actions do, cost or are worth" | yes |
| `L-04a` | title now "compose one band of **five** wordless entries and hold it still" | yes |
| `L-04b` | step 1 now "not five panels… the five entries… Five separately bordered containers are five things to read"; the one-band-is-one-thing clause verbatim | yes |
| `L-04c` | step 8 "for each of the five"; *What the task is not* "the five actions" | yes |
| `L-05` | fifth presupposition now "That the **five** are a small enough set to be held by shape. Five entries can be learned as five shapes; the corpus's own reason for stopping where it does is that the reading stays legible." The band-of-twelve argument and "the number is settled elsewhere" carried through | yes |
| `L-06a` | step 1 now "Five rows… `position` is an integer 1–5" | yes |
| `L-06b` | M2 now "all **10** pairs of the five shapes" — C(5,2). The size-drawn-on-screen requirement verbatim | yes |
| `L-06c` | M4, M6, step 9 and the stop rule brought to five | yes |
| `L-07a` | YAML `description` rewritten at all four places the count appeared; "six checks" left standing, because that six is M1–M6 | yes |
| `L-07b` | procedure step 1 (five rows, 1–5), M2 (10 pairs), M4, Boundary | yes |
| `L-08a` | clause 3 now "Each of the **five** acts — Cut, Hold, Pierce, Rot, Mend — named and said what it does (that Cut takes life, … that Mend restores and wins nothing)". The numeral-convention half of the same bullet carried through **verbatim** | yes |
| `L-08b` | failure 1 "five shapes"; failure 5 "Fewer than the five named; or a bare list of five names" with "Naming is not telling" verbatim; *Not `ACTION_BAND`* "five labelled cards"; *Not `PLAYER_FACING_NAME`* "all five acts"; unsettled 4 "the five acts explained" | yes |
| `L-08c` | entity boundary "**five** per-act explanation entries"; creation check "its five act entries" | yes |
| `L-08d` | now "What a blow takes is settled by `HARM`; what a guard withstands by `GUARD`; …" — the fallen member's clause removed, every surviving owner in the list carried through unchanged | yes |
| `L-09` | first aim, testability paragraph, refutability sentence and unsettled 4 all at five | yes |
| `L-10` | title, step 2 (all four occurrences), step 7, step 8, both *What the task is not* occurrences, unsettled 4 | yes |
| `L-11` | third and fourth presuppositions, defeater presupposition, load-bearing fact | yes |
| `L-12` | step 3 "Five rows"; E2 "the five named but not explained… five names"; step 13 | yes |
| `L-13a` | YAML `description` at three places | yes |
| `L-13b` | procedure step 3 now "Five rows - Cut, Hold, Pierce, Rot, Mend" | yes |
| `L-13c` | E2, D and the Boundary | yes |
| `L-14` | *Not `ACTION_BAND`* now "five labelled cards, each with its delivered quantity large at the top-left" | yes |
| `L-15a` | now "The five actions — *Cut*, *Hold*, *Pierce*, *Rot*, *Mend* — are single words that identify without explaining"; the three-opponents half of the paragraph verbatim | yes |
| `L-15b` | the four remaining occurrences brought to five | yes |
| `L-16` | release paragraph and the "What the names actually are" line | yes |
| `L-17` | step 3 and the carried-open list | yes |
| `L-18` | second presupposition, load-bearing fact, carried-open list | yes |
| `L-19` | step 5 | yes |
| `L-20` | procedure step 5 | yes |
| `L-21a` | the quoted `EXPLANATION_PLACE` failure 1 brought into line with that file's new bytes, so the quotation stays a quotation of what the cited file now says | yes |
| `L-21b` | "five per-act explanation entries" | yes |
| `L-22` | *What the task is not* — "the five acts explained" | yes |
| `L-23` | step 4 — "the five actions with their costs to the bottom band"; the rest of the enumeration byte-identical | yes |
| `L-24` | **not reached.** Every Rattle occurrence in this file is an *opponent's named question* or a verbatim quotation of a corpus clause a different hand is amending. Recorded at step 11; **counted against C1** | not attempted |
| `L-25` | **not reached.** Same reason: "the six acts closed to change" is a verbatim quotation of the prohibition `_validation/cycle_005.md` § 2c records as already replaced — a different clause's defeat, not this one's. **Counted against C1** | not attempted |
| `L-26` | **not reached.** "correcting the six actions" quotes the price-law repair route, which the same other hand is amending. **Counted against C1** | not attempted |

No `rewrite_available: no` was hit on any location this run reached. Every sentence carrying both a
fallen and a standing part had a rewrite in which the standing part survives — most visibly `L-01a`,
where *each answering a different question* is carried out of a sentence whose count fell; `L-01d`,
where Pierce and Rot survive the sentence Rattle stood in; and `L-08a`, where the numeral-convention
obligation is carried out word for word.

**`L-24`, `L-25` and `L-26` are real gaps and are not smoothed.** They are why C1 comes back
`fails`. Two reasons are recorded and **neither is offered as a discharge**: the instruction that
opened this run forbade pre-empting the hand amending the erasure rules, the opponents' questions
and values, and the price law; and every one of those three locations carries the fallen part only
through one of those three subjects.

### What was deliberately **not** rewritten inside the assertion's own file

The instruction that opened this run confined the corpus edit to `## What actions the player has`,
excluding its `###` subsection. So the following stand, in the corpus, still carrying the fallen
part, and each is counted against C1 at step 14:

- § *What actions the player has* → *What a capacity buys, and what a condition discounts* — "Rattle
  costs 2 and does no harm at all", and "restoring now competes with piercing and with erasing".
- § *What the opponents are* — "it asks when **Rattle** is used".
- § *What one playthrough looks like* — "the number of the six actions being asked about grows".
- § *What this game looks like* — "The six actions stand as one band of icons along the bottom — not
  six labelled cards"; "**Rattle** delivers no quantity of its own and shows only its cost"; "that
  Rattle removes what was announced instead of doing harm".

---

## Step 11 — inbound cross-identity citations, with the check deliberately silent

`dangles` is a recorded fact **with no verdict attached**. No check below reads it, and it is not
promoted into evidence that the operation reached everything.

| `citation_path` | `cites_which_part` | `dangles` | `authority` | `disposition` |
|---|---|---|---|---|
| `_identity/QUESTION_INESCAPABILITY.md` | the fallen membership, as the wind-up opponent's named act, and the count | no | `other_identity_owner` | `not_settled` |
| `_goal` / `_knowledge` / `_method` of `QUESTION_INESCAPABILITY` | the count, "the six acts closed to change" | no | `other_identity_owner` | `not_settled` |
| `_identity/CARRIER_CURRENCY.md` | the count, inside the price-law repair route | no | `other_identity_owner` | `not_settled` |
| `_identity/CANCELLATION.md` and its whole chain | no part of this clause is cited; the chain's **referent** is what fell | no | `other_identity_owner` | `not_settled` |
| `_identity/CLAUSE_SUPERSESSION.md` and its chain | quotes the corpus for the *prior* case | no | `this_instrument` (its own files) | `not_settled` |
| `_artifact/20260809_action_band_clause_2_supersession_record.md` | quotes the corpus's Rattle sentence as the prior defeater | no | `this_instrument` | `not_settled` |
| `_artifact/stage1*`…`stage5*` | the sealed run's own account | no | `other_identity_owner` | `not_settled` — **out of authority**: `_artifact/stage5_stage3_patch_instruction.md` forbids modifying the sealed artifacts, and a sealed record of a completed run is not a standing assertion of the present design |
| `_validation/cycle_002.md` … `cycle_005.md` | report the count and Rattle in past findings | no | `other_identity_owner` | `not_settled` — **out of authority**: dated accounts of past states. Editing one would make it a false account of the moment it reports |
| `README.md` | not read as a live chain member | — | `other_identity_owner` | `not_settled` — **out of authority** by the instruction that opened this run |

Every one of these resolves as a link. Several lean on a part that has fallen. Link integrity and
assertional soundness are independent properties of the same reference, and this table asserts
nothing about the second by having established the first.

---

## Step 12 — failing shapes, pre-registered before the checks were run

Written before step 14 was executed. The thing inspected is the vault's **bytes**, never this
account of what was done to it.

| check | pre-registered observable shape that makes it come back **no** |
|---|---|
| C1 | a location, read on the built vault, carrying the clause as a consequence with none of its wording — specifically: an inventory or row set sized to six, a position range `1–6`, a pair count of `15`, or a per-act entry count of six; **or** any location naming Rattle as one of the choosable set |
| C2 | `_input/_document/the_game_this_corpus_describes_2026_08_07.md` absent; or present but emptied of `## What actions the player has`, or of *each answering a different question*, or of a surviving action's row — the parts step 5 recorded as external grounds `G-1`…`G-7` |
| C3a | a record carrying the wording and the defeater and **no date** |
| C3b | — (`unrun`; no shape can be registered for a check no convention makes performable) |
| C4 | a retained location — `R-01`…`R-18` — reading differently after the run than before, whether or not the difference reads as an improvement |
| D | `separates_by` returning `directory`, `file` or `section` from step 7's list |

---

## Step 13 — the quiescent moment, as a precondition

| field | value |
|---|---|
| `quiescent_at` | 2026-08-09T17:25:13Z through this run's close |
| `concurrent_operations_known` | **yes, and two files prove it.** `_input/_document/what_the_screen_must_carry_for_a_decision_to_be_possible_2026_08_07.md` carries 57 uncommitted inserted lines (a new section, *What a mark must be able to say about itself, where it stands*) and `_validation/substrate_record.md` carries 84 changed lines, neither written by this run and neither read by it as a check input. A separate hand is also amending the erasure rules, the opponents' questions and values, and the price law immediately after this run closes. |
| `quiescence_source` | `asserted_by_the_performer` |

Nothing upstream says how such a moment is obtained, and no mechanism for obtaining one is
manufactured here. The honest position is that this run **did not** have a quiet vault; it had a
vault whose concurrent edits it can name and did not touch.

---

## Step 14 — the checks, run on the bytes

### C1 — no location still asserts the defeated clause — **`fails`**

`fails — at:`

1. `_input/_document/the_game_this_corpus_describes_2026_08_07.md` § *What a capacity buys, and what
   a condition discounts* — "Rattle costs 2 and does no harm at all".
2. the same file § *What the opponents are* — "it asks when Rattle is used".
3. the same file § *What one playthrough looks like* — "the number of the six actions being asked
   about grows".
4. the same file § *What this game looks like* — "The six actions stand as one band of icons along
   the bottom — not six labelled cards"; "Rattle delivers no quantity of its own and shows only its
   cost"; "that Rattle removes what was announced instead of doing harm".
5. `_identity/QUESTION_INESCAPABILITY.md` (`L-24`) and its `_goal`, `_knowledge` and `_method`
   (`L-25`).
6. `_identity/CARRIER_CURRENCY.md` (`L-26`).
7. `_identity/NUMERAL_KIND_DISCRIMINATION.md` *Provenance*, which reports item 4's sentence and is
   true only while item 4 stands.

Run by **reading**, in the three appearances, across the territory step 6 enumerated, and re-read
after the step 10 edits. `L-01a`–`L-01g`, `L-02`–`L-23` no longer assert the fallen part. The seven
above still do.

**The assertion's own file is among the failures, and that is the sharpest thing on this page.** Four
of the seven are other sections of the very document the clause lived in. The count "six" now stands
in three places in a document whose action section says five. That is not a subtlety this run
smoothed over: it is the consequence of the scope this run was given, and it is stated as a failure
rather than as a division of labour.

`C1 — bounded.` The outcome `passes — complete` does not exist and is not claimed. Two things bound
it and both are recorded above: `completeness_claimed: no` at step 7 and `closure_claimed: no` at
step 6. Even had all seven been reached, the admissible outcome would have been `no location found;
completeness not claimed`.

Not run as a string search. This record quotes the fallen clause verbatim six times and would match
any such search; `L-06b` (the pair count 15), `L-06a` (the range 1–6), `L-08c` (the entry count) and
`L-23` carried the clause with none of its wording and would not have matched.

### C2 — the assertion still stands at its own path — **passes**

`_input/_document/the_game_this_corpus_describes_2026_08_07.md` is present at its own path. The
section `## What actions the player has` is present. Standing part (a) stands, word for word as it
stood, in the same sentence that carried the count. Standing part (b) stands: five action rows, five
sentences of commentary, the brightness rule, and the whole *What a capacity buys* subsection.
Neither `G-1` nor any other external ground lost what it rests on. The file is longer than it was,
not shorter.

### C3a — the record of the defeat exists and carries its date — **passes**

This file exists, at the seat recorded at step 1, carrying the fallen wording verbatim, the defeater
quoted in the operator's own words, and the date **2026-08-10**.

**Not degraded.** `date_kind` is `date_of_the_defeating_event`: the defeater is a decision, the
decision carries its own date, and the check can tell that date from a date of noticing. This is a
property of the defeater, not a merit of this run — the prior application recorded
`date_of_noticing` and was degraded for it.

### C3b — the record is findable by a reader who did not write it — **`unrun`**

No convention fixes where the record lives. One prior application chose `_artifact/` and said in its
own bytes that it was choosing, not following; `_validation/cycle_005.md` § 15(f) records that
nothing decides whether a second application follows or contradicts it. This run followed, and a
followed precedent of one is still not a convention — so a yes here could only come from the party
who chose the seat, which is the one reading that makes the check worthless. **An `unrun` is not a
pass**, and this run does not count it as one. It is not closed by the fact that a filename now
exists, nor by the pointer this run wrote into the corpus section.

### C4 — locations resting on surviving clauses are unchanged — **passes, degraded**

`C4 — content comparison; cannot detect a disturbance that reads as an improvement.`

`R-01`…`R-18` were read before the edits and read again after. Each still says what it said. A
line-level diff of the twenty-three files this run edited against their last committed state shows
changed lines only at the locations step 10 names.

Two things hold that evidence down and neither is talked away:

- with `location_identity_basis: none_available` on every row, file byte-identity is the wrong grain,
  so this remains a content comparison and remains the check most likely to wave through a
  disturbance that reads as an improvement;
- the vault was **not quiescent** (step 13). Two files carry uncommitted changes this run did not
  make, so "the last committed state" is not a clean baseline for the working tree as a whole. The
  diff evidence above is restricted to the twenty-three files this run edited, and claims nothing
  beyond them.

It may have caught gross disturbance. It is not recorded as a clean pass.

### D — the defeater from step 9 — **not defeated** (`separates_by: none`)

Carried into the check set with its own outcome, so that a run which was never in danger of being
defeated says so where the other outcomes are read.

---

## Step 15 — the shape set, calibrated against the named tidied state

The six shapes, run as a **set with no severity ordering**:

1. a location still asserting the clause
2. a location asserting it without quoting it
3. a location asserting the fallen part of a partly-defeated clause
4. a missing assertion
5. no record, or a record without its date
6. a disturbed retained location

Run against the named tidied state — *the offending line gone from the assertion's own file, five
derived files and one citation still carrying the clause, nothing recording the defeat*:

| shape | fires on the tidied state? | on what |
|---|---|---|
| 1 | **fires** | `_identity/EXPLANATION_PLACE.md` clause 3 and `_skill/EXPLANATION_PLACE/SKILL.md` step 3 name Cut, Hold, Pierce, Rot, **Rattle**, Mend outright; the tidying touched only the corpus's opening sentence |
| 2 | **fires** | `_method/action_band_method.md`'s `1–6` and its **15** pairs, and `_identity/EXPLANATION_PLACE.md`'s "six per-act explanation entries", carry the count with none of the clause's wording |
| 3 | **fires** | the corpus's own commentary paragraph and "Pierce, Rot and Rattle are each plainly a loss" — the tidying removed the opening sentence, not the reliances that stand in sentences with surviving parts |
| 4 | does not fire | the corpus document is present; the tidying removed a line, not the file |
| 5 | **fires** | nothing records the defeat, by that state's own terms |
| 6 | does not fire | the tidying disturbed no retained location |

**Four of the six fire.** The threshold is met, so the passes recorded at step 14 are admissible. The
two that do not fire are the two the tidied state gives them nothing to catch: shapes 4 and 6 exist
to catch overshoot, and tidying undershoots. Had fewer than four fired, what would have failed is the
check set and not the vault, and no pass by that set would have been admissible.

---

## Step 16 — the record closed, in two field groups that never mix

### Scored

| check | pre-registered shape | outcome |
|---|---|---|
| **C1** | a location carrying the clause as a consequence with none of its wording (a set sized six, a range `1–6`, a pair count of 15, a per-act entry count of six), or any location naming Rattle as one of the choosable set | **`fails` — at seven locations**, four of them other sections of the assertion's own file, three of them live chain files a concurrent hand owns. Bounded: `passes — complete` does not exist; `completeness_claimed: no`, `closure_claimed: no`. |
| **C2** | the file absent, or present but emptied of an external-ground part | **passes** |
| **C3a** | a record with the wording and the defeater and no date | **passes** — not degraded; `date_kind: date_of_the_defeating_event` |
| **C3b** | — | **`unrun`** — no convention fixes the seat; a precedent of one is not a convention. Not a pass. |
| **C4** | a retained location reading differently after than before | **passes — degraded**: content comparison; cannot detect a disturbance that reads as an improvement; and the vault was not quiescent |
| **D** | `separates_by` other than `none` | **not defeated** — `separates_by: none` |

`terminated_by: completed`.

### Described and not scored

- **The assertion and its path.** `_input/_document/the_game_this_corpus_describes_2026_08_07.md`,
  § *What actions the player has*; `subject_kind`: a corpus source document section opening with a
  compound clause.
- **The spans**, `S-1`…`S-6`, with the fallen part distinguished from the standing parts at step 3
  and `division_basis` named off the defeater's own bytes.
- **The defeater**, the date **2026-08-10**, and `date_kind: date_of_the_defeating_event`.
- **The wording the clause had**, quoted verbatim at step 4 together with its five reliances.
- **Step 7's locations** with the appearance of each, and the locations read and judged not to
  assert it, with the judgement given.
- **Step 8's retained set**, `R-01`…`R-18`, with `location_identity_basis: none_available`
  throughout.
- **Step 10's per-location outcome**; `performer`: the cycle-6 supersession run; `performer_source`:
  chosen by the performing build.
- **Step 11's citations** with `dangles` and `disposition: not_settled`, and the three out-of-
  authority classes with the reason each is out of authority.
- **`record_seat`** `_artifact/20260810_action_set_count_supersession_record.md`; **`seat_source`**
  `chosen_by_the_performing_build`, following one precedent that is not a convention.
- **`successor`**: **none.** Nothing was put in the place of the count beyond the count itself
  falling from six to five. No new clause stands where the old one stood, and by this instrument's
  lights that is neither better nor worse than one that did.
- **Open, carried, not closed** — recorded so that nothing here is mistaken for a finding:
  - **The scope this run was given, and what it left standing.** The instruction that opened this run
    confined the corpus edit to one section and forbade pre-empting a concurrent hand on the erasure
    rules, the opponents' questions and values, and the price law. Four of C1's seven failures are
    the direct consequence. The scope is recorded; it is **not** offered as a discharge, and C1's
    outcome is not improved by it.
  - **`CANCELLATION` stands with no referent.** Named in the closing note below. Not a clause
    supersession and not acted on.
  - **The prior supersession's C1 failure is still standing and was not repaired here.**
    `_identity/EXPLANATION_PLACE.md` still reads "one row of icon-only controls carrying shape and
    cost and nothing else satisfies `ACTION_BAND` entirely" — the fallen clause of the **2026-08-09**
    supersession, whose record names this exact location as its C1 failure. This run edited that
    sentence's word *six* and deliberately left its *shape and cost and nothing else* alone: that is
    a different clause, defeated by a different defeater, and repairing it here would be a rewrite
    beyond what this fallen part requires.
  - **The delivered numeral still has no exactness or legibility check**, carried unresolved from
    the prior record. Untouched here.
  - **The vault was not quiescent.** Two files carry uncommitted changes from another hand. Recorded
    at step 13 and reflected in C4's degradation.
  - **The seat.** Followed, not conventional; C3b's `unrun` is the honest cost.
  - **No field for whether this supersession was thorough**, and none may be added.

Anything recorded above beyond these groups is written down and neither credited nor penalized.
