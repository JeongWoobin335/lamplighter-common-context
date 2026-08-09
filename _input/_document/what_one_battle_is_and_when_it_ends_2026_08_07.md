# What One Battle Is and How Time Moves Inside It — 2026-08-07

This document treats **one battle**. What lies outside a battle — what carries between battles, what
is drawn on screen, what settles whether it was won or lost — is not decided here.

## What starts one battle and what ends it

**One battle starts when two sides face each other and ends when one side can no longer act**, and
it is a closed unit in both directions: nothing enters from outside partway through and no
intermediate state leaks out.

Fixed when it opens: each side's remaining life; the actions the player may take; the order in which
the opponent means to act, with each of those acts; and the condition that counts as having won.
Remaining when it closes: won or lost, and how many turns it took.

Not entering partway through means no resource arrives mid-battle, no condition is imposed from
outside, and no value is adjusted by anything that is not itself a move in this battle. Not leaking
out means the opponent's remaining life at the moment it fell, the guard standing at the end, and the
count of turns spent holding rather than striking are none of them readable afterwards, because none
of them are kept.

Guard, lingering effects and unspent capacity built up during the battle do not remain; the next
battle starts from its own fixed state rather than from the one this battle ended in. So a battle can
be handed to a player who has played nothing before it and still be the same problem, and whoever
verified it once has verified it for everyone who will ever reach it.

## What happens at a turn boundary

**A turn boundary is where time breaks, and it is the only place state is settled.** Within a turn
actions resolve in order; at the moment the turn ends, lingering effects act and anything that lasts
only one turn expires.

The order is fixed and never reversed:

1. the player acts
2. the opponent performs the act it announced
3. lingering effects act
4. anything that lasts only one turn expires
5. the opponent announces its next act

It is fixed because a moving order would make the same choice produce different results, and the
player chooses on the belief that a given move leads to a given outcome.

Two placements inside the order were settled deliberately and each excludes something. Lingering
effects act **after** the opponent rather than before, so that an opponent felled by one still
performs the act it announced — if they acted first, a lingering effect would be a way of stopping an
announcement, and nothing in this game stops one. (When this was written the exclusion was against a
*second* way of stopping one, an action of a different cost doing it directly. That action was
removed on 2026-08-10; the placement is unchanged, because it was already right on its own ground.)
Expiry comes **before** the next
announcement rather than after, so that one-turn things are already gone when the player reads what
is coming; in the reverse order the screen would show guard standing beside a blow it will not be
present to absorb.

Worked through, one turn of the second opponent: the player spends 1 on Cut and 1 on Hold, leaving 1
unspent; the opponent performs the 7 it announced, which meets guard 5 and lands 2; a lingering
effect placed two turns ago delivers 2 at the turn-end and drops from 2 remaining to 1; the guard 5,
now spent to 0 anyway, expires; and the opponent announces the next item in its order.

## What the player may do in one turn

**The player spends a fixed amount of capacity each turn and may act more than once while capacity
remains.** Actions resolve one at a time in the order chosen, each fully before the next begins, so
no simultaneity arises inside a turn.

Capacity returns to the same amount every turn and does not accumulate, so a hard turn cannot be met
by having spent little earlier. With a ceiling of 3, a turn holds one cost-2 and one cost-1, or three
cost-1s, and never two cost-2s.

A turn may be ended with capacity unspent, and doing so is a line of play rather than a wasted turn —
spending capacity on an action that is wrong this turn is worse than spending none.

**An action already resolved within a turn cannot be taken back**, and a mistake is recovered only by
restarting the battle. A takeback would allow press-observe-undo, which finds the answer by trial
rather than by reading the announcement in advance.

## Sources

- This document settles the rules of this game and rests on no external source.
