# Task — restore, draw down, and discard

*Derived by reading [`_goal/capacity_goal.md`](../_goal/capacity_goal.md).*

## What action the goal requires

1. **Restore at span entry.** Set the amount to the fixed number. Restoration is unconditional: it does not read the previous span remainder or any history.
2. **Draw down on each act.** Subtract the act cost. Refuse any act whose cost exceeds the remainder; refusal is recorded, not silently skipped.
3. **Keep the remainder visible.** The current amount is a value the player can read at any point in the span, as an exact number.
4. **Discard at the boundary.** Whatever is unspent is dropped. Discarding is an explicit step, not an omission — an unspent amount that is merely not carried by accident is a non-accumulation nobody checked.
5. **Emit the span budget record** — restored amount, ordered decrements with their acts, refusals, discarded remainder.

## What the task is not

Not the assignment of costs to acts, and not the settling of anything at the boundary beyond the discard.

## Chain position

← requiresTask — [capacity_goal](../_goal/capacity_goal.md)
→ requiresKnowledge — [capacity_knowledge](../_knowledge/capacity_knowledge.md)
