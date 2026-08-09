# Task — run the span one action at a time within its budget

*Derived by reading [`_goal/turn_goal.md`](../_goal/turn_goal.md).*

## What action the goal requires

1. **Enter the span** and record the entry state, including the amount available for this span alone.
2. **Admit one action at a time.** Take the next chosen action, check its cost against the remaining amount, and refuse it if the amount does not cover it.
3. **Resolve it fully before admitting another.** Its whole effect lands — no partial application, no interleaving.
4. **Decrement and repeat** until either the amount cannot cover any admissible action or the player declines to act further.
5. **Hand the span to its boundary.** Stop at the settling instant without performing settlement; what happens there is not this span work.
6. **Emit the span record** — entry state, the ordered list of resolved actions with costs, and the amount left unspent.

## What the task is not

Not settlement, not expiry, not announcement. Those fire at the boundary.

## Chain position

← requiresTask — [turn_goal](../_goal/turn_goal.md)
→ requiresKnowledge — [turn_knowledge](../_knowledge/turn_knowledge.md)
