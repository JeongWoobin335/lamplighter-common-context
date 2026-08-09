# Task — fix the predicate at open, evaluate it at close, admit no third route

*Derived by reading [`_goal/win_condition_goal.md`](../_goal/win_condition_goal.md).*

## What action the goal requires

1. **Write the predicate at contest open**, naming both routes and the quantity each reads. Record it with the opening state; it is immutable for this contest.
2. **Evaluate it at the settling instant**, after the total has taken every reduction due at that instant. Evaluating mid-span would read an unsettled value.
3. **Return exactly one of three states**: `won`, `lost`, or `not yet`. `not yet` is a real state and is recorded, not treated as absence.
4. **Refuse any third route.** Any proposal to end the contest by another means — a timeout, a concession, a resource exhaustion — is reported as a violation of exhaustiveness, not accommodated.
5. **Produce the return on a loss**, handing off to the identity that owns it without performing it.
6. **Emit the settlement record** — the predicate as written at open, the closing totals, the route that fired, the outcome.

## What the task is not

Not the reduction of the total, and not the restoration that follows a loss.

## Chain position

← requiresTask — [win_condition_goal](../_goal/win_condition_goal.md)
→ requiresKnowledge — [win_condition_knowledge](../_knowledge/win_condition_knowledge.md)
