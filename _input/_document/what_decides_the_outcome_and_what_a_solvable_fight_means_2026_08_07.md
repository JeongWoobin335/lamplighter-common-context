# What Divides Winning From Losing and What a Solvable Battle Means — 2026-08-07

This document treats **the result of a battle**, **what it means to call a battle solvable**, and
**what happens after a loss**. How anything inside a battle resolves is not decided here.

## What decides whether a battle is won or lost

**The battle is won when the opponent's life reaches zero and lost when the player's does, and there
is no other way to win or lose.** No turn limit ends it, taking long does not lose it, winning
quickly is not a better win, and no score, grade or record of how it went is kept — a score would
put a second question under the first and would make the five actions comparable by efficiency when
they are meant to be comparable only by fit.

There are no draws: when both sides reach zero on one turn, fixed resolution order determines which
reached zero first, so no tie can form and no tie-break rule is needed.

There is no fleeing. A battle begun is finished, with no withdrawing, no deferring and no returning
to it later in a better state, so that avoiding a hard battle cannot become the answer to it.

## What it means for a battle to be solvable

**A battle is solvable when, starting from its opening state and using only the stated rules, at
least one ordering of actions wins — and whoever made it must know that ordering and must not ship
it without knowing.**

This game has no notion of balance. An action is not strong or weak in itself; a battle is either
solvable or it is not. So making a battle contains no tuning pass, no comparison of one action's
output against another's, and no adjustment of numbers until they sit right. It contains one binary
check, and because nothing in a battle can come out differently on a later run, confirming it once
settles it permanently.

Two or more winning orderings are permitted and a battle with several is not a worse battle. What is
required is that at least one exists and is known. Where none exists the defect is one the player
cannot detect: an unsolvable battle is experienced as a hard battle not yet cracked, and nothing in
the game tells the player to stop trying.

Worked through, what the obligation means in practice: before shipping, the ordering is actually
walked — turn 1 this action, turn 2 these two, turn 3 this — and written down with the resulting life
totals at each step. It is not reasoned about and judged plausible. A hard battle and an unsolvable
battle are indistinguishable from inside the game, and the walked record is the only thing separating
them.

**A walk is on the battle or it is on nothing.** Both checks are discharged by walking, and walking
at any scale beyond a few turns is done by something that carries the battle's state for it. That
carrier is a model of the battle and not the battle, and the two part company silently: a rule gains
a piece of state the carrier was written before, the carrier keeps every field it knows about and
simply has no opinion about the new one, and the walk still finishes and still prints a full record.
Nothing about the record looks short. A walk over a model that has fallen behind separates a hard
battle from an unsolvable one exactly as well as not walking at all, and it does so while producing
the artefact whose whole purpose was to prove that the walking happened.

So the walked record carries an obligation of its own: **the carrier must be shown to still hold
everything the battle holds, at the moment the walk is run and not once when it was written**, and a
carrier that cannot be shown to is a failed check and not a clean one. Where it cannot be shown, the
check stops and says so loudly, in the same place it would have printed its result — because a check
that goes quiet exactly when it has stopped being a check is the one failure the maker cannot notice.
This is not a rule about how the game plays. It binds whoever discharges the obligation the section
above imposes, and it is written here because that is where the obligation is imposed.

## What it means for a battle to ask its question

**Solvable is the floor and not the whole of it.** Each opponent is built to put one question — when
Hold is a gain, how a prepared blow is survived, which of Pierce and Rot is right — and a battle that can be won
without ever answering its question has not asked it. So a second condition stands beside
solvability: **a battle asks its question when no winning ordering avoids the action the question is
about.** Where the question is which of two actions is right, the pair is taken together and the
condition is that no winning ordering avoids both.

This is a binary check and not a tuning pass. It asks whether a particular set is empty — the set of
orderings that win while never once taking the named action — and it is met when that set is empty
and failed when any member of it exists. Nothing in it compares one action's output against
another's, and nothing in it adjusts a number until a battle sits right; it comes back yes or no, and
like solvability it is settled permanently the first time it is run, because nothing in a battle can
come out differently on a later run.

The two conditions pull in opposite directions and that is why both are kept. Anything that makes a
battle harder to win without the named action makes it harder to win at all, and far enough in that
direction it is not winnable by any ordering; the pair is met only in the band between, and finding
that band is what making a battle is.

### A bounded emptiness is not an emptiness

The check is discharged by walking, and walking is finite: the orderings are enumerated out to some
length and the set is reported empty over what was reached. **Two different things produce that
report and the report cannot tell them apart.** One is the battle forcing its act. The other is the
horizon stopping one turn short of the turn on which an avoiding line would have won — and the
avoiding line is then not absent, only unreached. A `no` has no such ambiguity: it is one positive,
self-contained, reached event, and no horizon can unmake it.

So the two verdicts carry unequal obligations, and the asymmetry is not a courtesy to the `no`.
**A `yes` is not written down until the avoidance set has been looked for again past the bound the
enumeration could reach**, and the second search is written beside the verdict with its own bound
stated, whatever it found. Where the two disagree, the deeper one stands and the verdict is a `no`,
because what the deeper search returns when it disagrees is a witness, and a witness carries no bound.
Nothing here calls any bound sufficient and nothing here prefers one bound to another; what is
required is that a second, longer look was taken and that its result is on the page.

This is written because it was watched happening rather than reasoned out. Across the sweeps of
2026-08-09 and 2026-08-10, **249 configurations came back forced at the bound the exhaustive
enumeration could reach and dodgeable when searched further** — 29 of the repeating opponent and 220
of the wrapping one — and one earlier run recorded 32 of them as successes before the bound was moved
on purpose. A standard that can be met by stopping early is not the standard this document sets.

The second search is a *different instrument* from the walked ledger and must not be folded into it.
The ledger is an exhaustive enumeration to a declared bound and its completeness is what one of its
own checks tests; the second search is an existence search over a longer horizon and enumerates
nothing. They are two records. Reporting them as one would make the ledger's completeness claim
false, and reporting only the second would give up the enumeration the first condition rests on.

**Where the pair cannot both be met, the first repair is the opponent** — its order, the values it
walks, or how much it can take. It is tried first because an opponent belongs to one battle, so
correcting it cannot disturb the other two, and because three opponents answered by the same five
actions is what makes five enough.

**The first repair is not always available, and the prohibition that used to follow here said
otherwise.** It said the actions are never corrected, on the ground that changing one to fix one battle
changes the other two. That is a reason for care and it was written as a reason for refusal, and a
refusal held past the point where the first repair runs out is a refusal to meet the standard this
document sets. A defect can lie between two of the player's own actions — one of them doing what
another does while asking less of the turn it is taken on — and no opponent stands inside such a
comparison, so no opponent can be corrected out of it. Where that is the case the first repair is not
merely hard, it is addressed to the wrong thing.

**So an action may be corrected, second and never first, and only under all four of these.** One: the
first repair has been tried and its failure shown by walking, not argued. Two: what is corrected is
the action's stated reach or its price — what it may be aimed at, what it costs to take — and never a
magnitude nudged until a battle comes out right; the correction must be statable as a rule that would
have been right before any battle existed. Three: the correction is written into this corpus with the
reading that convicts the action, so that it is derived rather than discovered convenient. Four: both
conditions are re-walked for **all three** battles afterwards and all six results written down,
because the objection the old prohibition raised is true — changing one action changes every battle —
and the answer to it is to check every battle, not to change nothing.

A correction that cannot meet all four is not made, and the battle is recorded as not asking its
question. That record is the honest outcome and it is better than a battle tuned into looking like
one.

### What the walking found, written down because obligation four says to write it down

#### 2026-08-09 — the join that made every battle winnable without reading anything

Both price corrections were made, both conditions were re-walked for all three battles, and **all
three battles came back solvable and none of the three asked its question.** The corrections were
right and they were not sufficient, and the reason was a third thing, larger than either.

**There was one ordering that won every battle in this game and read nothing.** Erase whatever was
announced, and cut with what is left. It cost two capacity and one, it fitted in every turn, it never
had to be chosen against anything, and it took no notice of what the opponent was or what its order
said. It worked because of an exact join between two clauses neither of which was wrong on its own:
the opponent declares **one** act at the end of each turn and always performs it, and erasure removed
**the act**, whatever it was and however large — two capacity for a strike of 4 and two capacity for a
prepared blow of 50. So two capacity bought the whole of the opponent's output for that turn, every
turn, permanently, and the third capacity kept cutting. The player was unkillable, and no turn limit
ends a battle.

That was walked rather than argued, over 8,240 configurations of the three opponents, and the walking
went looking for a counter-example rather than a confirmation. A strike of 20 every turn: still
dodgeable. A prepared blow raised to 50: still dodgeable. Guard at 24 across every order shape: the
configurations that came back asking at a bound of eleven turns came back dodgeable at thirteen,
which was the bound answering and not the battle. **No opponent that announces one act per turn could
force any question at all**, because whatever it announced cost the same two capacity to delete, and
correcting an opponent means choosing what it announces.

**Three clauses of this corpus were jointly unsatisfiable**: that the opponent announces one act per
turn and always performs it; that an action exists which erases the announced act outright, at a price
that does not depend on what was announced; and that no winning ordering may avoid a battle's named
act. Any two could be kept. Three candidate resolutions were written down here and a fourth was taken.

#### 2026-08-10 — the second clause is given up, and the first repair is owed again

**The erasing action is removed from the game entirely.** That is the fourth resolution and it retires
the second of the three clauses named above; the neighbouring document carries the removal, its reason
and what it costs. Nothing was repriced: a price is a number, and correcting a battle by moving a
number until it comes out right is what this document forbids.

Removing it does not by itself make any battle ask its question, and this is the part most likely to
be misread. Walked immediately after the removal and before any opponent was touched, **all three
battles were still dodgeable** — by three Cuts a turn, against opponents whose life totals and blows
had been set against a player who could delete an announcement. Deleting the action removed the
universal answer; it did not supply the pressure that makes any particular act necessary.

So **the first repair becomes available again and is owed again**, and it was performed: the
opponent's order, the values it walks and how much it can take, swept across 2,133 configurations
against the five actions, with every candidate that came back asking at the enumeration's bound
searched again past that bound before it was believed. Under that repair, and with no action's price
or reach touched:

- **the one that repeats** asks when Hold is a gain — forced, with no winning line avoiding Hold
  found within fourteen turns;
- **the one that winds up** asks how a prepared blow is survived — forced, on the same act at the
  other grain, with no avoiding line found within fourteen turns;
- **the one that wraps itself** asks which of Pierce and Rot is right — forced as the pair, with no
  line avoiding both found within fourteen turns.

All three remain solvable. **This is the first time both conditions have been met on all three, and
it was reached entirely inside the first repair.** What made it reachable was not the sweep being
wider; it was that the universal answer no longer existed to be found.

Two things the same walking says against the result, recorded here because obligation four says to
write down what was found and not what was hoped for.

**Mend answers no question and cannot be made to.** 504 configurations of the winding-up opponent
were walked with Mend as the named act and not one came back both solvable and asking. Harm arrives
only on announced turns, guard is available on exactly those turns and absorbs the same 5 for half
the price, so no situation exists in which restoring is the answer and guarding is not. The
neighbouring document carries the finding. The set therefore has five actions and three questions,
and a fifth entry that answers none — a smaller defect than the one repaired, and an open one.

**Two of the three questions name the same act.** With the erasing action gone, the wind-up's
question went with it, and the honest replacement is a second question about Hold at a different
grain. The condition as this document states it is met — no winning ordering avoids the named act —
and the claim that each opponent is a *different problem* is met by the problems and not by the acts.
That is weaker than it was and it is written rather than smoothed.

Both conditions are discharged the same way: by walking the orderings and writing down what came of
them, not by reasoning that it must be so.

## What is restored after a loss

**A loss returns that battle to its opening state and nothing from before remains** — life, lingering
effects, unspent capacity, and how far the opponent had walked its order all return to the start.

Nothing is lost on the way back: no currency spent, no progress surrendered, no lives consumed and no
waiting imposed. Charging for a restart would discourage the behaviour the design depends on, since
starting again is how this game is learned. A replay begins with knowledge the previous attempt
lacked — the player now knows the opponent's order and its values — so the second attempt differs
even though the battle is identical.

There is no returning to a point inside a battle; it is from the beginning. A mid-battle save would
permit testing one turn at a time until the answer appeared, reaching by another route the same place
a takeback reaches. The restart being total keeps the unit of reasoning a whole battle rather than a
single turn.

## Sources

- This document settles the rules of this game and rests on no external source.
