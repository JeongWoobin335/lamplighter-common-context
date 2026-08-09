# Knowledge — what substitution plus clock expiry presupposes

*Derived by reading [`_task/guard_task.md`](../_task/guard_task.md).*

## What the task presupposes

- **A named coverage set.** Substitution is selective here: one route into the total explicitly bypasses it. So the task presupposes coverage is enumerated, not assumed universal. An unnamed arrival is a coverage question nobody answered.
- **That arrival has an order.** Interception before the total presupposes the fixed order that puts this value in front of it; without that order, "instead of" has no meaning.
- **That excess flows on.** Absorbing less than the arriving amount presupposes a defined destination for the remainder, otherwise substitution silently deletes harm.
- **That the boundary is reached exactly once per span.** Clock expiry presupposes a single settling instant; two would expire the value twice or not at all.

## The load-bearing fact

The two properties can be implemented separately and are often confused. **Expire-on-use** and **expire-on-clock** behave identically in every span where the value is fully spent, and differ only when it is not — which is exactly the case the identity is about. So the check must target the unspent case.

## Chain position

← requiresKnowledge — [guard_task](../_task/guard_task.md)
→ appliedThrough — [guard_method](../_method/guard_method.md)
