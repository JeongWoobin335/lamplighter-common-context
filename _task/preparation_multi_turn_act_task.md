# Task — open the window, hold it exclusive, land or be erased

*Derived by reading [`_goal/preparation_multi_turn_act_goal.md`](../_goal/preparation_multi_turn_act_goal.md).*

## What action the goal requires

1. **Open on a declaration.** The act begins only where a binding declaration licensed it, and it inherits that declaration exact magnitude and distance.
2. **Fix both values at open.** Magnitude and deadline are written once, at the opening span. Neither may drift while the window is open.
3. **Hold exclusivity.** For every span in the window, the opponent takes no other act. Any other act during the window is a defect and is reported.
4. **Expose the remaining count** each span, as an exact number, decreasing by one per span end.
5. **Land at the deadline** with the fixed magnitude, or **close as erased** if the one admitted exception fired.
6. **Emit the window record** — opening span, magnitude, deadline, the per-span count, the exclusivity check per span, and the outcome.

## What the task is not

Not the making of the declaration, not the firing of the erasure, and not the settling of whether the count is its own identity.

## Chain position

← requiresTask — [preparation_multi_turn_act_goal](../_goal/preparation_multi_turn_act_goal.md)
→ requiresKnowledge — [preparation_multi_turn_act_knowledge](../_knowledge/preparation_multi_turn_act_knowledge.md)
