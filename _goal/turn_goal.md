# Goal — keep the span serial and its budget scoped

*Derived by reading [`_identity/TURN.md`](../_identity/TURN.md).*

## What the identity aims at

The identity carries two commitments. The goal is to hold both simultaneously:

- **Serial resolution** — that at any moment inside the span, exactly zero or one action is resolving, and that an action reaches its full effect before the next begins. This is what makes an ordered account of the span possible at all.
- **Scoped budget** — that the amount available belongs to this span and not to the unit or the run, so that spending is bounded per span rather than accumulated across spans.

Both aim at the same downstream property: an interior that can be replayed and read as a list.

## Why this and not something wider

The identity is not the closing instant, so this goal may not reach into settlement. What settles, settles later and elsewhere.

## Chain position

← definesGoal — [TURN](../_identity/TURN.md)
→ requiresTask — [turn_task](../_task/turn_task.md)
