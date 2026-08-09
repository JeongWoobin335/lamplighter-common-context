# Task — walk the orderings of one battle, collect the ones that win while avoiding, and report either a named witness or an emptiness that carries its bound

*Derived by reading [`_goal/question_inescapability_goal.md`](../_goal/question_inescapability_goal.md).*

## What action the goal requires

1. **Take the question as given, and write it down before the first ordering is walked.** The named
   act — or the named pair — arrives from the maker as an input. Recording it first is what keeps
   *avoidance* fixed by the input rather than by whatever the walk turns out to find; a question read
   off the results afterwards is not a question the battle was asked. A battle whose question was not
   supplied is not checked here, because this task does not derive one. Where the supply names more
   than one question for one battle, stop and report that: whether a battle may carry more than one,
   and how the condition would compose if it did, are carried forward unfilled, and walking anyway
   would settle them by accident.
2. **Take the horizon as given, and stand it at the head of the record.** The walk is bounded, and the
   bound is stated by whoever runs it. This task requires only three things of it: that it be stated
   before the walk, that the walk be run against the stated bound and no other, and that it travel out
   attached to the verdict. It does not choose the bound, does not prefer one bound to another, and
   does not judge a bound sufficient. An unstated bound is a stop before the first ordering, never a
   default quietly supplied here.
3. **Take the grain of "an ordering" as given in the same act.** Whether two lines differing only in
   the sequence of acts inside one turn are one ordering or two decides what the enumeration
   enumerates, so it is stated as an input, written beside the horizon, and held unchanged for the
   whole walk. Stating it is required; choosing it is not this task's to do.
4. **Walk the orderings, and write each result down as it came.** Enumerate under the declared grain,
   out to the declared bound, and for each ordering record two plain findings: did it win, and did it
   take the named act — for a pair, at least one of the two. No ordering is passed over because it
   obviously loses, or obviously uses the act; the finding is what the walk met, not what was reasoned
   about a class of lines. An argument that the act *must* be needed is not a result and does not enter
   the record.
5. **Collect the avoidance set — the winning orderings that never once took it.** A single occurrence
   removes an ordering from the set. Do not attach a clause asking whether that occurrence did any
   work: the condition is aimed at occurrence, and the load-bearing reading is left open upstream, so
   the record states that the count was made at occurrence grain and the verdict is an occurrence-grain
   verdict.
6. **Let the check come back no, and report the no as one named ordering.** The first member of the
   avoidance set settles it. Write that ordering out in full, so somebody else can replay it and watch
   it win while avoiding. It carries no bound and none is attached: enlarging the horizon cannot unmake
   a witness. Finishing the remaining orderings after a witness is permitted and adds nothing to the
   verdict.
7. **Report a yes only as an emptiness that carries the bound that produced it.** When the walk reaches
   the stated horizon and the avoidance set is bare, the verdict is exactly that — the avoidance set was
   found empty over the orderings walked, to the stated horizon, under the stated grain — and the
   horizon travels with it or the verdict is not made. A record reading "passes" with nothing beside it
   is refused, and refused as a false claim rather than a terse one: it asserts something the walk did
   not reach.
8. **Mark a vacuous yes as vacuous.** Where the walk found no winning ordering at all, the emptiness is
   true and the signal is worthless. Record which of the two emptinesses produced the yes — an empty
   winning set, or a winning set with a bare avoiding subset. This neither runs the solvability check
   nor folds it in, and it does not turn the yes into a no; it only keeps the vacuous pass from passing
   silently, which is precisely what a second condition folded in here would hide.
9. **Stop at the finding: no repair, no comparison, nothing shown.** Where the answer is no, the
   finding is reported and the task ends. The correction's address is the opponent — its order, the
   values it walks, how much it can take — and the acts are closed to it; this task never proposes,
   makes or licenses a change to them. No action's output is set against another's, nothing is scored,
   and nothing here is read, shown or reported to anyone playing. The check is the maker's and it is run
   before ship, because a live dodge is silent from inside and no play will ever raise it.
10. **Emit the inescapability record**: the act or pair as supplied, the stated horizon, the stated
    ordering grain, every ordering walked with its two findings as they came, the membership of the
    avoidance set, the verdict — a named witness, or a bounded emptiness — and, on a yes, whether it was
    vacuous. The record is of what was walked; a log of runs that were actually played is admissible as
    neither half of it, since the claim quantifies over orderings nobody played.

## What the task carries forward unfilled

The goal lists five matters it settles none of, and bounds what may be derived from it. This task fills
none of them either, and its steps are written so that the unfilled ones are demanded as inputs rather
than supplied:

- the **horizon** — step 2 requires it stated and travelling, and picks nothing, ranks nothing, and
  declares no bound sufficient;
- **how a battle's named act is fixed in general** — step 1 requires it supplied and refuses to compute
  it;
- **occurrence grain versus load-bearing grain** — step 5 counts at occurrence and marks the verdict as
  such rather than deciding which grain is right;
- **whether a battle may carry more than one question** — step 1 stops instead of composing;
- **the grain of "an ordering"** — step 3 requires it stated and holds it, and does not settle it.

## What the task is not

Not the **solvability** check — the existential over the same orderings, discharged by exhibiting one
winning line. Step 8 names the vacuous case so it stays visible; it does not test for it or require it
cured. Not the **authoring of the question**: which act a battle asks about arrives as an input and is
never derived from the walk. Not the **repair** — the correction belongs at the opponent, and this task
neither performs it nor licenses a change to any act. Not a **tuning pass**: this is binary, nothing is
weighed, scored or graded. Not the weaker existential — finding that *some* winning ordering uses the act
settles nothing here. Not anything **the player sees**. And not an audit of **runs that were played**: a
play record neither confirms nor refutes a claim about orderings nobody will ever play.

## Chain position

← requiresTask — [question_inescapability_goal](../_goal/question_inescapability_goal.md)
→ requiresKnowledge — [question_inescapability_knowledge](../_knowledge/question_inescapability_knowledge.md)

The knowledge does not stand yet. That pointer is the seat the next stage fills, and nothing here claims
the file already exists.
