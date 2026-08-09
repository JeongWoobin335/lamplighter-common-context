# Method — the head block, the walked ledger, and the six checks that let the verdict be made

*Derived by reading [`_knowledge/question_inescapability_knowledge.md`](../_knowledge/question_inescapability_knowledge.md).*

## How that knowledge is applied

1. **Open the head block, and close it, before the first ordering is walked.** Four fields, written
   once, for the whole walk:
   `battle` — the built battle under check, identified as it stands now;
   `question` — the named act, or the named pair, exactly as supplied;
   `bound` — the declared horizon, copied in the words it arrived in;
   `grain` — the declared grain of "an ordering".
   Beside each, a fifth column `supplied_by`, naming who handed it over. Not one of the four is
   computed here, and none is re-opened below. The block is closed — timestamped, or written to a
   file that is not written to again — before the ledger of step 5 receives its first row. This is
   the whole of what keeps the check able to come back **no**: an act read off the results afterwards
   can always be found, because something is common to the winning lines of almost any battle.

2. **Gate H — the head is supplied whole, or nothing is walked.** Run before the walk, on the block
   alone. Any of the four empty is a stop at the head, never a default quietly supplied here. Any of
   the four whose `supplied_by` is the walker is the same stop: a bound the walker chose is a private
   decision to stop, not a declared bound, and a grain each line settles for itself makes the
   avoidance set a set of incomparable members. Where the supply names more than one question for
   this one battle, stop and report the multiplicity — whether a battle may carry more than one, and
   how the condition would compose across two, are carried forward unfilled, and walking anyway
   settles them by accident. Where the supplied question and the battle's apparent subject disagree,
   the supply stands: the walk has no standing to correct the question it was handed, and it records
   the disagreement rather than resolving it.

3. **Run against the bound as stated, and against no other.** Copy it verbatim into the head block;
   do not restate it, convert it, round it, or resolve it. Whether it bounds the length of one line
   or the breadth of the enumeration is inside the unsettled horizon and stays there, so where the
   supplier's statement leaves the two readings open, the record says so in those terms and the
   openness travels with the verdict. Where the walk genuinely cannot proceed until the two are
   distinguished, that is a second stop at the head, returned to the supplier — never a reading
   picked here. The bound is not weighed: this method does not prefer one bound to another and never
   calls one sufficient.

4. **Freeze what is being walked.** Record the battle's fixed object once — the opponent's order, the
   values it walks, the capacity the turns' costs are drawn against, the six acts closed to change —
   and confirm that no step of the walk writes to any of it. The orderings are an object the battle
   already has; walking enumerates them and does not produce them. If any of the recorded object
   changes before the ledger closes, the ledger is void and the walk begins again against the battle
   that now stands, because a record made across a change is a record of a battle that no longer
   exists.

5. **Write one ledger row per ordering, as the walk meets it**:
   `ordering_id, ordering_written_out, took, won`.
   `took` ∈ {`took`, `did_not_take`} — and where the question names a pair, ∈ {`took_at_least_one`,
   `took_neither`}, the union and never the intersection, each of the two identified on its own or
   the row is not determinate and is not written. `won` ∈ {`won`, `not_won_by_bound`}. There is no
   third value in either column and no row is left blank; `lost` is not a value this method has,
   because nothing ends a battle but a life total reaching zero, so a line has no end of its own and
   a non-win is the absence of a reached event within the bound and nothing more. Rows are written as
   they came, in the order they came.

6. **Check Q1 — the question was fixed before the walk, not read off it.** Compare the head block's
   closure against the ledger's first row. Failing shape: a `question` field written, widened,
   narrowed or amended at any moment when a ledger row already exists; a question whose wording
   matches what the winning rows turned out to share; a head block with no closure to compare
   against. Any of these and the run has no verdict of either sign — not a yes, not a no.

7. **Check Q2 — the two findings were reached two different ways.** For each row, confirm `took` was
   read off the line's own named acts, and `won` was reached by resolving that line to its settling
   instant and its terminator. Failing shape: a `won` filled from a class of lines, from resemblance
   to another row, from an argument that the act *must* be needed, or from anything other than a
   resolution of that line. Whether an ordering took the act is readable off it; whether it won is
   not readable off it at all, and it is the second finding a plausible argument gets wrong. An
   argument is not a result and does not enter the ledger in either column.

8. **Check Q3 — the act is counted at occurrence, and the count carries no effect clause.** One
   occurrence sets `took`. Failing shape: a `did_not_take` row annotated "took it, but it did
   nothing"; a `took` decided by weighing what the occurrence achieved; any column, note or filter in
   the ledger that asks whether the act did work. An act taken to no effect is still that act in the
   line. Then mark the verdict, in the record, an **occurrence-grain verdict** — the mark is made
   because the two grains can come apart, and it leaves open which grain the property is properly
   stated at.

9. **Check Q4 — nothing was skipped.** Count the ledger's rows against the enumeration the declared
   grain yields out to the declared bound, and confirm they agree. Failing shape: any absent
   ordering, and in particular one absent with a reason attached — "obviously loses", "obviously uses
   it", "same as the row above". An ordering not walked is not an ordering without the act, and only
   two things can move the property: a line that was met, or absences that were met. The obvious
   loser is the cheapest place for a witness to hide, because nobody looked.

10. **Collect the avoidance set.** Every row with `won` and `did_not_take` — for a pair, `won` and
    `took_neither`. Membership is read off the ledger's two columns and from nothing else.

11. **Verdict — no, as one named ordering.** The first member settles it. Write that ordering out in
    full, act by act, so somebody else can replay it from the record alone and watch it win while
    avoiding. **Check Q5 — the witness replays.** Walk it once more from the written-out form and
    confirm the identical pair of findings; an ordering determines its own two findings, so a
    disagreement is a defect in the record or in the battle's determinism, reported as that and
    repaired nowhere here. Attach no bound to a no and remove any that has been attached: the no
    rests on one reached, self-contained, positive event that nothing outside it supports and nothing
    outside it can touch, and enlarging the horizon cannot unmake it. Finishing the remaining
    orderings after a witness is permitted and adds nothing to the verdict.

12. **Verdict — yes, only as the emptiness that carries what produced it.** When the ledger reaches
    the declared bound with the avoidance set bare, the verdict is written as exactly one claim: *the
    avoidance set was found empty over the orderings walked, to the stated bound, under the stated
    grain* — with the bound and the grain in the sentence itself. **Check Q6 — the yes carries its
    bound and its grain in its own body.** Failing shape: `passes`; `no dodge found`; the bound or the
    grain in a footnote, an appendix, a covering note or a separate file; a yes emitted while the head
    block's `bound` field stands empty. A yes rests on nothing but absences, and every one of those
    absences was produced by the bound that stopped the walk — so the bound is part of what the yes
    *says*, and a bare "passes" is refused as a false claim rather than a terse one, asserting a
    completed absence where the evidence carries a bounded one.

13. **Mark a yes vacuous or not, by reading the ledger already made.** Scan the `won` column only. No
    row reads `won` → the yes is **vacuous**: an empty winning set, true and worthless. Some rows read
    `won` and none of those avoided → the yes is **non-vacuous**. Make no second pass over the
    orderings, run no existential of your own, and put no solvability test anywhere in this method:
    the record already answers it, and a second pass would fold in exactly the check the separation
    exists to keep out. The mark does not turn a yes into a no.

14. **Stop at the finding.** The record is made for the maker while the build still stands, before
    ship, because a live dodge is silent from inside and no play will ever raise it. The correction's
    address is the opponent — its order, the values it walks, how much it can take — and the six acts
    are closed to it; this method proposes no correction, makes none, and licenses none. Nothing is
    weighed, scored or graded against anything. Nothing here is read, shown or reported to anyone
    playing. A log of runs that were actually played is admitted as neither half of the record, since
    the claim quantifies over orderings nobody played.

15. **Write the open lines, each in its own state, and close none of them.** Verbatim, in the record:
    `horizon — not settled by the corpus` — and inside it, `what the bound bounds (one line's length
    or the enumeration's breadth) — not separated by the corpus`;
    `general rule fixing a battle's named act — not settled by the corpus`;
    `occurrence grain versus load-bearing grain — not settled by the corpus`;
    `more than one question per battle — not settled by the corpus`;
    `grain of "an ordering" — not settled by the corpus`;
    `the record's destination and its obliged reader — not settled by the corpus`.
    No line is closed by supplying a value, and none is closed by the walk having run successfully
    against one. That a bound was stated and worked settles no bound; that a grain was stated and held
    settles no grain.

16. **Emit the inescapability record** — the closed head block with its `supplied_by` column, the
    frozen battle object, every ledger row with its two findings as they came, Q1–Q6 each with the
    failing shape it was looking for and the rows it came back no on, the membership of the avoidance
    set, the verdict in its one admissible form (a named witness carrying no bound, or a bounded
    emptiness carrying bound and grain), on a yes its vacuity mark, and the six open lines in
    whichever state each stands.

## Stop rule

A defect at **Q1, Q4 or Q6** is reported and stops the build, and it voids the run's verdict rather
than downgrading it. Each has a reflex repair that undoes the identity. Q1's is to name the question
afterwards out of what the winning lines share — which leaves the check unable ever to come back no,
so it stops being a check while still emitting verdicts. Q4's is to pass over the obvious loser —
which converts an unwalked ordering into an ordering without the act, the one inference the whole
property forbids. Q6's is to drop the bound so the yes reads cleanly — which states a completed
absence the walk never reached. Two further reflexes stop the build the same way: **enlarging the
bound after a no**, since a witness carries no bound and cannot be unmade, so the enlargement can only
be an attempt to lose it; and **re-graining mid-walk**, since a grain changed until the witness stops
counting as an ordering is a grain read off the results exactly as Q1's question would be. The repair
is a question closed earlier, an enumeration left complete, or a verdict written in the form its
evidence can carry — never a widened bound, a skipped line, or a shortened claim.

## Note

The six lines of step 15 are honest states, distinct from defects. They record gaps in the corpus,
not faults in the battle or in the walk, and they are carried forward rather than resolved here. The
horizon above all: this method requires a bound stated, run against, and travelling with a yes, and
it names no bound, ranks no bound, and calls no bound sufficient — no number for it appears anywhere
in this file. Nor is a destination named for the record: step 14 fixes the moment and the addressee
of the correction, but the record is required *made*, not *received*, so the pre-ship settling that
step depends on still depends on somebody choosing to look. Filling any of the six here would trade
the verdict's honesty for the appearance of a finished procedure — a bound invented to make the walk
terminate would sit inside the yes as though it had been declared, and the yes would then say
something nobody asserted.

## Chain position

← appliedThrough — [question_inescapability_knowledge](../_knowledge/question_inescapability_knowledge.md)
→ developsSkill — [QUESTION_INESCAPABILITY](../_skill/QUESTION_INESCAPABILITY/SKILL.md)

The skill does not stand yet. That pointer is the seat the next stage fills, and nothing here claims
the folder already exists.
