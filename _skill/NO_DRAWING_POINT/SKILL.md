---
name: NO_DRAWING_POINT
description: Establish that a bounded span of play has no drawing point - walk its rule surface once in firing order, classify every value-producing point as fixed by state-and-choice or open, close each open point only by a device the rules actually state, replay the span twice from the same opening state and choice sequence, and emit the enumerated point list as the evidence. Use when a determinism guarantee must be shown rather than asserted, or when a later claim about what a state produces needs a checkable ground. Reports open-at-point-N and stops rather than rounding an unchecked point up to a fixed one; does not audit implementations for random-number calls and does not judge whether outcomes are predictable to a player.
---

# No Drawing Point

Use this skill to **establish**, for one bounded span of play, that the state-to-result map is single-valued — that there is no point at which anything is drawn, rolled or sampled. The deliverable is an enumerated point list with each point classified and each closure named, because determinism is shown by exhibiting the walk, never by reporting a verdict.

## When to use

- A guarantee about what a state produces must become checkable by replay.
- A rule surface changed and the absence of draw points must be re-established rather than assumed.
- A downstream claim rests on same-choices-same-result and needs its ground written down.

## Procedure

1. **Bound the span.** Record the opening state and the end condition of the closed unit under check.
2. **Write the two lists** — the state fields and the choice alphabet. They are the criterion for fixed.
3. **Walk the rule surface once, in firing order.** At each value-producing rule ask whether the value is a function of the listed state and choice. Mark fixed (recording fields read) or open.
4. **Close open points by stated devices only** — a stated order, an exact number, a fixed sequence.
5. **Replay twice** from the same opening state with the same choice sequence; compare field by field.
6. **Emit the point list.** Each row: point, classification, fields read or fixing device. The list is the output.

## Stop rule

Any point still open then report open-at-point-N and stop. Never promote an unchecked point to fixed; absence of found randomness is not evidence of absence.

## Boundary

Not a code audit for RNG calls. Not a claim about player-side predictability. Not a difficulty setting.

## Derivation

[NO_DRAWING_POINT](../../_identity/NO_DRAWING_POINT.md) → [no_drawing_point_goal](../../_goal/no_drawing_point_goal.md) → [no_drawing_point_task](../../_task/no_drawing_point_task.md) → [no_drawing_point_knowledge](../../_knowledge/no_drawing_point_knowledge.md) → [no_drawing_point_method](../../_method/no_drawing_point_method.md) → NO_DRAWING_POINT (this skill).
