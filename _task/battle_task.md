# Task — open, seal and close the unit

*Derived by reading [`_goal/battle_goal.md`](../_goal/battle_goal.md).*

## What action the goal requires

1. **Open on the stated condition.** Record the opening state at the moment two sides face each other. This state is the unit baseline and is written down, not inferred later.
2. **Seal the sides.** Enumerate every channel by which something could enter or leave mid-unit, and close each one. A channel that cannot be closed is reported as a leak, not tolerated.
3. **Run the interior.** Admit the interior spans in order, each fully, without re-opening the boundary.
4. **Close on the stated condition.** End the unit exactly when one side can no longer act; record the closing state and which condition fired.
5. **Emit the unit record** — opening state, ordered interior spans, closing state, and the sealed-channel list that makes the closure checkable.

## What the task is not

Not the composition of several units into a run, and not the governance of what happens inside one span.

## Chain position

← requiresTask — [battle_goal](../_goal/battle_goal.md)
→ requiresKnowledge — [battle_knowledge](../_knowledge/battle_knowledge.md)
