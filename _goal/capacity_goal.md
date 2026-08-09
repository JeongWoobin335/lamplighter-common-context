# Goal — hold the budget fixed, spendable and non-accumulating

*Derived by reading [`_identity/CAPACITY.md`](../_identity/CAPACITY.md).*

## What the identity aims at

The identity carries three properties at once, and the goal is to hold all three together, because each is cheap alone and they conflict under pressure:

- **Fixed** — the amount at span entry is the same number every span, independent of history.
- **Spendable** — acts draw it down, so choice inside a span is genuinely constrained.
- **Non-accumulating** — the unspent remainder is discarded at the boundary and never carried.

Together they make every span **comparable**: two spans start from the same budget, so a difference in what was achieved is a difference in choices, not in savings.

## Why this and not something wider

The identity is not a cost and not the span, so this goal may not widen into pricing acts or governing the span. It aims at the budget alone.

## Chain position

← definesGoal — [CAPACITY](../_identity/CAPACITY.md)
→ requiresTask — [capacity_task](../_task/capacity_task.md)
