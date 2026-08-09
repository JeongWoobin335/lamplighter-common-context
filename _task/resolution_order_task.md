# Task — fix a total order over the settling steps and never depart from it

*Derived by reading [`_goal/resolution_order_goal.md`](../_goal/resolution_order_goal.md).*

## What action the goal requires

1. **Enumerate the settling steps.** Name each step that can occur at the instant. The list must be closed; a step outside it has no position.
2. **Assign each a distinct position.** Two steps may not share a position. Distinctness is what makes the order total.
3. **Record the reason for each contested placement.** Where a placement was settled deliberately rather than obviously, write the reason beside it, so the order is auditable and not merely asserted.
4. **Apply the order at every firing**, in the same direction, without exception.
5. **Refuse reversal.** A case that seems to need a different sequence is a defect in the enumeration or a claim that the order is wrong; it is reported, not accommodated by reversing.
6. **Emit the order** as a numbered list with its reasons — the artifact a reader can check a firing against.

## What the task is not

Not the settling itself, and not the choice of which effects exist to be settled.

## Chain position

← requiresTask — [resolution_order_goal](../_goal/resolution_order_goal.md)
→ requiresKnowledge — [resolution_order_knowledge](../_knowledge/resolution_order_knowledge.md)
