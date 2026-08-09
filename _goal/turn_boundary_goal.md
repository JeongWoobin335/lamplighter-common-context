# Goal — make settlement happen at one place only

*Derived by reading [`_identity/TURN_BOUNDARY.md`](../_identity/TURN_BOUNDARY.md).*

## What the identity aims at

The identity claims exclusivity: state settles here, and nowhere else. What that aims at is **a single settlement site** — one instant at which every pending consequence is realised, so that between two boundaries the state is stable and can be read without asking "has this landed yet?".

The payoff is that any state observed inside a span is a settled state, and every question about timing reduces to *which boundary*, never *where in the span*.

## Why this and not something wider

The identity is an instant with no interior and no choices, so this goal may not widen into governing the span or fixing the order of the settling steps. It aims only at the exclusivity of the site.

## Chain position

← definesGoal — [TURN_BOUNDARY](../_identity/TURN_BOUNDARY.md)
→ requiresTask — [turn_boundary_task](../_task/turn_boundary_task.md)
