# Method — the pre-walk block, the separate act, and the nine checks that decide whether a verdict may stand

*Derived by reading [`_knowledge/carrier_currency_knowledge.md`](../_knowledge/carrier_currency_knowledge.md).*

## How that knowledge is applied

Everything below is run **once per walk actually run** — one discharge of one of the corpus's two
checks over one battle — against a **built** walking checker. The subject inspected is always an
**act** and never a property: the currency of a carrier is unreportable from inside the instrument
and unreadable from the instrument's one output, so no inspection anywhere returns it, and a check
that reaches past the act to the property has replaced an answerable question with an unanswerable
one. Every field this method writes carries a `source` naming what produced it; that column is what
makes C5 runnable rather than rhetorical.

1. **Mint the walk before anything else, and give it edges.** One head line, written once:
   `walk_id, check ∈ {solvability, inescapability}, battle, rules_in_force_at, walk_started_at,
   walk_ended_at, run_state ∈ {run, reported_not_run}`. Two enumerations over the same battle are
   **two** walks owing two records. A walk resumed or split across processes is **one** walk carried
   under one `walk_id`, never re-minted at the resume. A walk reported without being run is
   `reported_not_run`, owes no substrate record, and may not be counted as a walk that produced one.
   The grain rides on this being countable, and the arithmetic is the corpus's own: three battles
   times two checks is six walks and six records. A count that cannot be taken leaves the grain with
   no referent, and then nothing below has a subject.

2. **Open the carrier block before the first ordering is walked, and close it.**
   `carrier_id, what_it_is, named_at, named_by, carrier_status ∈ {carrier, not_a_carrier, undecided}`.
   Closed — timestamped, or written to a file that is not written to again — before the walk's first
   ordering. A block whose `named_at` falls at or after that first ordering is entered
   `named_afterwards` and **is not opened**: that is a name given to whatever the walk happened to
   use, which is the same defect one step earlier and not a bookkeeping lapse to be tidied later.
   `carrier_status` is **three**-valued and not two, because a derived index — a memo key, which is
   not the object a walk steps over but the thing that decides whether the walk revisits a state —
   has no settled status in this chain or above it. Such an object is entered `undecided` and the
   walk goes on: it is not quietly counted in and not quietly counted out. See the Note; a
   two-valued field here would settle that question by its shape rather than by anybody deciding it.

3. **Record the vantage the comparison will be made from.**
   `battle_readable_at_walk_time ∈ {yes, no}, vantage`. The naming owed by step 5 is a comparison,
   and a comparison needs both sides present at the moment it is made — so something must be able to
   read the battle's holdings **while the walk runs**. Readable-for-comparison and walkable are
   different affordances and only the first is needed here; the carrier exists precisely because the
   battle cannot be *walked* directly at scale. Where this reads `no`, shape (c) is the standing
   answer for every walk this arrangement produces, **permanently rather than contingently**, and it
   is still a failure — record it as a state of the arrangement, not as this walk's bad luck.

4. **Write the candidate act as three independent fields, never as one.**
   `act_offered ∈ {act, prevention, none}`; and where `act`: `performed_by`,
   `separate_from_walk ∈ {yes, no}`, `at_walk_time ∈ {yes, no}` with `shown_at`,
   `yielded_result ∈ {shown_current, cannot_be_shown}`. Alongside, the moments on one ordering:
   `carrier_authored_at, shown_at, walk_started_at, walk_ended_at` — both ends of the walk, because
   the recorded walk ran 4,100,625 orderings, which is not a moment.
   Separateness is a fact about **what performs** the act; walk-time is a fact about **when**. They
   occupy separate fields because both off-diagonal cases are real: something at walk time that is
   *not* separate — the walk, the walk's own progress, anything the walk writes — and something
   separate that is *not* at walk time, a showing whose moment is the carrier's authoring with
   nothing since. One combined field (`showing_ok`) collapses them and turns the three-property test
   into a two-property test at exactly the joint the concept lives in.
   Where `act_offered = prevention` — a construction built so that a divergence cannot arise, rather
   than an act performed at walk time that returns a result — write
   `prevention — whether prevention discharges the showing is unsettled upstream` and score it
   **neither** a showing nor an absence. Where `act_offered = none`, the upstream silence excuses
   nothing: that is shape (a).

5. **Where a divergence is found, write the piece of state.**
   `divergence = <the piece of state the battle holds and the carrier does not>`. Not "diverged",
   not a count, not a boolean, not a pointer to a diff to be read later. This is a **reporting duty
   over what was found** and never a certificate that nothing else diverged — no closed list of the
   battle's state exists to certify against, so a `shown_current` is bounded by whatever the act
   happened to look at and nothing here fixes what that is.

6. **Fix the seat before the walk, and write its address into the head.**
   `seat_address, seat_fixed_at, seat_occupancy ∈ {verdict, failure, empty}`. `seat_fixed_at`
   precedes `walk_started_at`, because the address must be settled for a result that may never be
   produced; that is only possible if the seat is a property of the check's **reporting arrangement**
   and not of the result, and it is what stops the failure being relocated afterwards to wherever was
   convenient. Exactly one occupant: the seat holds the failure **instead of** a verdict, never
   beside one. The vault settles this shape repeatedly and settles it the other way here —
   `ACCOMPANYING_PROPORTION` admits beside and refuses instead-of; this seat refuses beside and
   requires instead-of.

7. **Register the five non-evidence items, each as `not_evidence`.** One line each, with the value
   observed and the register `not_evidence` beside it: the walked record being complete, long,
   well-formed or healthy-looking; the walk being deterministic and reproducible; the carrier having
   been correct when it was written; **the verdict being a NO**; the engine happening to make the
   omission harmless. `not_evidence` is neither pass nor fail. Filing any of the five as **pass**
   reinstates the complete-looking-record fallacy the whole chain exists against; filing any as
   **fail** invents a fifth failure shape, and there are exactly four.

8. **Pre-register each check's failing shape before running it.** Beside C0–C8, write the observable
   shape — on the built checker or in the record it produced — that makes the check come back **no**;
   then run it and record what it came back no on. "The carrier looks fine", "the clone looks
   thorough" and "the ledger is complete" are not answers any of these accept, and a run that named
   no shape it was looking for has produced a verdict rather than a check.

9. **C0 — the record can hold a state that is neither pass nor fail, in three places.** Run against
   the record's **field shape**, before the walk. Failing shape: `carrier_status` declared as a
   boolean or as a two-member enumeration; `act_offered` with no `prevention` member, or a
   prevention entry scored into a showing/absence column; the step-7 register absent, or its five
   items filed into a pass/fail column. A two-valued record does not fail loudly here — it
   **resolves** three matters nobody decided, and it does so while printing a full and healthy-looking
   record, which is the exact harm. C0 is a defect of the arrangement, not of the walk.

10. **C1 — the carrier was named before the first ordering, as a thing distinct from the battle.**
    Read the carrier block against the walk head. Failing shape: no carrier block; `named_at` at or
    after `walk_started_at`; a block entered `named_afterwards`; `what_it_is` filled by reading which
    objects the walk turned out to touch; `named_by` being the walk. Any of these is **shape (a)** —
    the absent showing — and not a tidy-up. Where `carrier_status = undecided`, C1 stands **`unrun`**
    over that object: it is neither named in nor excluded, and an `unrun` here is not a pass.

11. **C2 — a candidate act stands, and its three properties are separately established.** Failing
    shape: `act_offered = none` (shape (a) — the silence about *what* a showing is excuses nothing
    about *whether* one was offered); `separate_from_walk = no`, including a `performed_by` that is
    the walk, the walk's own progress, or something the walk writes; `at_walk_time = no`;
    `yielded_result` empty; any one of the three inferred from another rather than established on its
    own. Where `act_offered = prevention`, C2 stands **`unrun`** for that walk and the record carries
    the prevention entry unscored.
    **C2 runs on three properties and stops there.** Whether the act performed was *adequate* to what
    the corpus demands stands **`unrun` permanently**: nothing anywhere fixes adequacy. A build
    offering an act is confirmed to have **performed one** and is not thereby confirmed to have
    **shown** anything, and a checker that reads C2 as fully dischargeable has mistaken a confirmed
    act for a confirmed showing.

12. **C3 — the two moments compare, at the grain the comparison was built for.** Compare `shown_at`
    against `carrier_authored_at` and against the walk's span. Failing shape: `shown_at` absent;
    `shown_at` lying at the carrier's authoring with nothing since; `shown_at` preceding
    `walk_started_at` with no later showing recorded; a walk with no recorded position on the same
    ordering as the showing. Each is **shape (a)** by way of step 3 of the task — a carrier correct
    on the day it was written is the case this exists for, not an excuse from it.
    **Where within the walk's span a showing must fall is not decidable from two timestamps**, and
    that half of C3 stands **`unrun`**: the comparison is sound at the coarse grain and silent at
    every finer one. The silence is a gap in the corpus, not a defect in C3.

13. **C4 — a found divergence names a piece of state.** Run only where a divergence was found.
    Failing shape: `divergence` reading "diverged"; a count; a boolean; a path to a diff to be read
    later; a class of fields rather than a field. A divergence found and left unnamed does not
    discharge the reporting duty, and the record carrying it is not a record of this method. C4
    scores **only** what was found; whether the showing was exhaustive stands **`unrun` permanently**
    and is not a column here.

14. **C5 — not one field was sourced from the walked ledger.** Read the `source` column of every
    field written under steps 1–7. Failing shape: any `source` that is the walked record or anything
    derived from it; a checker output of the form "the ledger is complete, so the carrier stood"; any
    of the five step-7 items appearing as an **input** to a conclusion rather than as a
    `not_evidence` register. The rejection is unconditional because the silence is **structural**:
    the walked record is produced identically on both sides of this condition, not merely usually so,
    and the one recorded instance was a record that looked perfect while carrying 0 wins across
    4,100,625 orderings. A reviewer who accepts a ledger-sourced field has checked nothing.

15. **C6 — the verdict was admitted only on `shown_current`, and the NO is not exempt.** Failing
    shape: a verdict present while `yielded_result` reads anything but `shown_current`; a weaker
    verdict; a verdict with a caveat; a pass with a note; any exemption whose ground is the
    **polarity** of the verdict. The intuition that a negative result is conservative is not merely
    unsupported here, it is **inverted**: the corpus's two checks compose, so a NO on winnability
    turns the inescapability check into a vacuous YES on every battle. The NO is the most dangerous
    outcome, and it is the one to look for first.

16. **C7 — the seat was fixed before the walk and holds exactly one occupant.** Failing shape:
    `seat_address` absent; `seat_fixed_at` at or after `walk_started_at`; the seat relocated between
    the head and the emission; `seat_occupancy = verdict` while any of step 7's four shapes holds;
    a failure standing in a log, an exit code, a comment, or a line beside the ledger while the seat
    holds a verdict or stands empty; the seat holding a failure **beside** a verdict. That last
    clause is **shape (d)**, and it is a finding against the checker's **own reporting**: a build that
    correctly detects (a), (b) or (c) and then writes it anywhere else has failed here and has not
    passed on the strength of the detection. The reason placement is a clause of the condition rather
    than advice about reporting is that the artefact whose whole purpose is to prove the walking
    happened is the one artefact that cannot carry this fact — so **the seat is the only channel
    left**.
    **Two halves of C7 stand `unrun`.** Whether the fixed seat is in fact *the one place a reader of
    this check's result is guaranteed to look* cannot be run: the addressee is fixed (the maker,
    pre-ship) but **no reader carrying a duty to look and no destination holding that guarantee is
    named in this chain or above it**. And whether the seat's consumer can tolerate the seat holding
    a failure — whether "no verdict" is representable there at all, rather than being read as one — is
    established of no seat anywhere. Where those stand `unrun`, the seat has been **chosen by
    convention rather than found**, and the placement rule has quietly become the reporting
    convention it says it is not. Record that; do not manufacture a destination to close it.

17. **C8 — the substrate record is its own artifact.** Failing shape: the substrate record written
    into the walked record; the two emitted as one artifact; the two distinguishable only by reading
    their content. There must be somewhere for the second record to stand and a way to tell the two
    apart by more than what they say — otherwise the artifact C5 refuses as evidence now carries the
    thing that *is* evidence, and a reader must separate them by reading, reinstating at the moment
    of emission exactly the reading C5 forbids.

18. **Dispose — the verdict, or the failure in the seat, on four shapes and on nothing from step 7.**
    The check comes back **no** on: **(a)** no showing performed at walk time — including one
    performed when the carrier was written and not since, and including no candidate act offered at
    all; **(b)** a showing performed and a divergence found, named per step 5; **(c)** the showing
    cannot be performed at all, for whatever reason, cannot-be-shown and was-shown-and-diverged
    carrying the same disposition; **(d)** the failure recorded anywhere other than the result's seat.
    On any of the four, `seat_occupancy = failure` and there is **no verdict** — not a weaker one.
    This method **stops at the finding**. It does not correct a carrier, does not propose a
    correction, and does not license one. Nothing here is read, shown or reported to anyone playing;
    the record is maker-facing and pre-ship, and the defining failure is that the **maker** is not
    told.

19. **Emit the substrate record, beside the walked record and never inside it.** One record per walk
    actually run, carrying: the walk head of step 1; the battle walked and the rules in force **at
    the moment the walk ran**; the carrier block with any `undecided` status standing as `undecided`;
    the candidate act with its three fields and its moments, or the record that none was offered, or
    the prevention entry marked unsettled; `yielded_result` with the divergence named where there is
    one; C0–C8 each with **the failing shape it was pre-registered against**, its outcome, or its
    `unrun` state; the disposition of step 18; and the open lines of step 20. The walked record
    stands beside this one and cannot substitute for it.

20. **Write the open lines, each in its own state, and close none of them.** Verbatim, in the record:
    `what counts as a showing — not settled by the corpus` — and inside it,
    `whether prevention is the showing — not settled by the corpus`;
    `the range of "everything the battle holds" — not enumerated by the corpus`;
    `whether a carrier holding more than the battle is defective — not addressed by the corpus`;
    `whether a derived index is a carrier — not settled by the corpus`;
    `what "loudly" requires beyond placement — not settled by the corpus`;
    `whether a showing at walk start covers the whole walk — not settled by the corpus`;
    `the boundary owed against a maker-duty identity, should one be minted from S2-solvable_battle —
    owed in both directions, unwritable while the neighbour does not exist`;
    `the boundary against CLAUSE_SUPERSESSION — provisional in one direction until that concept's
    meaning is fixed`;
    `the guaranteed reader of the seat, and the destination holding that guarantee — named nowhere in
    this chain or above it`.
    No line is closed by supplying a value here, and none is closed by a walk having run successfully
    against one. That an act was offered and confirmed settles no account of what a showing is; that
    a seat was fixed and written to settles no reader.

## Stop rule

Every one of step 18's four shapes puts the failure in the seat and ends the run for that walk. The
finding stands; **no repair is prescribed here**, because this chain does not correct a carrier and
does not license a correction.

What the stop rule adds is a second grain. **C0, C5, C6 and C7 are defects of the checking
arrangement, not of one walk**, and each voids **every** walk that arrangement produced rather than
downgrading one verdict. Each has a reflex response that undoes the identity instead of repairing it:

- **C0's** is to collapse the third state into a two-valued field, because two values look cleaner.
  That does not fail loudly — it settles what counts as a showing and whether a derived index is a
  carrier by the shape of a column, while printing a full record.
- **C5's** is to read the ledger: it is long, complete and well-formed, so the carrier must have
  stood. That is the complete-looking-record fallacy in its original form, and the record is produced
  identically on both sides of the condition.
- **C6's** is to exempt the NO because a negative result feels conservative. Through the composition
  of the corpus's two checks the NO is the most dangerous outcome, not the least.
- **C7's** is to write the failure somewhere loud but elsewhere — a log, an exit code, a comment, a
  line beside the ledger. Since the walked record cannot carry this fact, the seat is the only
  channel left, so an elsewhere is not a quieter satisfaction of the requirement; it **is** the
  failure mode.

Two further reflexes stop the build the same way. **Inspecting the currency instead of the showing** —
adding a `carrier_was_current` field, or any check whose subject is the property — swaps an
inspectable subject for an uninspectable one, and the checker then comes back unfailably or
unpassably according to which way it guessed. And **counting an `unrun` toward "checked"** — an
`unrun` is not a pass; a record that lets one stand in for a pass claims the artifact was checked
when it was not, which is the harm wearing the shape of diligence.

C1, C2, C3, C4 and C8 are per-walk findings: they stand in the seat for that walk and void that
walk's verdict.

## Note — honest states, distinct from defects and from passes

Nine lines are carried forward unresolved, and six of them disable a check. **An `unrun` is not a
pass.** It records that the check had nothing to run against, and it **blocks the claim that the
artifact was checked** — a record whose `unrun` count is non-zero may not be reported as a clean
record, and the claim it supports is exactly "the checks that could run, ran".

- `what counts as a showing` leaves **C2's adequacy half `unrun` permanently**. The corpus fixes that
  a showing is owed and when, and states no procedure, no evidence standard, no test and no performer.
  C2 confirms that *some* act was performed at walk time, separate from the walk, returning a result —
  those three properties are checkable. It does not confirm that anything was shown. Do not close this
  by writing an adequacy standard here; that manufactures corpus one stage further from the source,
  and a checker built against an invented clause enforces something the corpus never said.
- `whether prevention is the showing` leaves **C2 `unrun` for any walk whose candidate is a preventive
  construction** — a generic recursive clone is the recorded case. It is recorded as prevention,
  scored neither a showing nor an absence, and **not decided here in either direction**.
- `whether a derived index is a carrier` leaves **C1 `unrun` over any object entered `undecided`** —
  the still-live memo `key()` omission is thereby neither captured nor excused. This is why
  `carrier_status` is three-valued and why C0 checks the field's shape before the walk: a two-valued
  field would settle this by its shape, which is settlement by carelessness rather than by anyone's
  judgement.
- `the range of "everything the battle holds"` leaves **C4's exhaustiveness half `unrun` permanently**.
  No enumeration of the battle's state exists, so nothing can be certified complete against it. Do not
  close it by writing a list; the list would be this chain's invention and every later
  `shown_current` would then be bounded by it silently.
- `whether a showing at walk start covers the whole walk` leaves **C3's within-span half `unrun`**.
  "At the moment the walk is run" reads as one moment and the recorded walk ran 4,100,625 orderings.
  Do not close it by choosing start, both ends, or throughout.
- `the guaranteed reader of the seat` leaves **C7's guarantee half and its tolerance half `unrun`**.
  This gap was surfaced by the knowledge stage rather than inherited: step 6 requires the one place a
  reader is guaranteed to look, and while the addressee is fixed, no reader carrying that duty and no
  destination holding that guarantee is named anywhere in this chain or above it. Do not close it by
  nominating a file, a channel or a person; the seat would then be chosen by convention, which is the
  thing the placement rule denies being.

Three further lines are **not scored at all**, and scoring them would exceed the chain:

- `what "loudly" requires beyond placement` — the seat is required and checkable; form, wording,
  channel and exit code are not fixed. A checker that scores manner has left this method.
- `whether a carrier holding more than the battle is defective` — surplus is not a failure shape, and
  adding it would invent a fifth where there are four.
- the two boundary adjacencies — against a maker-duty identity should one be minted from
  `S2-solvable_battle`, owed in both directions and unwritable while the neighbour does not exist;
  and against `CLAUSE_SUPERSESSION`, provisional in one direction until that concept's meaning is
  fixed. Nothing here forecloses either in any direction, and nothing here says what solvability's
  walk is checking.

Because of these, this method fixes **what any conforming walk must be checked for** and does **not**
describe a showing. The corpus does not contain one, and inventing one here would produce a checker
that enforces something nobody said — while printing a full and healthy-looking record, which is the
one outcome this whole chain exists to prevent.

## Chain position

← appliedThrough — [carrier_currency_knowledge](../_knowledge/carrier_currency_knowledge.md)

→ developsSkill — [CARRIER_CURRENCY](../_skill/CARRIER_CURRENCY/SKILL.md)

That forward pointer names the destination the **skill** step of this run generates via
`/skill-creator`. The folder and file are **not on disk at the time this method was written** —
`CARRIER_CURRENCY` is absent from the `_skill/` listing — and this step did not create them.
Generating the terminus belongs to the next step, not to this one.
