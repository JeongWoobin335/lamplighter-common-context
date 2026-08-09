# Goal — substitute for the total, and expire on the clock

*Derived by reading [`_identity/GUARD.md`](../_identity/GUARD.md).*

## What the identity aims at

Two aims, independent and both required:

- **Substitution.** Harm arriving this span meets this value **instead of** the total, so the total is untouched while the value stands. Substitution is not reduction-of-a-reduction; the routing changes, not the arithmetic.
- **Clock expiry.** The value ends when the span turns, used or not. This makes holding it worthless as saving and makes its value entirely a matter of *this* span.

Together they aim at a defence that is **spendable only now** — one that rewards spending in the span it belongs to and can never be banked.

## Why this and not something wider

The identity is not the total and not a general interception, so the goal may not widen into protecting against everything. The end-of-span effect explicitly passes through it, and the goal must not quietly repair that.

## Chain position

← definesGoal — [GUARD](../_identity/GUARD.md)
→ requiresTask — [guard_task](../_task/guard_task.md)
