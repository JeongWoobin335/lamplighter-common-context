---
name: CLAUSE_SUPERSESSION
description: Take one clause of a standing assertion out of force everywhere it reached, leave the assertion and its surviving clauses standing, and write down what defeated the clause and when - the operation no path, link or string check can perform, because a clause is a claim and none of the three things a vault can be asked mechanically tracks a claim. Open the supersession record as a record entry before the assertion is touched; fix the spans by reading, with span_found_by admitting only read and line numbers, offsets and trusted addresses refused as defects; divide a compound clause on a basis named off the defeater's own bytes; take the wording down verbatim now, with the defeater, the date and the date's own kind; write retention as a prohibition with its external grounds and no severity ordering among the failure shapes; enumerate the search territory by path carrying closure_claimed no; read each territory for the three appearances - the clause quoted, the clause carried as a consequence with none of its wording, and the fallen part of a partly-defeated clause - carrying completeness_claimed no; mark the retained set at location grain; ask the defeater question and be ready to stop; bring each location out of asserting the clause and record which hand did it; note inbound cross-identity citations with no verdict attached; pre-register every failing shape before the check is run; then run C1 (no location still asserts the clause - bounded, with no outcome passes-complete), C2 (the assertion still stands at its own path), C3a (the record exists and carries its date), C3b (findable by a reader who did not write it - unrun while no convention fixes the seat), C4 (retained locations unchanged - degraded to a content comparison and saying so on its face), and calibrate the six failure shapes against a named tidied vault in which four of the six must fire. Use when a source has moved under a clause of a file that must go on standing, when a validation record says one sentence is wrong and editing that one file has already failed to fix it, when derived files or an inbound citation still carry a clause their source no longer supports, when a defeated clause must stop being asserted while the record that it once stood is kept, or when someone proposes deleting the artifact, grepping for the text, or writing a report of the places. Refuses the string check by name - it fails every correct supersession and passes botched ones, both for the same reason - and refuses four further reflex repairs: inventing a record seat, minting a location key or falling back to line numbers, writing a mechanical rule for identifying descendants, and emitting the location list and going no further. Reports every defect; stops on an idle partition, a division by taste, an unavailable both-parts rewrite, and any repair that would remove the assertion. Describes without scoring the ten things the vault leaves unsettled, so no build may be failed on any of them. Does not delete an artifact or its closure, does not stand a whole artifact down and keep it reachable, does not cancel a game object, does not check link integrity, does not judge the correctness of the assertion it operates on, and never certifies that the search was complete.
---

# Clause supersession

Use this skill on a vault in which **one clause of a standing assertion has lost force by a named
defeater at a stated time, and the assertion has not.** The file goes on existing, goes on governing,
goes on making every other claim it makes; what descended from the clause that fell comes out of force
everywhere it reached, and a record says what defeated it and when.

The deliverable is a **superseded-clause record** with C1, C2, C3a, C3b, C4 and D run against it. Two
things about this operation are worth having in mind before the first step, because every step below is
shaped by them.

**The load-bearing fact.** A clause is a claim, and none of the three things a vault can be asked
mechanically tracks a claim. Ask a **path** and you locate a file — but the clause is a span inside one,
stated once and relied on again in the same file, and the path is identical before and after the
operation, so it answers nothing about whether the clause is still in force. Ask a **link** and you
learn the reference resolves — but a reference can resolve perfectly and lean on a clause that has
fallen, so a clean link check is compatible with the whole failure state. Ask a **string** and you learn
what text is present — but a descendant can carry the clause as a consequence with none of its wording,
and the record this skill requires quotes the fallen clause verbatim without asserting it, so text
presence over-reports and under-reports **at the same time**. That is why this failure is invisible to
every instrument a vault usually has, and why the search below is irreducibly a **reading**.

**The reciprocal, which is what makes the operation possible at all.** Because assertion is not string
presence, the record can quote the fallen clause verbatim without being a location that asserts it. The
property that makes the search a reading is the same property that lets the vault go on saying *this
once stood* while no longer saying it. Take that separation away and the two aims here are not two aims
but a contradiction — one requires the wording present, the other requires it gone — and every correct
supersession would fail its own check.

### It comes back **no**, and it can come back no on this vault right now

This is an instrument, not a description, because its checks are answerable against bytes and currently
answer **no**. The live case is `ACTION_BAND`'s second clause, defeated by an amendment to its own cited
corpus paragraph, still asserted or cited across the identity, its goal, its task, its knowledge, its
method, its skill, and one inbound cross-identity citation from `EXPLANATION_PLACE` — with nothing
anywhere recording the defeat. Two validation cycles named the wrong sentence and the vault ended both
runs unchanged, because naming is not this operation. Run the procedure below on that case and C1, C3a
and C3b come back no; run it on a vault where the offending line has merely been tidied out of its own
file and step 15's calibration is what keeps the checks able to fail it.

## When to use

- A source has moved under a clause of a file that must go on standing — an amendment, a paragraph
  rewritten, a sentence a document no longer contains.
- A validation record, a review or a cycle report says one sentence is wrong, and editing that one file
  has already been tried and left the derived chain untouched.
- Derived files, a downstream skill's YAML `description`, a method check, a task step, or an inbound
  citation still carry a clause the source no longer supports.
- A defeated clause must stop being asserted **while the record that it once stood is kept** — the
  difference between a file that never said a thing and a file that stopped saying it.
- Someone proposes deleting the artifact and its closure, grepping for the clause's text, or writing a
  report of every place the clause appears and calling that the fix.

## Procedure

Sixteen steps. Each applies one thing the operation presupposes, and where the vault does not in fact
supply that thing, the step **writes the gap into a field** and lets the check that depends on it stand
`unrun` or stand **degraded**. An `unrun` is not a pass, and a degraded pass is not a clean one.

1. **Open the supersession record before the assertion is touched.** Write one line first:
   `supersession_id, opened_at, record_seat, seat_source`. Every field below attaches to that
   `supersession_id`, and nothing may attach to one that was not written first. The ordering is what
   makes step 4 possible at all: a fact recorded at the moment it obtains and the same fact
   reconstructed afterwards are not the same fact even when the reconstruction is correct, so the seat
   for the take-time fields has to exist before the fields do. `record_seat` and `seat_source` are
   **described and not scored** — no location and no filename is fixed here, and `seat_source` says only
   whether the performing build chose the seat or was handed it.

2. **Fix the subject and the spans by reading, and admit no address as a locator.** Write
   `assertion_path, assertion_exists_now, assertion_will_exist_after, subject_kind`, then one line per
   span: `span_id, quoted_text, locatable_by_description, span_found_by`. `span_found_by` admits exactly
   `read`; an entry of `line_number`, `offset` or `taken_on_trust` is not a located span but a defect at
   this step. A clause has a determinate extent **and** no address, and these are two facts: the extent
   is why an end state per location is statable at all, the addresslessness is why nothing below may
   resolve a path in place of reading. Expect a clause stated once and relied on twice more in the same
   file, and expect the addresses it was last seen at to have moved. `subject_kind` is recorded and not
   scored.

3. **Divide the clause by fact, and refuse to divide it by taste.** Write
   `clause_id, fallen_part, standing_parts[], division_basis`. `division_basis` must name what in the
   defeater's own bytes fixes where the defeat stops. If it cannot be named off those bytes, enter
   `division_by_taste` and **stop** — see *Stop rule*. This is not a fussy requirement: every downstream
   partition inherits the judgement, so step 8's retained set and step 10's end state would both be
   opinions and C4 would be scoring an opinion against itself. Do not resolve it by preferring the
   reading that looks tidier.

4. **Take the wording down now, name the defeater, date the defeat, and write the date's own kind beside
   it.** One line: `defeater_named, defeat_date, date_kind, wording_verbatim, captured_at`. All four
   content fields are captured **here and not later**, because the wording stops being available the
   moment the clause comes out of force and a reconstructed date is a different fact from the date. A
   defeat named without a date does not discharge this step. `date_kind` ∈ {`date_of_the_defeating_event`,
   `date_of_noticing`, `date_kind_unstated`} exists because what may serve as a defeater is unsettled: a
   defeater that is not an event — a source that merely stopped saying something, a standing condition
   noticed late — offers only the date of noticing. Writing the kind does not close that gap; it makes
   the degradation visible to C3a. Do not close it by admitting only datable defeaters.

5. **Write the retention prohibition and the grounds that make it one, before any removal is planned.**
   One line: `assertion_retained_at_path`, which must be the same path step 2 wrote, plus one line per
   external ground: `ground_id, dependant_path, resting_on_clause, outside_own_chain`. Retention is the
   default because an assertion survives as the same assertion through the loss of a clause, and it is a
   **prohibition** because a surviving clause can be the whole ground of something outside its own chain
   — in the live case one surviving clause is the entire ground a different identity three files away
   was derived on. This step also fixes the polarity of the whole check set: overshoot and undershoot
   are failures of the same kind, not points on a scale, so **no severity ordering may be recorded among
   the failure shapes** and no repair may be chosen as the lesser of two. A run that produced the
   assertion's absence has not scored badly; it has performed a different operation.

6. **Enumerate the search territory by path, and say in the same line that the territory is not the
   partition.** One line per member: `territory ∈ {assertion_own_file, derived_stage, inbound_citer},
   path, listed_by`. Paths bound **where to look**; reading decides **what is there**. The enumeration
   carries `closure_claimed: no` as a fixed field, because a location that arrived at the clause's
   content by another route — citing the clause's source rather than the assertion, or restating it
   independently — asserts the clause and stands outside all three territories. The field is the honest
   response, not a repair.

7. **Read each territory for the three appearances, and write the reading down as a reading.** One line
   per location: `location_id, territory, path, appearance ∈ {quoted, consequence,
   fallen_part_of_partly_defeated}, evidence, found_by`. A location can assert a clause while sharing
   none of its words — assertion is a relation between a location and a content, never between a
   location and a string. And what a reading found and what is in the vault are two separately
   inspectable things, which is why this list is an account of what was done and **never** the criterion
   the checks are run against. The list carries `completeness_claimed: no`: no rule makes the three
   appearances recognisable, two competent readings can differ without either being wrong, and the work
   can be discharged in full with a location nobody looked at hard enough still standing.

   **The check this step must not write.** A step that asked *does any file contain the fallen clause's
   text?* would be wrong in both directions at once. It would **fail every correct supersession**,
   because step 4's record quotes the fallen clause verbatim and would match; and it would **pass
   botched ones**, because a consequence-descent location carries the clause with none of its wording
   and would not match. The same fact refuses both halves, and that fact is not a nuisance — it is what
   lets the vault go on saying *this once stood* while no longer saying it. So **no step below may
   substitute a text operation for the reading.** A text search may be run as a **lead generator** whose
   only output is a list of candidate locations to go and read; its output may never be entered as an
   `appearance` row and never as a check outcome.

8. **Mark the retained set at location grain, and record that the grain has no key.** One line per
   retained location: `retained_location_id, path, containing_block, resting_on_clause,
   location_identity_basis`. The grain is the **location**, not the file: a single file can hold, inside
   one numbered list, a location resting on a fallen clause and a location resting on a surviving one,
   which is what makes *leave the untouched stages alone* and *leave the untouched locations alone*
   different instructions. `location_identity_basis` admits `none_available` and nothing else while the
   vault supplies no location identity that survives an edit to its neighbour — and line numbers were
   already refused at step 2. C4 is degraded accordingly. Do not repair this by minting a
   location-identity scheme here.

9. **Ask the defeater question from step 7's list and nothing else, and be ready to stop.** Write
   `separability_asked_from: step_7_list, separates_by ∈ {directory, file, section, none}`. Ask: *could
   these locations in fact have been reached by path — would fixing the assertion's own file in fact
   have left nothing anywhere else asserting the clause?* If `separates_by` is anything but `none`,
   record **`defeated — the partition is idle; supersession here is an edit`** and **stop**. Steps 10–16
   are not run and are **not** entered `unrun`: they have no subject. A step inside the instrument is
   allowed to defeat the reason the instrument exists, and the question is answerable only because step
   7 wrote its list down — without that list this step is unaskable and the whole chain is unfalsifiable
   in practice while looking falsifiable on paper. This is the **one** licensed termination without a
   supersession, and it terminates **having produced the finding, not having produced nothing**. The
   record carries `terminated_by ∈ {defeater_D, completed, stopped_by_stop_rule}` and has **no value
   `reported`** — a run that halts anywhere else and hands over step 7's list is detect-and-report,
   which leaves all four checks at no.

10. **Bring each enumerated location out of asserting the clause, and record which hand did it.** One
    line per location: `location_id, end_state, performer, performer_source, rewrite_available`. The
    required end state is **per location**: nothing there asserts the fallen clause, while whatever at
    that same location rests on a surviving clause is still there and still says what it said. An act
    can be recorded without being assigned: `performer` is a recorded fact and the checks are not
    entitled to score it. Where a sentence carries both a fallen and a standing part, what replaces it
    is written so the standing part survives. Where no such rewrite exists, enter `rewrite_available: no`
    and **stop** — the two moves left are to disturb a retained location or to leave a fallen part
    standing, both named failures, and step 5 has already refused any ordering that would let one be
    picked as the lesser.

11. **Record every inbound cross-identity citation and leave the check deliberately silent.** One line
    per citation: `citation_path, cites_which_part, dangles, authority ∈ {this_instrument,
    other_identity_owner}, disposition: not_settled`. A reference can be intact as a link and defeated
    as a claim — a citation that resolves perfectly can lean on a clause that has fallen, so link
    integrity and assertional soundness are independent properties of the same reference. And a file can
    be within reach and outside authority, which is what makes this a thing to note rather than a
    location step 10 must reach. `dangles` is a recorded fact **with no verdict attached**: no check
    below reads it, and it may not be promoted into evidence that the operation reached everything.

12. **Pre-register each check's failing shape before running it.** Beside C1, C2, C3a, C3b, C4 and D,
    write the observable shape **on a built vault** that makes it come back **no**; then run it and
    record what it came back no on. The thing inspected is the vault's bytes, never the account of what
    was done to it — without that split the list is both the finding and the criterion and a run
    discharges itself. "The supersession looks thorough" is not an answer any of these accepts, and a
    run that named no shape it was looking for has produced a verdict rather than a check.

13. **Record the quiescent moment as a precondition, not as a result.** Write
    `quiescent_at, concurrent_operations_known, quiescence_source`. The checks are asked *of the vault as
    it now stands*, which presupposes there is such a thing as how it now stands — a moment in which no
    other operation is part-way through a file the checks read. Nothing upstream says how such a moment
    is obtained, so `quiescence_source` is `asserted_by_the_performer` unless something read supplies
    better. Do not manufacture a mechanism for it here.

14. **Run the checks on the bytes, and let them come back no.** Each pass condition is stated as a
    condition and not as a yes/no on its question, so no polarity is left to a reader.

    - **C1 — no location still asserts the defeated clause.** Run by **reading**, in the three
      appearances, across the territory step 6 enumerated. C1 is **bounded**, and bounded in a stated
      direction: with reader-recognisability and territory-closure both unsecured, C1 can come back no
      on a location step 7 was never going to visit, and it can never come back yes in a way that
      certifies no such location exists. Admissible outcomes are `fails — at <locations>` and
      `no location found; completeness not claimed`. **There is no outcome `passes — complete`.**
      *Pre-registered failing shape:* a derived location carrying the clause as a consequence with none
      of its wording. C1 may not be run as a string search — step 7.
    - **C2 — the assertion still stands at its own path.** The one mechanical check here, and it is
      mechanical because it asks about a *file*, which has a path, and not about a clause, which has
      none. *Pre-registered failing shape:* the file absent; or present but emptied of a clause step 5
      recorded as an external ground. A missing assertion is an overshoot, not a lesser pass.
    - **C3a — the record of the defeat exists, and carries its date.** Scored. *Pre-registered failing
      shape:* a record with the wording and the defeater and no date. `date_kind` from step 4 is
      reported here and **degrades** C3a when it reads `date_of_noticing` or `date_kind_unstated`: the
      check cannot tell a date that dates the defeat from a date that dates the noticing.
    - **C3b — the record is findable by a reader who did not write it.** Stands **`unrun`** while no
      convention fixes where the record lives. Three seats have precedent, no index exists, and a check
      performed by a searcher can come back no on a record that exists — or come back yes only because
      the checker is the person who wrote it, which is the one reading that makes the check worthless.
      **An `unrun` is not a pass.** Do not close it by inventing a filename or a seat convention.
    - **C4 — the locations resting on surviving clauses are unchanged.** **Degraded**, and the
      degradation is written on the face of the result: `C4 — content comparison; cannot detect a
      disturbance that reads as an improvement`. With no location identity surviving an edit to a
      neighbour, file byte-identity is the wrong grain, so the check falls back to reading the retained
      locations before and after and judging that they still say what they said — exactly the comparison
      a *disturbed retained location* is written to catch **whether or not the change was an
      improvement**, and exactly the comparison most likely to wave one through. It may catch gross
      disturbance; it may never be recorded as a clean pass.
    - **D — the defeater from step 9**, carried into the check set with its own outcome so that a run
      which was never in danger of being defeated says so in the same place the other outcomes are read.

15. **Calibrate the shape set against the named tidied state before trusting any pass.** The six shapes
    — a location still asserting the clause; a location asserting it without quoting it; a location
    asserting the fallen part of a partly-defeated clause; a missing assertion; no record or a record
    without its date; a disturbed retained location — are run as a **set with no severity ordering**.
    Then run them against this state: the offending line gone from the assertion's own file, five
    derived files and one citation still carrying the clause, nothing recording the defeat. **Four of
    the six must fire.** If fewer fire, what has failed is **the check set and not the vault**, and no
    pass recorded by that set is admissible. The whole value of the checks rests on the shapes being
    jointly discriminating enough to separate a tidied vault from a superseded one, and that is a claim
    to be tested rather than asserted.

16. **Close the record in two field groups that never mix.**
    *Scored*: C1, C2, C3a, C4 and D, each with its pre-registered failing shape and its outcome, plus
    C3b in its `unrun` state and the degradation notes on C1, C3a and C4.
    *Described and not scored*: the assertion and its path; the spans, with the fallen part
    distinguished from the standing parts, and their `division_basis`; the defeater, the date and its
    `date_kind`; the wording the clause had; step 7's locations with the appearance of each; step 8's
    retained set with `location_identity_basis`; step 10's per-location outcome, `performer` and
    `performer_source`; step 11's citations with `dangles` and `disposition`; `record_seat` and
    `seat_source`; `subject_kind`; `successor` where one exists; `terminated_by`; and the content list
    left **open** — anything recorded beyond these is written down and neither credited nor penalized.
    The record must be able to hold a field the checks are not entitled to score, and the check set must
    be closed enough that a recorded fact outside it draws nothing. **There is no field for whether the
    supersession was thorough, and none may be added:** no inspection could come back no on it, so it
    would make the record unfailable in principle while looking rigorous.

## Stop rule

Every defect is reported. Four states stop the run, each for its own reason:

- **D at step 9 comes back other than `none`.** The partition is idle, supersession here is an edit, and
  the goal above this instrument is wrong. Record the finding and stop. This is the one termination
  without a supersession, and stopping short anywhere else is detect-and-report wearing the branch's
  clothes.
- **`division_by_taste` at step 3.** Everything downstream would inherit the judgement.
- **`rewrite_available: no` at step 10.** Both remaining moves are named failures and there is no
  ordering to choose between them. The instance is undischargeable and this skill says so rather than
  picking one.
- **Any repair that would remove the assertion.** Refused outright, whatever it would do for C1 — the
  surviving clauses hold up a dependant outside their own chain.

Five reflex repairs are refused **by name**, because each closes a check by undoing the thing the check
is for:

1. **Closing C1 with a string search.** It fails every correct supersession and passes some botched
   ones, both for the same reason; a clean text run is compatible with the whole failure state.
2. **Closing C3b by inventing a filename or a seat.**
3. **Closing C4 by minting a location key, or by falling back to line numbers.**
4. **Closing the reader-recognisability gap by writing a mechanical rule for identifying descendants.**
   The reason no such rule can be complete is this chain's own load-bearing fact, so a rule offered here
   would be a fabrication dressed as a repair.
5. **Emitting step 7's list and going no further.** That leaves all four checks at no, and it is what
   two cycles have already produced.

## Honest states

Five states are **not defects and not passes**, and they are carried forward rather than closed. Each
traces to something the vault does not secure. A check standing `unrun` **blocks the claim that the
supersession was checked and never stands in for having passed**; a check standing `degraded` **names
its degradation on the face of the result**.

- `three appearances — reader-recognisable, no rule makes them so` and `territory closure — nowhere
  established` together leave **C1 bounded**: the outcome `passes — complete` does not exist, step 7's
  list carries `completeness_claimed: no` and step 6's enumeration carries `closure_claimed: no`. Do not
  close either by writing the missing rule.
- `location identity — none survives an edit to a neighbour` leaves **C4 degraded** to a content
  comparison, named as such on the result. Do not close it by inventing a scheme for identifying
  locations; a scheme judged case by case turns the retention check into an opinion about whether the
  change was an improvement, which is the judgement the check exists to refuse.
- `record seat — no convention fixes where it is` leaves **C3b `unrun`**. Do not close it by choosing a
  filename; three seats have precedent and choosing among them is not this instrument's to do.
- `defeat moment — determinate only for an event defeater` **degrades C3a** whenever `date_kind` is
  `date_of_noticing` or unstated. Do not close it by admitting only datable defeaters.
- `both-parts rewrite — availability established for one sentence only` is what makes step 10's
  `rewrite_available: no` a **stop** rather than a defect. It records a gap in what has been examined,
  not a fault in the build performing the supersession.

## What this skill refuses to settle

Ten matters the vault states nothing on. They are **described and not scored**, this skill is not
entitled to prefer an answer on any of them, and **no build may be failed on any of them** — a record
that fails a build here has exceeded the skill.

1. **A determinate class of subject.** `subject_kind` is written down and never scored, and step 10 is
   written to the location and not to the kind of file the location sits in. The pressure — that step
   7's list can include a `_skill/SKILL.md` YAML `description`, a `_method/` check and a `_task/` step,
   each itself clause-bearing — is carried as an argument, not a decision.
2. **A kind of defeater.** `defeater_named` is required; `defeater_kind` is described. No admissibility
   test is run on it, and the consequence for the date is C3a's degradation.
3. **A successor clause.** `successor` may be `none`. A build that puts a new clause where the old one
   stood and a build that leaves the place empty are neither better nor worse by this skill's lights.
4. **A seat for the record.** `record_seat` and `seat_source` are described. **No convention is invented
   here**, and C3b's `unrun` is the honest cost of that.
5. **Who performs the re-derivation, and at what grain untouched parts are held fixed.** `performer` and
   `performer_source` are recorded and not judged; the performer is required only to be identifiable.
   The grain is fixed at **location** by step 8, with `location_identity_basis: none_available` carried
   openly rather than closed.
6. **A rule for identifying a clause's descendants.** There is no field for one, and the absence is the
   entry. What stands in its place is the *reason* no such rule can be complete — assertion is not
   string presence — and the two honest consequences: step 7 requires the looking, and C1 has no
   complete pass.
7. **A disposition for inbound cross-identity citations.** `disposition: not_settled` is recorded and no
   check reads it. Whether such a citation is a location step 10 must reach is preferred neither way.
8. **The registry question.** This file stands at `_skill/CLAUSE_SUPERSESSION/SKILL.md` because the
   chain's conventional path fixes it. That resolves where this skill lands and resolves nothing about
   whether a concept whose subject is the vault belongs in `_identity/` at all.
9. **Self-application.** This file is itself a standing assertion with clauses, resting on the method
   above it. Whether the procedure above could be run on this file coherently is noticed and settled
   neither way.
10. **`additional_chain_authoring_skill`'s non-applicability is carried on report, not from bytes.** That
    skill was outside this step's declared read set and was not read here. Nothing above rests on its
    bytes, and the exclusion is repeated with its provenance intact rather than laundered into a
    verified one.

Because of these ten and the five states above, this skill fixes **what any conforming supersession must
be checked for** and does **not** describe one. A builder is free on all ten; a checker is silent on all
ten.

## Boundary

Not **deleting an artifact and its closure** — that is `artifact_retraction_skill`, which ends in the
artifact's absence, keys every step on file paths, and answers to a fault that was wrong at authoring;
its terminal zero-dangling check would pass vacuously here on a correct run and equally vacuously on a
botched one. Not **standing a whole artifact down and keeping it reachable** — nothing would survive
inside it to go on governing, so steps 8 and 10 would have nothing to partition. Not `CANCELLATION`,
which removes a whole declaration inside a running battle, records nothing as having survived, and is
constitutively singular. Not `RESTART`, whose residue check has C1's shape and whose totality is this
skill's opposite — retention of everything except one clause is the whole of what happens here. Not
`ORIGIN_OF_VISUAL_MATERIAL`, whose take-time recording pattern step 4 shares while sharing none of its
subject. Not **getting a better sentence into the file** — an edit, an amendment or a correction; a
one-file edit records no defeater and no date and leaves every other location standing, and an amendment
that puts a new clause where the old one stood is a fresh assertion by that file's author, which this
neither requires nor forbids. Not **naming the places and stopping** — that leaves all four checks at
no. Not **link integrity or vault hygiene** — step 11 records non-dangling as a fact with no verdict.
Not the **correctness of the assertion being operated on**, nor of any dependant of its surviving
clauses: the assertion is the patient and never the instrument. And not a **discipline of keeping
records up to date** — the checks are run on bytes, and a vault with the attitude and not the checks
fails them.

## The instrument is not applied here

**Authoring what supersession does is not performing one, and none was performed at this step.** This
file is the instrument, not a run of it. The live case appears above only as **evidence of what the
steps and checks must survive** — the clause stated once and relied on twice more in the same file, the
addresses that had already moved, the consequence-descent, the partial defeat, the interleaving inside
one numbered list, and the non-dangling inbound citation — and never as a thing acted on.
`_identity/ACTION_BAND.md` and every file of its chain stand **byte-identical** and were not opened at
this step; `_identity/EXPLANATION_PLACE.md` likewise. `_skill/ACTION_BAND/SKILL.md`,
`_skill/EXPLANATION_PLACE/SKILL.md` and `_skill/NUMERAL_KIND_DISCRIMINATION/SKILL.md` were read for this
vault's terminal-skill form only and left unchanged. This step created exactly one file, the one you are
reading, inside exactly one new folder. Applying the instrument to the live case is a separate act by a
later hand, and it will produce a superseded-clause record — not another copy of this file.

## Derivation

[CLAUSE_SUPERSESSION](../../_identity/CLAUSE_SUPERSESSION.md) → [clause_supersession_goal](../../_goal/clause_supersession_goal.md) → [clause_supersession_task](../../_task/clause_supersession_task.md) → [clause_supersession_knowledge](../../_knowledge/clause_supersession_knowledge.md) → [clause_supersession_method](../../_method/clause_supersession_method.md) → CLAUSE_SUPERSESSION (this skill).

No outgoing chain edge: this is the terminus.
