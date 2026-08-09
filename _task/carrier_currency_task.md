# Task — name the carrier before the walk, show it current by a separate act at walk time, and put the failure in the verdict's own seat

*Derived by reading [`_goal/carrier_currency_goal.md`](../_goal/carrier_currency_goal.md).*

## What action the goal requires

Every step below is owed **once per walk actually run** — one discharge of one of the corpus's two
checks over one battle. The goal binds both walks and says nothing about what solvability's walk is
checking; nothing here supplies that either.

1. **Name the carrier before the walk starts, as a thing distinct from the battle.** Write down what
   object this walk will actually step over — whatever stands in for the battle's state — and write it
   down before the first ordering is walked. The goal's whole subject is the gap between the battle and
   the stand-in, so a walk whose carrier was never identified has nothing for the later steps to be
   about: it is the **absent showing** of step 7, not a bookkeeping lapse to be tidied afterwards. A
   carrier named after the walk finished is a name given to whatever the walk happened to use, which is
   the same defect one step earlier. Where an object's status as a carrier is undecided — the goal
   leaves that undecided for a derived index such as a memo key — record it as **undecided** and walk
   on: do not quietly count it in, and do not quietly count it out.

2. **Perform a separate act at the moment the walk runs, and require it to produce a result.** Three
   things are demanded of that act and each is separately checkable:
   - it is **separate from the walk** — not the walk, not the walk's own progress, and not anything the
     walk writes. The goal's reason is structural, not stylistic: the divergence is an omission the
     carrier has no opinion about, so a carrier able to raise the alarm would not be the carrier that
     fails. Something outside the instrument has to look;
   - it happens **at walk time** — the moment this walk is run, not the moment the carrier was built;
   - it **yields a result** that can be written down: *shown-current*, or *cannot-be-shown*, with any
     divergence named per step 4.

   What act would constitute a showing is not prescribed here and may not be — see *What this task does
   not settle*, item 1. Two consequences of that silence are still steps. First, this task demands the
   act and refuses to supply it: a build that offers no candidate act at all has not been let off by the
   silence, it has failed step 7's first shape. Second, where what is offered is a **preventive
   construction** — something built so that a divergence cannot arise, rather than an act performed at
   walk time that returns a result — record exactly that: *what was offered was prevention, and whether
   prevention discharges the showing is unsettled upstream*. Do not score it a showing and do not score
   it an absence. Deciding it either way here would settle the matter the goal refuses to settle.

3. **Record the moment of the showing against the moment of the walk, and reject a showing made when
   the carrier was written.** This is what makes the temporal clause checkable instead of decorative.
   Two timestamps, compared: a showing whose moment is the carrier's authoring, with nothing since, is
   an **absent** showing for this walk and goes to step 7 as one. The goal is explicit that a carrier
   correct on the day it was written is the case this exists for, not an excuse from it.

4. **Where a divergence is found, name the piece of state.** Not "diverged", not a count, not a
   pointer to a diff to be read later — **which piece of state the battle holds and the carrier does
   not**. A divergence found and left unnamed does not discharge this step, and the record that carries
   it is not a record of this task. What the full range of "everything the battle holds" is has no
   enumeration to check against (item 2 below); that bounds what a *complete* showing could ever mean
   and does not excuse an *unnamed* divergence, which is a failure of reporting and not of enumeration.

5. **Discharge no step of this task by reading the walked record.** The goal fixes that the walk over a
   fallen-behind carrier finishes and prints a full record with nothing about it looking short — the
   record is produced **identically on both sides** of this condition and is therefore no evidence
   either way. So any step above that a builder claims to have satisfied *by inspecting the ledger* has
   not been satisfied. Concretely, none of the following is admitted as a showing, and none of them
   makes the check come back no either — they are simply not evidence:
   - the record being complete, long, well-formed or healthy-looking. It always is;
   - the walk being deterministic and reproducible. Reproducibility reproduces the nonsense;
   - the carrier having been correct when it was written;
   - **the verdict being a NO.** This is the one to watch, and it is the most dangerous outcome rather
     than the safest: a NO on winnability turns the inescapability check into a vacuous YES on every
     battle;
   - the engine happening to make the omission harmless. Safe-by-accident is not shown-current.

   Read the list as a rejection rule with a definite target: a checker that reports "the ledger is
   complete, so the carrier stood" has performed no step of this task, and a reviewer who accepts that
   report has checked nothing.

6. **Admit the verdict only where the showing came back shown-current.** Not a weaker verdict, not a
   verdict with a caveat, not a pass with a note — where the showing is absent, impossible or diverged,
   there is **no verdict**. This applies to the NO exactly as to the YES; the goal refuses the reading
   on which a negative result is safe enough to stand unshown.

7. **Let the check come back no, on four shapes and on nothing from step 5.** Look for:
   - **(a) no showing was performed at walk time** — including the case where one was performed when
     the carrier was written and not since (step 3), and including the case where no candidate act was
     offered at all;
   - **(b) a showing was performed and a divergence was found**, named per step 4;
   - **(c) the showing cannot be performed at all**, for whatever reason. Cannot-be-shown and
     was-shown-and-diverged are both failures and carry the same disposition;
   - **(d) the failure was recorded anywhere other than the result's seat** — this one is a finding
     against the checker's own reporting, so a build that correctly detects (a), (b) or (c) and then
     writes it to a log has failed (d) and has not passed on the strength of the detection.

8. **Fix the seat before the walk, and stand the failure in it.** Determine, before the walk runs,
   **where this check's verdict would have been written** — the one place a reader of this check's
   result is guaranteed to look. That address is settled in advance so the failure has somewhere
   determinate to go and cannot be relocated after the fact to wherever was convenient. On any of
   step 7's four shapes, that seat holds the failure **instead of** a verdict. A stop written to a log,
   an exit code, a comment, or a line beside the ledger does not discharge this, however loud it is;
   placement is the requirement, not the reporting convention. Beyond the seat, this task requires no
   particular form, wording, channel or exit code, and prescribing one is forbidden (item 5 below).

9. **Emit the per-walk record.** One record per walk actually run, carrying: the battle walked and the
   rules in force **at the moment the walk ran**; the carrier as named in step 1, with any undecided
   carrier-status marked as undecided; the showing performed at walk time with its moment, or the
   record that none was performed — and, where what was offered was prevention, that fact marked
   unsettled rather than scored; the showing's result, with the divergence named where there is one;
   and the check's disposition — the verdict admitted under step 6, or the failure standing in the seat
   fixed by step 8. The record is a record of the **substrate**, not of the walk's content; the walked
   record stands beside it and cannot substitute for it, since that is exactly the thing step 5 refuses.

## What the task is not

Not a **cloning, mocking, fixture or serialization practice**, and not a recommendation of any
technique for building a carrier. The goal names this as the misreading it is most likely to suffer:
this task requires that a showing be performed and when, and prefers no way of making one. A step here
that begins recommending how to build a carrier has left the task.

Not the **walk itself**, and not the walked record. This governs the instrument and the standing of the
verdict that instrument produced; what the walk enumerates and what it found belong to the check being
walked.

Not `QUESTION_INESCAPABILITY`'s task, and not a clause of it. This stands outside as a precondition on
its verdicts, in one direction only. Not `NO_DRAWING_POINT` — determinism is about the map; this is
about whether the thing walked is the map, and this rests on that one rather than merging with it. Not
`BATTLE`: the battle is the subject the carrier fails to keep up with, and a walk is not a play.

Not **solvability**, and not the maker duty. Solvability has no identity in this registry and its
candidate stands unresolved at `_artifact/stage2_identity_fragmentation_artifact.md` § ManualReviewSet
row 3, `S2-solvable_battle`. Nothing in these steps settles that row in any direction, and the steps
bind solvability's walk without saying what solvability's walk is checking.

Not a **repair**. Where the check comes back no, the finding stands in the seat and the task ends. This
task does not correct a carrier, does not propose a correction, and does not license one.

Not anything **a player sees**. It is maker-facing and pre-ship, and its defining failure is that the
**maker** is not told.

## What this task does not settle, because the goal states too little

Carried forward unsettled, exactly as the goal carries them, so that the knowledge step derives rather
than invents. On each of these the goal aims at nothing, and this task therefore requires nothing and
decides nothing. They are **bounds on this task's steps**, and each is named against the step it
bounds.

1. **What counts as a showing.** No procedure, no evidence standard, no test, and no statement of who
   may perform one. Step 2 demands the act and its three properties and supplies no act. Left open
   specifically: whether **prevention** — a generic recursive clone that stops one divergence arising —
   *is* the showing, or whether a showing must be an act producing a result at walk time. Step 2
   records prevention as prevention and marks the question unsettled; it does not resolve it in either
   direction.
2. **What "everything the battle holds" ranges over.** No enumeration of the battle's state exists, so
   there is no closed set for "still holds everything" to be checked against, and none is manufactured
   here. Step 4 therefore requires that a *found* divergence be named and does not certify any showing
   as exhaustive.
3. **Whether a carrier holding more than the battle is defective.** Containment is required in one
   direction; surplus is not addressed and is not made a failure shape in step 7.
4. **Whether a derived index is a carrier.** A memo key is not the object a walk steps over; it is what
   decides whether the walk revisits a state. Step 1 records such an object's status as **undecided**
   rather than including or excluding it, because guessing would either capture a debt this chain may
   not own or excuse one it may.
5. **What "loudly" requires beyond placement.** The seat is fixed by step 8 and is required. Form,
   wording, channel and exit code are not fixed, and step 8 prescribes none.
6. **Whether a showing at walk start covers the whole walk.** "At the moment the walk is run" reads as
   one moment, and the recorded walk ran 4,100,625 orderings, which is not a moment. Steps 2 and 3
   require the showing's moment to be **recorded and compared against the walk**, and do not settle
   whether the showing is owed at the start, at both ends, or throughout.

And two adjacencies, carried in the same condition the goal carries them in:

7. **The boundary owed against a maker-duty identity, should one be minted from `S2-solvable_battle`.**
   Real, close, and owed **in both directions**; unwritable while the neighbour does not exist. Nothing
   in these steps forecloses that row's settlement in any direction.
8. **The boundary against `CLAUSE_SUPERSESSION`, provisional in one direction.** That concept is at
   declaration stage with no meaning fixed. Whoever fixes that meaning should check this boundary
   rather than assume it; nothing here fixes it in advance.

Where a later stage needs one of these to proceed, the honest move is to record it unrun or unsettled.
A checker built against an invented clause enforces something the corpus never said — and, in this
condition above all, it would do so while printing a full and healthy-looking record.

## Chain position

← requiresTask — [carrier_currency_goal](../_goal/carrier_currency_goal.md)
→ requiresKnowledge — [carrier_currency_knowledge](../_knowledge/carrier_currency_knowledge.md)

That forward pointer names the destination the **knowledge** step of this run derives. The file is
**not on disk at the time this task was written** — `_knowledge/carrier_currency_knowledge.md` is
absent from the `_knowledge/` listing — and this step did not create it. Writing it belongs to the next
step, not to this one.
