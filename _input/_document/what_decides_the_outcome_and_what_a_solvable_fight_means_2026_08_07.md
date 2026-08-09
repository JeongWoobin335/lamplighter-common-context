# What Divides Winning From Losing and What a Solvable Battle Means — 2026-08-07

This document treats **the result of a battle**, **what it means to call a battle solvable**, and
**what happens after a loss**. How anything inside a battle resolves is not decided here.

## What decides whether a battle is won or lost

**The battle is won when the opponent's life reaches zero and lost when the player's does, and there
is no other way to win or lose.** No turn limit ends it, taking long does not lose it, winning
quickly is not a better win, and no score, grade or record of how it went is kept — a score would
put a second question under the first and would make the six actions comparable by efficiency when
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
Hold is a gain, when Rattle is used, which of Pierce and Rot is right — and a battle that can be won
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

**Where the pair cannot both be met, the first repair is the opponent** — its order, the values it
walks, or how much it can take. It is tried first because an opponent belongs to one battle, so
correcting it cannot disturb the other two, and because three opponents answered by the same six
actions is what makes six enough.

**The first repair is not always available, and the prohibition that used to follow here said
otherwise.** It said the six are never corrected, on the ground that changing one to fix one battle
changes the other two. That is a reason for care and it was written as a reason for refusal, and a
refusal held past the point where the first repair runs out is a refusal to meet the standard this
document sets. A defect can lie between two of the player's own actions — one of them doing what
another does while asking less of the turn it is taken on — and no opponent stands inside such a
comparison, so no opponent can be corrected out of it. Where that is the case the first repair is not
merely hard, it is addressed to the wrong thing.

**So the six may be corrected, second and never first, and only under all four of these.** One: the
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

Both repairs were made, both conditions were re-walked for all three battles, and **all three
battles are solvable and none of the three asks its question.** The corrections were right and they
were not sufficient, and the reason they were not sufficient is a third thing, larger than either.

**There is one ordering that wins every battle in this game, and it reads nothing.** Erase whatever
was announced, and cut with what is left. It costs two capacity and one, it fits in every turn, it
never has to be chosen against anything, and it takes no notice of what the opponent is or what its
order says.

It works because of an exact join between two clauses neither of which is wrong on its own. The
opponent declares **one** act at the end of each turn and always performs it. Erasure removes **the
act**, whatever it is and however large — the price is two capacity for a strike of 4 and two
capacity for a prepared blow of 50. So two capacity buys the whole of the opponent's output for that
turn, every turn, permanently, and the third capacity keeps cutting. The player is unkillable, and no
turn limit ends a battle, so the remaining capacity has as many turns as it needs to bring any finite
life total to zero.

That was walked rather than argued, and the walking went looking for a counter-example rather than a
confirmation. Battle 1 with a strike of 20 **every** turn against 40, 46 and 52 life: still dodgeable.
Battle 2 with the prepared blow raised to 24, 30, 36, 42 and 50: still dodgeable at every life total
tried. Battle 3 with guard at 20 and 24 across every order shape: the configurations that came back
`asks its question` at a bound of eleven turns came back `dodgeable` at thirteen, which is the bound
doing the answering and not the battle.

So the condition is not failing by a margin an opponent could be corrected across. **No opponent that
announces one act per turn can force any question at all**, because whatever it announces costs two
capacity to delete, and correcting an opponent means choosing what it announces.

**Three clauses of this corpus are jointly unsatisfiable**: that the opponent announces one act per
turn and always performs it; that an action exists which erases the announced act outright, at a price
that does not depend on what was announced; and that no winning ordering may avoid a battle's named
act. Any two can be kept. This is recorded and not resolved, because giving up one of the three is a
decision about what this game is and not a correction to a battle. The three candidates, so the next
reader need not find them again: bound what erasure may remove, against the baseline this document
already keeps — two capacity of Cut delivers twelve, and an act that removes more than twelve for the
same two beats the baseline on every turn without bearing a condition, which is the menu failure named
in the neighbouring document; or let the opponent announce more than one act in a turn, so that
deleting one is a choice about which; or put a limit on how long a battle may run, so that outlasting
stops being free. The first is the smallest and it collides with this corpus's own worked example of
erasing a prepared blow of 14, which would have to be re-settled with it.

One thing is said against this document by this document: the second condition was written into it
before anything had been walked, and what has been walked since says it cannot be met while the rest
of the corpus stands. It is left standing anyway. Weakening it now to something these battles happen
to satisfy would be fitting the standard to the artefact, which the paragraph above forbids in the
same breath as it permits correcting an action.

A battle failing this is not experienced as broken. It is experienced as easy, and as an action that
turned out never to be needed. The cheapest action beating every opponent faster than any considered
line is exactly the shape this failure takes, and from inside the game it is as invisible as an
unsolvable battle is — the player who wins that way is not told that they answered nothing.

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
