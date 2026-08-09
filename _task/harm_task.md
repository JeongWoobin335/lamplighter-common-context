# Task — compute the floored difference and route it

*Derived by reading [`_goal/harm_goal.md`](../_goal/harm_goal.md).*

## What action the goal requires

1. **Read the declared value** from the act being resolved, as an exact number.
2. **Read the value standing against it** at this moment. "At this moment" matters: the standing value is read at resolution time, not at declaration time.
3. **Subtract, then floor at zero.** In that order. A floor applied before the subtraction is a different operation.
4. **Emit the result as an exact number**, including when it is zero. A zero result is a real outcome and is displayed, not suppressed.
5. **Route the result** to whatever is defined against it — the absorber first where one stands, the total otherwise. Routing is downstream and is not this task decision.
6. **Record the three numbers** — declared, standing, floored result — so the computation can be checked rather than trusted.

## What the task is not

Not the deciding of what absorbs the result, and not the reduction of the total.

## Chain position

← requiresTask — [harm_goal](../_goal/harm_goal.md)
→ requiresKnowledge — [harm_knowledge](../_knowledge/harm_knowledge.md)
