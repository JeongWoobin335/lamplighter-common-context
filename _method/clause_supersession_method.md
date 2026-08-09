# Method — the record opened first, the reading no operation can replace, and the checks that may come back no

*Derived by reading [`_knowledge/clause_supersession_knowledge.md`](../_knowledge/clause_supersession_knowledge.md).*

## How that knowledge is applied

Each step below applies a presupposition the knowledge names, and says which. Where the knowledge
records a presupposition as **not secured**, the step it belongs to does not close it: it writes the
gap into a field and lets the check that depends on it stand `unrun` or stand **degraded**. An
`unrun` is not a pass, and a degraded pass is not a clean one.

1. **Open the supersession record as a record entry before the assertion is touched.** Write one line
   first: `supersession_id, opened_at, record_seat, seat_source`. Every field written below attaches
   to that `supersession_id`, and nothing may attach to one that was not written first. This ordering
   is what makes step 4 possible at all — *a fact recorded at the moment it obtains and the same fact
   reconstructed afterwards are not the same fact, even when the reconstruction is correct*, so the
   seat for the take-time fields has to exist before the fields do. `record_seat` and `seat_source`
   are **described and not scored**: no location and no filename is fixed here (see *What this method
   does not settle*, item 4), and `seat_source` says only whether the performing build chose the seat
   or was handed it.

2. **Fix the subject and the spans by reading, and admit no address as a locator.** Write
   `assertion_path, assertion_exists_now, assertion_will_exist_after, subject_kind` and then one line
   per span: `span_id, quoted_text, locatable_by_description, span_found_by`. `span_found_by` admits
   exactly `read` — an entry of `line_number`, `offset` or `taken_on_trust` is not a located span but
   a defect at this step. This applies *a clause has a determinate extent and no address, and these
   are two facts and not one*: the extent is why an end state per location is statable at all, and
   the addresslessness is why nothing below may resolve a path in place of reading. In the live case
   the clause is stated once and relied on twice more in the same file, and three of the addresses it
   was last seen at had already moved. `subject_kind` is recorded and **not scored** (item 1).

3. **Divide the clause by fact, and refuse to divide it by taste.** Write
   `clause_id, fallen_part, standing_parts[], division_basis`. `division_basis` must name what in the
   defeater's own bytes fixes where the defeat stops. This applies *a compound clause divides, and
   divides by fact rather than by taste*, and the knowledge states the consequence of its failing:
   every downstream partition inherits the judgement, so step 8's retained set and step 10's end
   state would both be opinions and check C4 would score an opinion against itself. A division whose
   basis cannot be named off the defeater's bytes is entered `division_by_taste` and **stops the
   run** — see `## Stop rule`. It is not resolved by preferring the reading that looks tidier.

4. **Take the wording down now, name the defeater, date the defeat, and write the date's own kind
   beside it.** One line: `defeater_named, defeat_date, date_kind, wording_verbatim, captured_at`.
   All four content fields are captured at this step and not later, because the wording stops being
   available the moment the clause comes out of force and a reconstructed date is a different fact
   from the date. A defeat named without a date does not discharge this step. `date_kind` ∈
   {`date_of_the_defeating_event`, `date_of_noticing`, `date_kind_unstated`} exists because the
   knowledge records step 2's determinate moment as **unsecured**: with the kind of defeater
   unsettled, a defeater that is not an event — a source that merely stopped saying something, a
   standing condition noticed late — offers only the date of noticing. Writing the kind does not
   close that gap; it makes the degradation visible to C3. **Do not close it by admitting only
   datable defeaters**, which would settle item 2 here, at the stage furthest from a source.

5. **Write the retention prohibition and the grounds that make it one, before any removal is
   planned.** One line: `assertion_retained_at_path` — which must be the same path step 2 wrote —
   plus one line per external ground: `ground_id, dependant_path, resting_on_clause,
   outside_own_chain`. This applies two presuppositions at once: *an assertion survives as the same
   assertion through the loss of a clause*, which is what lets retention be the default rather than a
   concession, and *a surviving clause can be the whole ground of something outside its own chain*,
   which is what makes retention a prohibition — in the live case one surviving clause is the entire
   ground a different identity three files away was derived on. It also fixes the polarity of the
   whole check set: *overshoot and undershoot are failures of the same kind, not points on a scale*,
   so **no severity ordering may be recorded among the failure shapes** and no repair may be chosen
   as the lesser of two. A run that produced the assertion's absence has not scored badly; it has
   performed a different operation.

6. **Enumerate the search territory by path, and say in the same line that the territory is not the
   partition.** One line per member: `territory ∈ {assertion_own_file, derived_stage, inbound_citer},
   path, listed_by`. This applies *the search territory is enumerable by path even though the
   partition is not* — paths bound **where to look**, reading decides **what is there**. The
   enumeration carries `closure_claimed: no` as a fixed field, because the knowledge records step 4's
   closure as **unsecured**: a location that arrived at the clause's content by another route —
   citing the clause's source rather than the assertion, or restating it independently — asserts the
   clause and stands outside all three territories. The field is the honest response, not a repair.

7. **Read each territory for the three appearances, and write the reading down as a reading.** One
   line per location: `location_id, territory, path, appearance ∈ {quoted, consequence,
   fallen_part_of_partly_defeated}, evidence, found_by`. This applies *a location can assert a clause
   while sharing none of its words* — assertion is a relation between a location and a content, never
   between a location and a string — and *what a reading found and what is in the vault are two
   separately inspectable things*, which is why this list is an account of what was done and never
   the criterion the checks are run against. The list carries `completeness_claimed: no`, because the
   knowledge records the reader-recognisability of the three appearances as **unsecured**: no rule
   makes them recognisable, two competent readings can differ without either being wrong, and the
   task can be discharged in full with a location nobody looked at hard enough still standing.

   **The check this step must not write.** A step that asked *does any file contain the fallen
   clause's text?* would be wrong in both directions at once, and the knowledge says why: text
   presence **over-reports and under-reports simultaneously**. It would fail every correct
   supersession, because the record step 4 opened quotes the fallen clause verbatim and would match;
   and it would pass botched ones, because a consequence-descent location carries the clause with
   none of its wording and would not match. The same fact refuses both halves: *quoting a clause and
   asserting it are different acts, distinguishable in the bytes*, and that separation is not a
   nuisance but the thing that makes the operation possible — it is what lets the vault go on saying
   *this once stood* while no longer saying it. Take it away and the two aims this chain serves are
   not two aims but a contradiction. So: **no step below may substitute a text operation for the
   reading.** A text search may be run as a *lead generator* whose only output is a list of candidate
   locations to go and read; its output may never be entered as an `appearance` row and never as a
   check outcome.

8. **Mark the retained set at location grain, and record that the grain has no key.** One line per
   retained location: `retained_location_id, path, containing_block, resting_on_clause,
   location_identity_basis`. The grain is the **location** and not the file, applying *descent is per
   location and not per file*: a single file holds, inside one numbered list, a location resting on a
   fallen clause and a location resting on a surviving one, which is what makes *leave the untouched
   stages alone* and *leave the untouched locations alone* different instructions.
   `location_identity_basis` admits `none_available` and nothing else while the vault supplies no
   location identity that survives an edit to its neighbour — the knowledge records this as
   **unsecured**, and line numbers were already refused at step 2. C4 is degraded accordingly. **Do
   not repair it by minting a location-identity scheme here**; that is item 5, and inventing it would
   be manufacturing the meaning a stage further from a source that has none.

9. **Ask the goal's own separability question from step 7's list and nothing else, and be ready to
   stop.** Write `separability_asked_from: step_7_list, separates_by ∈ {directory, file, section,
   none}`. Ask: *could these locations in fact have been reached by path — would fixing the
   assertion's own file in fact have left nothing anywhere else asserting the clause?* If
   `separates_by` is anything but `none`, record **`defeated — the partition is idle; supersession
   here is an edit`** and **stop**. Steps 10–16 are not run and are not entered `unrun`: they have no
   subject. This applies *a step inside the instrument can defeat the reason the instrument exists*,
   and the question is answerable only because step 7 wrote its list down — were it not, this step is
   unaskable and the whole chain is unfalsifiable in practice while looking falsifiable on paper.
   It also applies *a finding which defeats the goal and a report which substitutes for the operation
   are different outcomes*: this is the **one** licensed termination without a supersession, and it
   terminates **having produced the finding, not having produced nothing**. The record therefore
   carries `terminated_by ∈ {defeater_D, completed, stopped_by_stop_rule}` and has no value
   `reported` — a run that halts anywhere else and hands over step 7's list is detect-and-report,
   which leaves all four checks at no and which two cycles have already produced.

10. **Bring each enumerated location out of asserting the clause, and record which hand did it.** One
    line per location: `location_id, end_state, performer, performer_source, rewrite_available`. The
    required end state is per location: nothing there asserts the fallen clause, while whatever at
    that same location rests on a surviving clause is still there and still says what it said. This
    applies *an act can be recorded without being assigned*: `performer` is a recorded fact and the
    checks are not entitled to score it (item 5). Where a sentence carries both a fallen and a
    standing part, what replaces it is written so the standing part survives. Where no such rewrite
    exists, enter `rewrite_available: no` and **stop** — the knowledge records step 7's rewrite
    availability as **unsecured** and only one such sentence has ever been examined; the two moves
    left are to disturb a retained location or to leave a fallen part standing, both named failures,
    and step 5 has already refused any ordering that would let one be picked as the lesser.

11. **Record every inbound cross-identity citation and leave the check deliberately silent.** One
    line per citation: `citation_path, cites_which_part, dangles, authority ∈ {this_instrument,
    other_identity_owner}, disposition: not_settled`. This applies *a reference can be intact as a
    link and defeated as a claim* — the one live citation resolves perfectly and leans on a clause
    that has fallen, so link integrity and assertional soundness are independent properties of the
    same reference — and *a file can be within reach and outside authority*, which is what makes this
    a thing to note rather than a location step 10 must reach. `dangles` is a recorded fact **with no
    verdict attached**: no check below reads it, and it may not be promoted into evidence that the
    operation reached everything. `disposition` is fixed at `not_settled` (item 7).

12. **Pre-register each check's failing shape before running it.** Beside C1, C2, C3a, C3b, C4 and D,
    write the observable shape on a built vault that makes it come back **no**; then run it and record
    what it came back no on. The thing inspected is the vault's bytes, never the account of what was
    done to it — *what a reading found and what is in the vault are two separately inspectable
    things*, and without that split the list is both the finding and the criterion and a run
    discharges itself. "The supersession looks thorough" is not an answer any of these accepts, and a
    run that named no shape it was looking for has produced a verdict rather than a check.

13. **Record the quiescent moment as a precondition, not as a result.** Write
    `quiescent_at, concurrent_operations_known, quiescence_source`. The checks are asked *of the vault
    as it now stands*, which presupposes there is such a thing as how it now stands — a moment in
    which no other operation is part-way through a file the checks read. Nothing upstream says how
    such a moment is obtained, so `quiescence_source` is `asserted_by_the_performer` unless something
    read supplies better, and this step does not manufacture a mechanism for it.

14. **Run the four checks on the bytes, and let them come back no.** Each check's pass condition is
    stated as a condition and not as a yes/no on its question, so no polarity is left to a reader.

    - **C1 — no location still asserts the defeated clause.** Run by **reading**, in the three
      appearances, across the territory step 6 enumerated. C1 is **bounded**, and bounded in a stated
      direction: with reader-recognisability and territory-closure both unsecured, C1 can come back
      no on a location step 7 was never going to visit, and it can never come back yes in a way that
      certifies no such location exists. Its admissible outcomes are therefore
      `fails — at <locations>` and `no location found; completeness not claimed`. **There is no
      outcome `passes — complete`.** Pre-registered failing shape: a derived location carrying the
      clause as a consequence with none of its wording. C1 may not be run as a string search — step 7.
    - **C2 — the assertion still stands at its own path.** The one mechanical check here, and it is
      mechanical because it asks about a *file*, which has a path, and not about a clause, which has
      none. Pre-registered failing shape: the file absent; or present but emptied of a clause step 5
      recorded as an external ground. A missing assertion is an overshoot and not a lesser pass.
    - **C3a — the record of the defeat exists, and carries its date.** Scored. Pre-registered failing
      shape: a record with the wording and the defeater and no date — which the goal counts as a
      failure in its own right. `date_kind` from step 4 is reported here and **degrades** C3a when it
      reads `date_of_noticing` or `date_kind_unstated`: the check cannot tell a date that dates the
      defeat from a date that dates the noticing.
    - **C3b — the record is findable by a reader who did not write it.** Stands **`unrun`** while no
      convention fixes where the record lives. The knowledge records this as unsecured: three seats
      have precedent, no index exists, and a check performed by a searcher can come back no on a
      record that exists, or come back yes only because the checker is the person who wrote it —
      the one reading that makes the check worthless. **An `unrun` is not a pass.** Do not close it by
      inventing a filename or a seat convention.
    - **C4 — the locations resting on surviving clauses are unchanged.** **Degraded**, and the
      degradation is written on the face of the result: `C4 — content comparison; cannot detect a
      disturbance that reads as an improvement`. With no location identity surviving an edit to a
      neighbour, file byte-identity is the wrong grain and the check falls back to reading the
      retained locations before and after and judging that they still say what they said — exactly
      the comparison a *disturbed retained location* is written to catch **whether or not the change
      was an improvement**, and exactly the comparison most likely to wave one through. It may catch
      gross disturbance; it may never be recorded as a clean pass on the goal's own wording.

15. **Calibrate the shape set against the named tidied state before trusting any pass.** The six
    shapes — a location still asserting the clause; a location asserting it without quoting it; a
    location asserting the fallen part of a partly-defeated clause; a missing assertion; no record or
    a record without its date; a disturbed retained location — are run as a **set with no severity
    ordering**. Then run them against the state the knowledge names: the offending line gone, five
    derived files and one citation still carrying the clause, nothing recording the defeat.
    **Four of the six must fire.** If fewer fire, what has failed is the check set and not the vault,
    and no pass recorded by that set is admissible. This applies *the six failure shapes are jointly
    discriminating enough to separate a tidied vault from a superseded one* — a claim about the
    shapes, tested against a named state rather than asserted, and the whole value of the check rests
    on it.

16. **Close the record in two field groups that never mix.** *Scored*: C1, C2, C3a, C4 and D, each
    with its pre-registered failing shape and its outcome, plus C3b in its `unrun` state and the
    degradation notes on C1, C3a and C4. *Described and not scored*: the assertion and its path; the
    spans with the fallen part distinguished from the standing parts and their `division_basis`; the
    defeater, the date and its `date_kind`; the wording the clause had; step 7's locations with the
    appearance of each; step 8's retained set with `location_identity_basis`; step 10's per-location
    outcome, `performer` and `performer_source`; step 11's citations with `dangles` and
    `disposition`; `record_seat` and `seat_source`; `subject_kind`; `successor` where one exists;
    `terminated_by`; and the content list left **open** — anything the run recorded beyond these is
    written down and neither credited nor penalized. This applies *an act can be recorded without
    being assigned, and a fact recorded without a verdict attached*: the record must be able to hold
    a field the checks are not entitled to score, and the check set must be closed enough that a
    recorded fact outside it draws nothing. There is no field for whether the supersession was
    thorough, and none may be added: no inspection could come back no on it, so it would make the
    record unfailable in principle while looking rigorous.

## Stop rule

Every defect is reported. Four states stop the run, and each stops it for its own reason:

- **D at step 9 comes back other than `none`.** The partition is idle, supersession here is an edit,
  and the goal above this method is wrong. Record the finding and stop. This is the one termination
  without a supersession, and it is licensed only by that named branch — stopping short anywhere else
  is detect-and-report wearing the branch's clothes.
- **`division_by_taste` at step 3.** Everything downstream would inherit the judgement.
- **`rewrite_available: no` at step 10.** Both remaining moves are named failures and there is no
  ordering to choose between them. The instance is undischargeable and the method says so rather than
  picking one.
- **Any repair that would remove the assertion.** Refused outright, whatever it would do for C1 — the
  surviving clauses hold up a dependant outside their own chain.

Five reflex repairs are refused by name, because each closes a check by undoing the thing the check is
for:

1. Closing C1 with a string search. It fails every correct supersession and passes some botched ones,
   both for the same reason; a clean text run is compatible with the whole failure state.
2. Closing C3b by inventing a filename or a seat.
3. Closing C4 by minting a location key, or by falling back to line numbers.
4. Closing the reader-recognisability gap by writing a mechanical rule for identifying descendants.
   The reason no such rule can be complete is the same load-bearing fact, so a rule offered here would
   be a fabrication dressed as a repair.
5. Emitting step 7's list and going no further. That leaves all four checks at no.

## Note — five honest states, distinct from defects

These are the checks' states, not the vault's faults, and they are carried forward rather than closed.
Each traces to a presupposition the knowledge records as **not secured by the vault**.

`three appearances — reader-recognisable, no rule makes them so` and `territory closure — nowhere
established` together leave **C1 bounded**: the outcome `passes — complete` does not exist, and step
7's list carries `completeness_claimed: no` and `closure_claimed: no`. Do not close either by writing
the missing rule; the reason no rule can be complete is this chain's own load-bearing fact, and a rule
written here would take ownership of something nothing read supplies.

`location identity — none survives an edit to a neighbour` leaves **C4 degraded** to a content
comparison, named as such on the result. Do not close it by inventing a scheme for identifying
locations; a scheme judged case by case turns the retention check into an opinion about whether the
change was an improvement, which is the judgement the check exists to refuse.

`record seat — no convention fixes where it is` leaves **C3b `unrun`**, and an `unrun` is not a pass.
Do not close it by choosing a filename; three seats have precedent and choosing among them is not
this chain's to do.

`defeat moment — determinate only for an event defeater` **degrades C3a** whenever `date_kind` is
`date_of_noticing` or unstated. Do not close it by admitting only datable defeaters, which would
settle the kind-of-defeater question at the stage furthest from a source.

`both-parts rewrite — availability established for one sentence only` is what makes step 10's
`rewrite_available: no` a **stop** rather than a defect. It records a gap in what has been examined,
not a fault in the build performing the supersession.

## What this method does not settle, because the knowledge presupposes nothing on it

The knowledge carries ten unsettled matters and presupposes and supplies nothing on any of them. They
are carried here as **described-and-not-scored fields**, and this method is not entitled to prefer an
answer on one.

1. **A determinate class of subject.** `subject_kind` is written down and never scored. Step 10 is
   written to the location and not to the kind of file the location sits in. The recorded pressure —
   that step 7's list, in the live case, includes a `_skill/SKILL.md` YAML `description`, a `_method/`
   check and a `_task/` step, each itself clause-bearing — is carried as an argument, not a decision.
2. **A kind of defeater.** `defeater_named` is required; `defeater_kind` is described. No
   admissibility test is run on it, and the consequence for the date is the C3a degradation above.
3. **A successor clause.** `successor` may be `none`; a build that puts a new clause where the old one
   stood and a build that leaves the place empty are neither better nor worse by this method's lights.
4. **A seat for the record.** `record_seat` and `seat_source` are described. **No convention is
   invented here**, and C3b's `unrun` is the honest cost of that.
5. **Who performs the re-derivation, and at what grain untouched parts are held fixed.** `performer`
   and `performer_source` are recorded and not judged; the performer is required only to be
   identifiable. The grain is fixed at **location** by step 8, with `location_identity_basis:
   none_available` carried openly rather than closed.
6. **A rule for identifying a clause's descendants.** There is no field for one, and the absence is
   the entry. What this method supplies instead is the reason no such rule can be complete — assertion
   is not string presence — and the two honest consequences: step 7 requires the looking, and C1 has
   no complete pass.
7. **A disposition for inbound cross-identity citations.** `disposition: not_settled` is recorded and
   no check reads it. Whether such a citation is a location step 10 must reach is preferred neither
   way.
8. **The registry question.** This file stands at `_method/clause_supersession_method.md` because the
   chain's conventional path fixes it. That resolves where this method lands and resolves nothing
   about whether a concept whose subject is the vault belongs in `_identity/` at all.
9. **Self-application.** This file is itself a standing assertion with clauses, resting on the
   knowledge above it. Whether the steps above could be run on this file coherently is noticed and
   settled neither way.
10. **`additional_chain_authoring_skill`'s non-applicability is carried on report, not from bytes.**
    That skill is outside this step's declared read set and was not read here. Nothing above rests on
    its bytes, and the exclusion is repeated with its provenance intact rather than laundered into a
    verified one.

Because of these ten and the five states above, this method fixes **what any conforming supersession
must be checked for** and does **not** describe one. No supersession has been performed in this vault,
and describing one here would be manufacturing the meaning a stage further from a source that has none.

## The instrument is not applied here

Stating how a supersession's knowledge is applied is not applying it, and none was applied at this
step. The live case is used above only as **evidence of what the steps and checks must survive** — the
clause stated once and relied on twice more in the same file, the addresses that had already moved,
the consequence-descent, the partial defeat, the interleaving inside one numbered list, and the
non-dangling inbound citation — and never as a thing acted on. `_identity/ACTION_BAND.md` and every
file of its chain were **not opened at this step** and stand byte-identical;
`_identity/EXPLANATION_PLACE.md` likewise; `_method/action_band_method.md`,
`_method/explanation_place_method.md`
and `_method/numeral_kind_discrimination_method.md` were read for this vault's method-file form only
and left unchanged. This step created exactly one file, the one you are reading.

## Chain position

← appliedThrough — [clause_supersession_knowledge](../_knowledge/clause_supersession_knowledge.md)

→ developsSkill — [CLAUSE_SUPERSESSION](../_skill/CLAUSE_SUPERSESSION/SKILL.md)

That forward pointer names the destination the **skill** step of this run generates via
`/skill-creator`. The folder and the file are **not on disk** and **this step did not create them** —
generating the terminus belongs to the next step, not to this one. The provenance of that absence is
stated rather than overstated: the seat `_skill/CLAUSE_SUPERSESSION/` was verified free vault-wide at
this run's declaration step and the skill step has not yet been performed; the `_skill/` listing lies
outside this step's declared read set and was not re-probed here, so the claim is carried with its
provenance intact rather than laundered into a verified one.
