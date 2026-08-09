# Knowledge — what the floored subtraction presupposes

*Derived by reading [`_task/harm_task.md`](../_task/harm_task.md).*

## What the task presupposes

- **That both inputs are exact numbers in one unit.** A subtraction across units, or over a value that is a band rather than a number, is undefined.
- **That "at this moment" is well defined.** Reading the standing value at resolution time presupposes a fixed order that says when resolution happens; without it, the same act yields different harm depending on when the read occurred.
- **That the floor is stated as part of the formula.** If flooring lives in the consumer rather than in the operation, two consumers can floor differently and the single-operation claim fails.
- **That a zero result is representable.** Suppressing zeros presupposes zero means nothing happened, but here it means the standing value met or exceeded the declared value — a different fact, and one the reader needs.

## The load-bearing fact

Order of operations is the whole difference. `max(0, declared - standing)` and `max(0, declared) - standing` agree on the easy cases and diverge exactly where the interesting ones are, so the formula must be written once, in one place, with its order fixed.

## Chain position

← requiresKnowledge — [harm_task](../_task/harm_task.md)
→ appliedThrough — [harm_method](../_method/harm_method.md)
