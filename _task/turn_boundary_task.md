# Task — collect every pending consequence and settle it here

*Derived by reading [`_goal/turn_boundary_goal.md`](../_goal/turn_boundary_goal.md).*

## What action the goal requires

1. **Close the span.** Refuse any further action; the instant admits no choices.
2. **Collect the pending set** — every consequence deferred from the span: routed trailing effects, effects due to act at turn end, things due to expire, and the declaration due to be made.
3. **Assert exclusivity.** Check that nothing in the pending set has already been applied mid-span. Any early application is a settlement that happened off-site and is reported.
4. **Settle the set at this instant**, handing the ordering question to the identity that owns it.
5. **Record the settled state** — the state before, the list of what fired, the state after.
6. **Open the next span** and hand control back, carrying nothing but the settled state.

## What the task is not

Not the choosing of the order in which the pending set resolves; that belongs to the fixed order invoked here.

## Chain position

← requiresTask — [turn_boundary_goal](../_goal/turn_boundary_goal.md)
→ requiresKnowledge — [turn_boundary_knowledge](../_knowledge/turn_boundary_knowledge.md)
