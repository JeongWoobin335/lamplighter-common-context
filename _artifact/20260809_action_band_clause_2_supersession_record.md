# Superseded-clause record — ACTION_BAND, second clause

Produced by running `_skill/CLAUSE_SUPERSESSION/SKILL.md` against the live case. This file is the
run's deliverable. It **quotes** the fallen clause verbatim and does not assert it — the separation
that the instrument's load-bearing fact rests on.

---

## Step 1 — record opened before the assertion was touched

| field | value |
|---|---|
| `supersession_id` | `SUP-20260809-ACTION_BAND-c2` |
| `opened_at` | 2026-08-09T12:54:41Z (2026-08-09 21:54 +0900) |
| `record_seat` | `_artifact/20260809_action_band_clause_2_supersession_record.md` |
| `seat_source` | `chosen_by_the_performing_build` |

`record_seat` and `seat_source` are **described and not scored**. No convention is invented here and
none is claimed to exist. `_goal/clause_supersession_goal.md` item 4 names three seats that already
have precedent in this vault — `_artifact/`, `_rule/_record/`, and inside the superseded assertion
itself — and records that `cycle_004.md` § 9 calls the terminal *"a superseded-clause record"*
without saying where. This build chose the first of those three. It was **not handed** a seat: the
instruction that opened this run named a run-root account file outside the vault and named no vault
seat. The choice is a choice among precedented seats, not a convention; the next supersession is not
bound by it, and C3b stands `unrun` regardless (step 14).

Why `_artifact/` and not the other two, recorded as a reason and not as a rule: `_rule/_record/`
holds eight files, one per pipeline rule, each named `<rule>_record.md`, and this is not a rule;
placing the whole record *inside* `_identity/ACTION_BAND.md` would put sixteen steps of run fields
inside a governing identity. The assertion's own file does carry a short **Superseded clause** note
(step 10, `L-01f`) pointing here — that note is part of the identity's end state, not a second seat.

Every field below attaches to `supersession_id: SUP-20260809-ACTION_BAND-c2`.

---

## Step 2 — subject and spans, fixed by reading

| field | value |
|---|---|
| `assertion_path` | `_identity/ACTION_BAND.md` |
| `assertion_exists_now` | yes |
| `assertion_will_exist_after` | yes |
| `subject_kind` | a registry identity file carrying three numbered clauses (recorded, **not scored**) |

Spans. `span_found_by` is `read` on every row: each was found by reading the file end to end, and the
description locates it without an address. Line numbers appear nowhere in this table, per step 2's
refusal — three of the addresses carried in the recognition's own survey had already moved by the
time the identity was authored, which is the vault's own demonstration of why.

| `span_id` | `quoted_text` | `locatable_by_description` | `span_found_by` |
|---|---|---|---|
| `S-1` | "**Two marks per entry.** An identifying shape and a cost numeral. Nothing else stands on a control." | the second bullet of the three-clause list under *What it IS* | `read` |
| `S-2` | "each carrying its cost and nothing else" | inside the opening definition sentence of *What it IS* | `read` |
| `S-3` | "So the surface keeps the two marks that never stop being needed — the shape that says *which action this is*, and the number that must be counted against the turn's capacity every turn" | the paragraph on durability, immediately before the three-clause list | `read` |
| `S-4` | "an action reference, its shape, its cost numeral, and its place in the row" | the entity enumeration under *Identity / entity boundary* | `read` |

The clause is stated once (`S-1`) and relied on three times more in the same file (`S-2`, `S-3`,
`S-4`) — the shape the instrument was written to expect.

---

## Step 3 — division by fact

| field | value |
|---|---|
| `clause_id` | `ACTION_BAND-clause-2` |
| `fallen_part` | the **count** and the **exclusivity**: that an entry carries *two* marks, that the only numeral on a control is the cost numeral, and the reading of "Nothing else stands on a control" under which a second numeral is *else*. |
| `standing_parts[]` | (a) an identifying shape stands on the control; (b) a cost numeral stands on the control; (c) **no word** stands on a control. |
| `division_basis` | named off the defeater's own bytes, below. |

`division_basis`, stated in full. The defeating sentence is an **exhaustive enumeration of what an
entry carries**: *"So each entry carries a shape and **two numerals, and no word** — what the act
delivers, and what it costs."* That single sentence fixes both edges of the defeat by itself:

- it **retains the shape** ("a shape");
- it **retains the cost numeral** ("and what it costs");
- it **retains the word-exclusion explicitly** ("and no word"), which is why (c) does not fall with
  the rest of the sentence it sits in;
- it **replaces the count** (one numeral becomes two) and **names the added member** ("what the act
  delivers").

Nothing in the division is a preference for the tidier reading. Each part is decided by a clause of
the defeater's own sentence, and the defeat stops where that sentence stops retaining. Not
`division_by_taste`; the run continues.

The same paragraph supplies the degenerate case in its own bytes — *"Rattle delivers no quantity of
its own and shows only its cost"* — which is why the re-derived clause at step 10 carries it rather
than legislating three marks unconditionally.

---

## Step 4 — the wording taken down now, the defeater named, the defeat dated

| field | value |
|---|---|
| `defeater_named` | the amendment to `_input/_document/the_game_this_corpus_describes_2026_08_07.md` § *What this game looks like* — the paragraph `ACTION_BAND` cites as its own source |
| `defeat_date` | **2026-08-09** |
| `date_kind` | **`date_of_noticing`** |
| `captured_at` | 2026-08-09T12:54:41Z |
| `defeater_kind` (described, no admissibility test run) | an amendment to the clause's own cited source document |

`wording_verbatim` — the clause as it stood, taken down here before any location was touched:

> **Two marks per entry.** An identifying shape and a cost numeral. Nothing else stands on a control.

and its three reliances, verbatim:

> one row of icon-only controls along the bottom, each carrying its cost and nothing else

> So the surface keeps the two marks that never stop being needed — the shape that says *which action
> this is*, and the number that must be counted against the turn's capacity every turn — and drops
> the one whose work finishes after the first battle.

> Its entities are the individual band entries: an action reference, its shape, its cost numeral, and
> its place in the row.

The defeater, quoted verbatim from the corpus as it now reads:

> So each entry carries a shape and **two numerals, and no word** — what the act delivers, and what
> it costs. Cut shows 6 and 1; Hold shows 5 and 1; Rattle delivers no quantity of its own and shows
> only its cost.

**Why `date_kind` is `date_of_noticing` and not `date_of_the_defeating_event`.** The amendment
carries no date in its own bytes. The document is titled 2026-08-07 and the amended paragraphs
postdate the 2026-08-08 Stage-1 harvest — `_identity/NUMERAL_KIND_DISCRIMINATION.md` records that
"[b]oth paragraphs were written into the corpus after the 2026-08-08 Stage-1 harvest sealed" — so the
event's own date is not recoverable from anything read. 2026-08-09 is the date the vault first
recorded the defeat (`_validation/cycle_003.md` § 4, carried again in `_validation/cycle_004.md`
§ 9) and the date this supersession was performed. This is entered as the honest kind, and it
**degrades C3a** at step 14. It is not closed by admitting only datable defeaters.

Prior record of the defeat, quoted because it is the vault's own statement of what fell:

> That sentence in `ACTION_BAND` was derived from the pre-amendment corpus clause *"each with its
> cost on it and nothing else"* — text that **no longer exists**.
> — `_validation/cycle_003.md` § 4

---

## Step 5 — retention written as a prohibition, before any removal was planned

| field | value |
|---|---|
| `assertion_retained_at_path` | `_identity/ACTION_BAND.md` — the same path step 2 wrote |

External grounds — things resting on a **surviving** clause of this assertion, from outside its own
chain:

| `ground_id` | `dependant_path` | `resting_on_clause` | `outside_own_chain` |
|---|---|---|---|
| `G-1` | `_identity/EXPLANATION_PLACE.md` | clause 3, the expiry of explanation — "its third clause … is what *creates* this debt" | yes |
| `G-2` | `_skill/EXPLANATION_PLACE/SKILL.md` | clause 3 — the whole skill is entered on a band "bought by a claim … that an explanation's usefulness expires" | yes |
| `G-3` | `_identity/COMPOSED_LINE.md` | standing part (c), the word-exclusion — "it legislates them **off** — 'Nothing else stands on a control'" | yes |
| `G-4` | `_identity/UNBEGUN_STATE.md` | clause 1 — cites "one row of icon-only controls along the bottom" | yes |
| `G-5` | `_identity/NUMERAL_KIND_DISCRIMINATION.md` | clause 1 and the inventory question as a whole — "takes the inventory as already settled" | yes |
| `G-6` | `_identity/SCENE.md` | clause 1 — enumerates "the action band along the bottom" as one of its closed region set | yes |

**Polarity, fixed here for the whole check set.** Overshoot and undershoot are failures of the same
kind. No severity ordering is recorded among the six failure shapes and no repair below was chosen as
the lesser of two. A run that produced this assertion's absence would not have scored badly; it would
have performed a different operation, and `G-1`/`G-2` show what that operation would have destroyed.

---

## Step 6 — search territory, enumerated by path

`closure_claimed: no` — fixed field. A location that arrived at this content by another route (citing
the corpus paragraph rather than the assertion, or restating the count independently) asserts the
clause and stands outside all three territories. This is the honest response and not a repair.

| `territory` | `path` | `listed_by` |
|---|---|---|
| `assertion_own_file` | `_identity/ACTION_BAND.md` | the assertion named in step 2 |
| `derived_stage` | `_goal/action_band_goal.md` | the chain's forward pointers, followed one file at a time |
| `derived_stage` | `_task/action_band_task.md` | as above |
| `derived_stage` | `_knowledge/action_band_knowledge.md` | as above |
| `derived_stage` | `_method/action_band_method.md` | as above |
| `derived_stage` | `_skill/ACTION_BAND/SKILL.md` | as above |
| `inbound_citer` | `_identity/EXPLANATION_PLACE.md` | named in the instrument's own live-case survey; confirmed by reading |
| `inbound_citer` | `_skill/EXPLANATION_PLACE/SKILL.md` | reached from the citer above |
| `inbound_citer` | `_identity/COMPOSED_LINE.md` | found by a lead-generator text run, then **read** |
| `inbound_citer` | `_identity/UNBEGUN_STATE.md` | as above |
| `inbound_citer` | `_identity/NUMERAL_KIND_DISCRIMINATION.md` | as above |
| `inbound_citer` | `_identity/SCENE.md` | as above |
| `inbound_citer` | `_identity/CARRIER_CURRENCY.md` | as above |
| `inbound_citer` | `_identity/CLAUSE_SUPERSESSION.md` and its chain | the instrument's own files, which quote the clause as evidence |
| `inbound_citer` | `_validation/cycle_002.md`, `cycle_003.md`, `cycle_004.md` | as above |

Paths bound **where to look**. Reading decided **what is there** — step 7.

---

## Step 7 — the reading, written down as a reading

`completeness_claimed: no`. No rule makes the three appearances recognisable; two competent readings
can differ without either being wrong; this run can be discharged in full with a location nobody
looked at hard enough still standing.

`found_by` is `read_in_full` for every row: the six chain files were each read end to end, and every
citer row was read in its surrounding section. A text run was used **only** as a lead generator to
produce candidate paths to go and read. No row below is entered from a text match, and no text run
appears as a check outcome anywhere in this record.

### Locations that assert the fallen clause

| `location_id` | `territory` | `path` | `appearance` | `evidence` |
|---|---|---|---|---|
| `L-01a` | `assertion_own_file` | `_identity/ACTION_BAND.md` | `quoted` | the clause bullet itself, `S-1` |
| `L-01b` | `assertion_own_file` | `_identity/ACTION_BAND.md` | `fallen_part_of_partly_defeated` | the opening definition sentence, `S-2` — "each carrying its cost and nothing else" |
| `L-01c` | `assertion_own_file` | `_identity/ACTION_BAND.md` | `fallen_part_of_partly_defeated` | the durability paragraph, `S-3` — "the two marks that never stop being needed", enumerated exhaustively as shape + cost |
| `L-01d` | `assertion_own_file` | `_identity/ACTION_BAND.md` | `consequence` | the entity enumeration, `S-4` — the entity has a field for the cost numeral and none for the delivered quantity |
| `L-02` | `derived_stage` | `_goal/action_band_goal.md` | `consequence` | the second aim: "The shape stays … The cost stays … The name goes." A closed enumeration of the marks that survive, carrying the count with none of the clause's wording. |
| `L-03a` | `derived_stage` | `_task/action_band_task.md` | `consequence` | the file's own title — "compose one band of six **two-mark** entries" |
| `L-03b` | `derived_stage` | `_task/action_band_task.md` | `quoted` | step 2 — "Give each entry exactly two marks — one identifying shape, one cost numeral — and nothing else" |
| `L-03c` | `derived_stage` | `_task/action_band_task.md` | `consequence` | step 8's emitted inventory shape — "its position, the action it stands for, its shape, its cost", with no field the delivered quantity could occupy. **Added to this list at step 14, not at step 7**: the first reading classed it as retained, and C1's pre-registered failing shape caught it. See C1. |
| `L-04a` | `derived_stage` | `_knowledge/action_band_knowledge.md` | `consequence` | the file's own title — "what a **two-mark**, held-still band presupposes" |
| `L-04b` | `derived_stage` | `_knowledge/action_band_knowledge.md` | `quoted` | the fourth presupposition — "This is why exactly one number survives on the control" and "The task's whole two-marks rule is this one distinction applied" |
| `L-05a` | `derived_stage` | `_method/action_band_method.md` | `consequence` | step 1's inventory row shape — `position, action, shape, cost`, which has no field the delivered quantity could occupy |
| `L-05b` | `derived_stage` | `_method/action_band_method.md` | `quoted` | check M1 — "Exactly two are admitted: the shape and the cost numeral. Any third mark … is listed as a defect" |
| `L-06a` | `derived_stage` | `_skill/ACTION_BAND/SKILL.md` | `quoted` | the YAML `description` — "admit exactly two marks per entry (an identifying shape and a cost numeral)" and "six checks: two marks, …" |
| `L-06b` | `derived_stage` | `_skill/ACTION_BAND/SKILL.md` | `quoted` | the opening prose — "one band of icons along the bottom, **each with its cost on it and nothing else**". This is the **pre-amendment corpus sentence quoted verbatim**: a descendant quoting text that no longer exists anywhere in its source. Missed by the original survey; passed to this run by the authoring step. |
| `L-06c` | `derived_stage` | `_skill/ACTION_BAND/SKILL.md` | `consequence` | procedure step 1's inventory row shape — `position, action, shape, cost` |
| `L-06d` | `derived_stage` | `_skill/ACTION_BAND/SKILL.md` | `quoted` | M1 — "Exactly two per entry: the shape and the cost numeral. Any third mark is a defect against that entry." |
| `L-07` | `inbound_citer` | `_identity/EXPLANATION_PLACE.md` | `consequence` | under *Not `ACTION_BAND`*: "one row of icon-only controls carrying shape and cost and nothing else satisfies `ACTION_BAND` entirely" — asserts the count as the satisfaction condition. **Outside this instrument's authority**; see step 11. |

### Locations read and judged **not** to assert it

Recorded because a reading that only lists hits is not a reading. Each was read and the judgement is
given, so that a later reader can disagree with a specific line rather than with a silence.

| path | what is there | judgement |
|---|---|---|
| `_identity/ACTION_BAND.md`, *What it is NOT*, "The cost numerals belong to it" | says cost numerals belong to the separate completeness question | does not say *only*; retained unchanged |
| `_task/action_band_task.md` step 6, "belongs to the numeral, not to the drawing" | contrasts numeral with picture, not one numeral with two | reads as *the number rather than the drawing*; retained unchanged. Borderline and recorded as such. |
| `_task/action_band_task.md` step 5 / `_method` M5 / skill M5 | require the **cost** to be exact and legible | descend from surviving part (b); they do not assert the count. See the open item at step 16. |
| `_identity/EXPLANATION_PLACE.md`, unsettled matter 2 | quotes "nothing else stands on a control" to argue about scope | leans on standing part (c); a citation, step 11 |
| `_identity/COMPOSED_LINE.md`, *Not `ACTION_BAND`* | quotes the same sentence for its word-exclusion | leans on standing part (c); a citation, step 11 |
| `_identity/UNBEGUN_STATE.md`, display-surface paragraph | quotes clause 1 only, truncated before the fallen part | cites a surviving clause |
| `_identity/SCENE.md`, region enumeration | names "the action band along the bottom" | cites clause 1 |
| `_identity/NUMERAL_KIND_DISCRIMINATION.md` | states that on `ACTION_BAND`'s test "both numerals are equally durable and so both survive", and records that the prior derivation was made against text that no longer exists, adding "Correcting that file's bytes belongs to its own owner and is not done here" | **contradicts** the fallen clause rather than asserting it; it is the successor concept and it deferred exactly this correction to this run |
| `_skill/EXPLANATION_PLACE/SKILL.md` | "a band of icon-only controls carrying shapes and bare numerals" — plural | consistent with the amended corpus; asserts nothing fallen |
| `_identity/CARRIER_CURRENCY.md` and chain | names `ACTION_BAND` in a lane list and in an adjudication | no clause content carried |
| `_identity/CLAUSE_SUPERSESSION.md`, `_goal`, `_task`, `_knowledge`, `_method`, `_skill` | quote the fallen clause verbatim as the live case | **quoting is not asserting** — the reciprocal this whole operation rests on. Left untouched, and forbidden to this run in any case. |
| `_validation/cycle_002.md`, `cycle_003.md`, `cycle_004.md` | report the clause and record M1 as failing | records of a finding at a past time, quoting without asserting. Left untouched. |
| `_input/_document/*` | the corpus, including the defeating paragraph | the source; settled for this cycle and not editable by this run |

---

## Step 8 — the retained set, at location grain

`location_identity_basis` is `none_available` on every row, and nothing else is admitted while the
vault supplies no location identity that survives an edit to its neighbour. Line numbers were refused
at step 2 and are not reintroduced here. **C4 is degraded accordingly.** No location-identity scheme
is minted at this step.

| `retained_location_id` | `path` | `containing_block` | `resting_on_clause` | `location_identity_basis` |
|---|---|---|---|---|
| `R-01` | `_identity/ACTION_BAND.md` | first bullet of the three-clause list | clause 1 | `none_available` |
| `R-02` | `_identity/ACTION_BAND.md` | third bullet of the three-clause list | clause 3 | `none_available` |
| `R-03` | `_identity/ACTION_BAND.md` | *What it is NOT*, all five bullets | clauses 1 and 3 | `none_available` |
| `R-04` | `_identity/ACTION_BAND.md` | *Provenance*, *Standing against the existing registry*, *Chain position*, front matter | the assertion as a whole | `none_available` |
| `R-05` | `_goal/action_band_goal.md` | first aim, "Locating rather than explaining" | clause 3 | `none_available` |
| `R-06` | `_goal/action_band_goal.md` | "paid once and then flat" paragraph, *Why this and not something wider* | clauses 1 and 3 | `none_available` |
| `R-07` | `_task/action_band_task.md` | steps 1, 3, 4, 5, 6, 7 | clauses 1 and 3, and standing part (b) | `none_available` |
| `R-08` | `_task/action_band_task.md` | *What the task is not* | the assertion's boundary | `none_available` |
| `R-09` | `_knowledge/action_band_knowledge.md` | presuppositions 1, 2, 3, 5 | clauses 1 and 3 | `none_available` |
| `R-10` | `_knowledge/action_band_knowledge.md` | *What the corpus does not settle*, *The load-bearing fact* | clause 3 | `none_available` |
| `R-11` | `_method/action_band_method.md` | checks M2, M3, M4, M5, M6; steps 8 and 9; *Stop rule*; *Note* | clauses 1 and 3, and standing part (b) | `none_available` |
| `R-12` | `_skill/ACTION_BAND/SKILL.md` | *When to use*; M2–M6; steps 8 and 9; *Stop rule*; *Honest state*; *Boundary*; *Derivation* | clauses 1 and 3, and standing part (b) | `none_available` |

The grain is the location and not the file: `_task/action_band_task.md` holds `L-03b` and `R-07`
inside **one numbered list**, and `_method/action_band_method.md` holds `L-05b` (M1) between `R-11`'s
M2 and M4. *Leave the untouched stages alone* and *leave the untouched locations alone* are different
instructions here, and only the second is followable.

---

## Step 9 — the defeater question, asked from step 7's list and nothing else

| field | value |
|---|---|
| `separability_asked_from` | `step_7_list` |
| `separates_by` | **`none`** |

Asked: *could these locations in fact have been reached by path — would fixing the assertion's own
file in fact have left nothing anywhere else asserting the clause?*

Answered from the list above and from nothing else. Fixing `_identity/ACTION_BAND.md` alone would
leave `L-02` through `L-07` standing — five derived files and one inbound citer — which is precisely
the state two validation cycles reached and recorded. Not `directory`: the locations occupy
`_identity/`, `_goal/`, `_task/`, `_knowledge/`, `_method/` and `_skill/`, and so do the retained
ones. Not `file`: every one of the six chain files holds both an asserting location and a retained
one. Not `section`: `_task` step 2 sits between retained steps 1 and 4 inside one numbered list, and
`_method` M1 sits between retained M2 and M4.

**D is not defeated.** The partition is not idle; this is not an edit. Steps 10–16 have a subject and
were run.

`terminated_by`: recorded at step 16.

---

## Step 10 — each location brought out of asserting the clause

`performer` is a recorded fact and the checks are not entitled to score it. `performer_source`
records how the performer came to be the one doing it.

| `location_id` | `end_state` | `performer` | `performer_source` | `rewrite_available` |
|---|---|---|---|---|
| `L-01a` | clause bullet rewritten to the corpus's own enumeration: an identifying shape, a numeral for what the act delivers, a numeral for what it costs, the degenerate one-numeral case, and **"No word stands on a control"** carried through unchanged in force | this run (supporter run `20260809_cycle5/supersede`, one agent, single context) | assigned by the instruction that opened this run | yes |
| `L-01b` | opening definition now reads "each carrying a shape, its numerals and no word"; "a band, not six labelled cards" untouched | as above | as above | yes |
| `L-01c` | durability paragraph now keeps "the marks that never stop being needed" — the shape, and **the numerals** counted afresh every turn, one against a life total and one against capacity; "drops the one whose work finishes after the first battle" untouched | as above | as above | yes |
| `L-01d` | entity enumeration gains the delivered-quantity numeral, "where the act delivers one" | as above | as above | yes |
| `L-01f` | **added**: a *Superseded clause* note carrying the fallen wording verbatim, the defeater quoted, the date, and a pointer to this record | as above | as above | n/a — an addition, not a rewrite |
| `L-02` | second aim now states three marks that stay and one that goes, grounded in the corpus's own "What expires is the explanation, not the quantities" | as above | as above | yes |
| `L-03a` | title now "compose one band of six wordless entries and hold it still" | as above | as above | yes |
| `L-03b` | step 2 rewritten to shape + delivered + cost, degenerate case named, and the word-refusal list ("No name, no effect text, no description, no tooltip") carried through **verbatim** | as above | as above | yes |
| `L-03c` | step 8's emitted inventory shape gains "what it delivers where it delivers a quantity" | as above | as above | yes |
| `L-04a` | title now "what a wordless, held-still band presupposes" | as above | as above | yes |
| `L-04b` | fourth presupposition rewritten: both numerals are arithmetic inputs and the name is not; the never-finishes/finishes distinction preserved intact | as above | as above | yes |
| `L-05a` | inventory row is now `position, action, delivered, shape, cost`; "copied from the action table, never chosen" extended to the delivered quantity | as above | as above | yes |
| `L-05b` | M1 rewritten to the corpus's enumeration; its defect condition is now **a word or any fourth mark**; the stop-rule reference to M1 still resolves and still stops | as above | as above | yes |
| `L-06a` | YAML `description` rewritten at both places the count appeared | as above | as above | yes |
| `L-06b` | the pre-amendment corpus quotation replaced by the corpus sentence as it now reads | as above | as above | yes |
| `L-06c` | procedure step 1's inventory row shape brought into line with `L-05a` | as above | as above | yes |
| `L-06d` | M1 brought into line with `L-05b` | as above | as above | yes |
| `L-07` | **not reached.** Outside this instrument's authority — a different identity's file, owned elsewhere. Recorded at step 11 with `disposition: not_settled`, and counted against C1. | not performed | — | not attempted |

No `rewrite_available: no` was hit. Every sentence carrying both a fallen and a standing part had a
rewrite in which the standing part survives — most visibly `L-01a`, where "No word stands on a
control" is carried out of a sentence whose count fell, and `L-03b`, where the whole word-refusal
list is preserved word for word.

**`L-07` is a real gap and is not smoothed.** It is why C1 comes back `fails`, below. It was not
reached because reaching it would edit `_identity/EXPLANATION_PLACE.md`, which this run was
instructed to leave completely untouched and which step 11 in any case places outside this
instrument's authority. Both reasons are recorded; neither is offered as a discharge.

---

## Step 11 — inbound cross-identity citations, with the check deliberately silent

`dangles` is a recorded fact **with no verdict attached**. No check below reads it, and it is not
promoted into evidence that the operation reached everything.

| `citation_path` | `cites_which_part` | `dangles` | `authority` | `disposition` |
|---|---|---|---|---|
| `_identity/EXPLANATION_PLACE.md` (*Not `ACTION_BAND`*) | the fallen count — "carrying shape and cost and nothing else satisfies `ACTION_BAND` entirely" | no | `other_identity_owner` | `not_settled` |
| `_identity/EXPLANATION_PLACE.md` (unsettled matter 2) | standing part (c), the word-exclusion, cited for its scope | no | `other_identity_owner` | `not_settled` |
| `_skill/EXPLANATION_PLACE/SKILL.md` | clause 3, and "shapes and bare numerals" — plural, already consistent with the amendment | no | `other_identity_owner` | `not_settled` |
| `_identity/COMPOSED_LINE.md` | standing part (c) — "it legislates them **off**" | no | `other_identity_owner` | `not_settled` |
| `_identity/UNBEGUN_STATE.md` | clause 1, truncated before the fallen part | no | `other_identity_owner` | `not_settled` |
| `_identity/SCENE.md` | clause 1 — the band as a named region | no | `other_identity_owner` | `not_settled` |
| `_identity/NUMERAL_KIND_DISCRIMINATION.md` | the inventory question as settled elsewhere; explicitly defers "correcting that file's bytes" to its owner | no | `other_identity_owner` | `not_settled` |
| `_identity/CLAUSE_SUPERSESSION.md` and its chain | the fallen clause quoted as the live case | no | `this_instrument` (its own files) | `not_settled` |
| `_validation/cycle_003.md`, `cycle_004.md` | the fallen clause quoted in a finding | no | `other_identity_owner` | `not_settled` |

Every one of these resolves as a link. Every one of the first, and of `_identity/EXPLANATION_PLACE.md`'s
first row in particular, leans on a clause that has fallen. Link integrity and assertional soundness
are independent properties of the same reference, and this table asserts nothing about the second by
having established the first.

---

## Step 12 — failing shapes, pre-registered before the checks were run

Written before step 14 was executed. The thing inspected is the vault's **bytes**, never this
account of what was done to it.

| check | pre-registered observable shape that makes it come back **no** |
|---|---|
| C1 | a derived location, read on the built vault, carrying the clause as a consequence with none of its wording — specifically: a re-derived file whose surrounding prose still enumerates the surviving marks as exactly two, or an inventory row shape with no field the delivered quantity could occupy |
| C2 | `_identity/ACTION_BAND.md` absent; or present but emptied of clause 1 or clause 3 — the clauses step 5 recorded as external grounds `G-1`…`G-6` |
| C3a | a record carrying the wording and the defeater and **no date** |
| C3b | — (`unrun`; no shape can be registered for a check no convention makes performable) |
| C4 | a retained location — `R-01`…`R-12` — reading differently after the run than before, whether or not the difference reads as an improvement |
| D | `separates_by` returning `directory`, `file` or `section` from step 7's list |

---

## Step 13 — the quiescent moment, as a precondition

| field | value |
|---|---|
| `quiescent_at` | 2026-08-09T12:54:41Z through the run's close |
| `concurrent_operations_known` | yes — another process owns `_validation/cycle_005.md`, `_validation/verify_solvable.mjs` and `_validation/substrate_record.md`, and this run neither read those as check inputs nor wrote them. No file this run's checks read is claimed to be quiet by anything other than the performer. |
| `quiescence_source` | `asserted_by_the_performer` |

Nothing upstream says how such a moment is obtained, and no mechanism for obtaining one is
manufactured here.

---

## Step 14 — the checks, run on the bytes

### C1 — no location still asserts the defeated clause — **`fails — at _identity/EXPLANATION_PLACE.md` (`L-07`)**

Run by reading, in the three appearances, across the territory step 6 enumerated. Re-read after the
step 10 edits: `L-01a`–`L-01d`, `L-02`, `L-03a`, `L-03b`, `L-03c`, `L-04a`, `L-04b`, `L-05a`,
`L-05b`, `L-06a`–`L-06d` no longer assert the fallen clause. `L-07` still does.

**C1's first run came back no on a second location, and that is recorded rather than absorbed.** The
pre-registered shape — *an inventory row shape with no field the delivered quantity could occupy* —
fired on `_task/action_band_task.md` step 8, which step 7's reading had classed as retained (`R-07`)
and step 10 had therefore not touched. It was brought out of asserting the clause and C1 was re-run.
This is exactly what step 7's `completeness_claimed: no` predicts: a competent reading missed a
location, and the check caught it because the check was run on the bytes and not on the list. It is
also evidence that the second failing shape is not decorative. Two consequences follow and neither is
smoothed: the finding does **not** license the inference that no third such location exists, and C1's
outcome below is not improved by the catch.

`C1 — bounded.` The outcome `passes — complete` does not exist and is not claimed. Two things bound
it and both are recorded above: `completeness_claimed: no` at step 7 and `closure_claimed: no` at
step 6. Even had `L-07` been reached, the admissible outcome would have been
`no location found; completeness not claimed`.

Not run as a string search. This record quotes the fallen clause verbatim four times and would match
any such search; `L-01d`, `L-02`, `L-05a` and `L-06c` carried the clause with none of its wording and
would not have matched.

### C2 — the assertion still stands at its own path — **passes**

`_identity/ACTION_BAND.md` is present at its own path. Clause 1 stands, word for word as it stood.
Clause 3 stands, word for word as it stood. Neither `G-1` nor any other external ground lost what it
rests on. Nothing was deleted; the file is longer than it was, not shorter.

### C3a — the record of the defeat exists and carries its date — **passes, degraded**

This file exists, at the seat recorded at step 1, carrying the fallen wording verbatim, the defeater
quoted from the corpus, and the date **2026-08-09**.

`C3a — degraded: date_kind is date_of_noticing; the check cannot tell a date that dates the defeat
from a date that dates the noticing.` The reason is at step 4 and is a property of the defeater, not
of this run.

### C3b — the record is findable by a reader who did not write it — **`unrun`**

No convention fixes where the record lives. Three seats have precedent, no index exists, and the seat
this run used was **chosen by this run** — so a yes here could only come from the party who chose it,
which is the one reading that makes the check worthless. **An `unrun` is not a pass**, and this run
does not count it as one. It is not closed by the fact that a filename now exists.

### C4 — locations resting on surviving clauses are unchanged — **passes, degraded**

`C4 — content comparison; cannot detect a disturbance that reads as an improvement.`

`R-01`…`R-12` were read before the edits and read again after. Each still says what it said. A
line-level diff of the six edited files against their last committed state shows changed lines at
exactly the seventeen locations step 10 names and nowhere else, so every retained block came through
byte-identical — including `R-01` and `R-02`, the two surviving clause bullets, and `R-11`'s stop
rule, whose reference to M1 still resolves and still stops the build.

That evidence does **not** lift the degradation, and the reason is worth stating rather than
assuming. A byte diff answers *which lines moved*; C4 asks *whether the locations resting on
surviving clauses still say what they said*, and those are the same question only while no retained
location shares a line with a rewritten one. Here none did — which is a fact about this instance, not
a property of the check. With `location_identity_basis: none_available` on every row, the check
remains a content comparison and remains the one most likely to wave through a disturbance that reads
as an improvement. It is not recorded as a clean pass.

The degradation is real and is not talked down: with `location_identity_basis: none_available` on
every row, file byte-identity is the wrong grain, and this comparison is exactly the one most likely
to wave through a disturbance that reads as an improvement. It may have caught gross disturbance. It
is not recorded as a clean pass.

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
| 1 | **fires** | `_task` step 2 and `_method` M1 quote the clause; the tidying touched only the identity |
| 2 | **fires** | `_goal`'s closed enumeration of surviving marks, and both inventory row shapes, carry it with none of its wording |
| 3 | **fires** | the identity's own opening sentence and durability paragraph — the tidying removed the bullet, not the reliances |
| 4 | does not fire | the identity file is present; the tidying removed a line, not the file |
| 5 | **fires** | nothing records the defeat, by that state's own terms |
| 6 | does not fire | the tidying disturbed no retained location |

**Four of the six fire.** The threshold is met, so the passes recorded at step 14 are admissible. The
two that do not fire are the two the tidied state gives them nothing to catch, which is the expected
result and not a weakness of the set: shapes 4 and 6 exist to catch overshoot, and tidying
undershoots.

---

## Step 16 — the record closed, in two field groups that never mix

### Scored

| check | pre-registered shape | outcome |
|---|---|---|
| **C1** | a derived location carrying the clause as a consequence with none of its wording | **`fails — at _identity/EXPLANATION_PLACE.md`**. Bounded: `passes — complete` does not exist; `completeness_claimed: no`, `closure_claimed: no`. |
| **C2** | the file absent, or present but emptied of an external-ground clause | **passes** |
| **C3a** | a record with the wording and the defeater and no date | **passes — degraded**: `date_kind: date_of_noticing` |
| **C3b** | — | **`unrun`** — no convention fixes the seat. Not a pass. |
| **C4** | a retained location reading differently after than before | **passes — degraded**: content comparison; cannot detect a disturbance that reads as an improvement |
| **D** | `separates_by` other than `none` | **not defeated** — `separates_by: none` |

`terminated_by: completed`.

### Described and not scored

- **The assertion and its path.** `_identity/ACTION_BAND.md`; `subject_kind`: a registry identity file
  carrying three numbered clauses.
- **The spans**, `S-1`…`S-4`, with the fallen part distinguished from the standing parts at step 3 and
  `division_basis` named off the defeater's own bytes.
- **The defeater**, the date **2026-08-09**, and `date_kind: date_of_noticing`.
- **The wording the clause had**, quoted verbatim at step 4 together with its three reliances.
- **Step 7's locations** with the appearance of each, and the locations read and judged not to assert
  it, with the judgement given.
- **Step 8's retained set**, `R-01`…`R-12`, with `location_identity_basis: none_available` throughout.
- **Step 10's per-location outcome**, `performer` and `performer_source`.
- **Step 11's citations** with `dangles` and `disposition: not_settled`.
- **`record_seat`** `_artifact/20260809_action_band_clause_2_supersession_record.md`;
  **`seat_source`** `chosen_by_the_performing_build`.
- **`successor`**: partial. `_identity/NUMERAL_KIND_DISCRIMINATION.md` stands where part of the fallen
  clause stood — it owns the co-presence of two numerals on one control and how their kinds are told
  apart — and it was minted before this run, not by it. Nothing was put in the place of the *count*
  itself beyond the corpus's own enumeration. Neither better nor worse by this instrument's lights.
- **Open, carried, not closed** — recorded here so that nothing below is mistaken for a finding:
  - **Who owns the re-derivation, and how far it reaches.** The vault settles nothing on this
    (unsettled matter 5). This run re-derived only what step 7 found asserting the fallen clause and
    stopped there. In particular it did **not** widen `_task` step 5, `_method` M5 or the skill's M5 —
    which require the *cost* to be exact and legible — to cover the delivered numeral. Those locations
    descend from a surviving part and do not assert the fallen clause, so widening them would have
    been a fresh assertion by this run rather than a re-derivation. The consequence is real and is
    stated rather than repaired: **the delivered numeral now has no exactness or legibility check
    anywhere in this chain.** Whether that belongs to `ACTION_BAND` or to
    `NUMERAL_KIND_DISCRIMINATION` is exactly the question the vault leaves open, and this run is not
    entitled to prefer an answer.
  - **One declination was added to a vault file.** `_skill/ACTION_BAND/SKILL.md`'s `description` now
    ends "does not settle how the two numerals are told apart by kind". It is a declination and not an
    ownership claim, and it is grounded in `_identity/NUMERAL_KIND_DISCRIMINATION.md`'s own bytes,
    which state that that identity "takes the inventory as already settled and answers how two
    numerals sharing one control are told apart by **kind**". It is recorded here because it is an
    addition this run made beyond restating the amended clause, and it is neither credited nor
    penalized.
  - **`L-07` unreached.** Recorded as C1's failure, not as an exception to it.
  - **A location missed at step 7 and caught at step 14** (`L-03c`). Recorded at C1.
  - **The seat.** Chosen, not conventional; C3b's `unrun` is the honest cost.
  - **The date.** `date_of_noticing`; C3a's degradation is the honest cost.
  - **No field for whether this supersession was thorough**, and none may be added.

Anything recorded above beyond these groups is written down and neither credited nor penalized.
