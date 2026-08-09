# Task — walk the list, wrap at the end, read nothing from the player

*Derived by reading [`_goal/opponent_order_goal.md`](../_goal/opponent_order_goal.md).*

## What action the goal requires

1. **Write the sequence as an ordered list** of acts, fixed before the contest opens.
2. **Hold a cursor** at a position in that list, and advance it by exactly one each time an act is taken.
3. **Wrap at the end** — return to the beginning, unchanged. Wrapping restores the position, not a modified list.
4. **Read no player state.** The advance depends on nothing but the current position. Any read of player state during selection is a defect and is reported, not weighed.
5. **Expose the sequence and the cursor** so the player can learn them; hiding either would defeat the aim without changing the mechanism.
6. **Emit the walk record** — the list, the cursor at each step, and the act taken.

## What the task is not

Not the announcing of the act, which is a separate identity that reads this walk.

## Chain position

← requiresTask — [opponent_order_goal](../_goal/opponent_order_goal.md)
→ requiresKnowledge — [opponent_order_knowledge](../_knowledge/opponent_order_knowledge.md)
