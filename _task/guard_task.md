# Task — intercept what it covers, expire on the boundary regardless

*Derived by reading [`_goal/guard_goal.md`](../_goal/guard_goal.md).*

## What action the goal requires

1. **Stamp the value with its span.** On creation, record which span it belongs to. Its lifetime is that span, not a duration.
2. **Declare its coverage.** State exactly which arrivals it intercepts. Anything not named — notably the end-of-span effect — passes through untouched, and the pass-through is recorded, not silently allowed.
3. **Intercept on arrival.** When a covered harm arrives, it meets this value first: reduce the value by the amount, and pass any excess on to the total. Both numbers are recorded.
4. **Expire at the boundary unconditionally.** Drop the value when the span turns, whatever remains. Expiry is not conditional on use, and it is an explicit step.
5. **Emit the guard record** — amount, span, each interception with its excess, each recorded pass-through, and the expiry with the amount unused.

## What the task is not

Not the computation of the harm arriving, and not the reduction of the total by the excess.

## Chain position

← requiresTask — [guard_goal](../_goal/guard_goal.md)
→ requiresKnowledge — [guard_knowledge](../_knowledge/guard_knowledge.md)
