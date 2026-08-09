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
that band is what making a battle is. Where the pair cannot both be met, what is corrected is the
opponent — its order, the values it walks, or how much it can take. The six actions are not corrected,
because all three battles are answered with the same six and changing one to fix one battle changes
the other two.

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
