---
name: PREPARATION_MULTI_TURN_ACT
description: Run an act that fixes a magnitude and a deadline at once as a bounded window - open it from a binding declaration, freeze both values as immutable for the window duration, write one line per span carrying the remaining count and the acts taken, run a per-span exclusivity check so the opponent does nothing else, record spans-given-up beside magnitude so the tempo-for-magnitude price stays visible, and close as landed or erased. Use when a large incoming number must be earned in tempo rather than granted, when a threat should be a solvable problem with a readable countdown, or when a window is suspected of drifting. Reports window-drift or exclusivity-broken-at-span-N and stops, and deliberately leaves open whether its remaining count is the same identity as the end-of-span effect count, recording both separately; does not make the declaration and does not fire the erasure.
---

# Preparation (Multi-Turn Act)

Use this skill to run an act that fixes **a number and a deadline together** — a window in which the opponent does nothing else and the countdown is readable. The deliverable is a window ledger, including the price paid in spans, because the large number is bought with tempo and not owned outright.

## When to use

- A big incoming number must be earned by giving up spans, not simply granted.
- A threat should be a solvable problem with a visible countdown rather than a surprise.
- A window may be drifting, or the opponent may be acting during one.

## Procedure

1. **Open from the declaration line** — copy `kind, magnitude, distance`, compute `deadline_span`, record the source.
2. **Freeze both values** as immutable for the window.
3. **One line per span**: `span, remaining_count, opponent_acts_taken`; the count falls by exactly one per span end.
4. **Exclusivity check per line** — nothing but the preparation itself.
5. **Record the exchange** once: `spans_given_up` beside `magnitude`.
6. **Close** as `landed` at the deadline or `erased` with a reference to the erasure that fired.

## Stop rules

- `magnitude` or `deadline_span` changed mid-window then report `window drift` and stop — the player plan was made against the frozen values.
- Another opponent act on any line then report `exclusivity broken at span N`.

## Left open

Whether this remaining count is the same identity as the end-of-span effect count is **not settled here**. Both are recorded separately; the question is held open upstream and this skill does not close it.

## Boundary

Not the declaration. Not the erasure. Not the end-of-span effect.

## Derivation

[PREPARATION_MULTI_TURN_ACT](../../_identity/PREPARATION_MULTI_TURN_ACT.md) → [preparation_multi_turn_act_goal](../../_goal/preparation_multi_turn_act_goal.md) → [preparation_multi_turn_act_task](../../_task/preparation_multi_turn_act_task.md) → [preparation_multi_turn_act_knowledge](../../_knowledge/preparation_multi_turn_act_knowledge.md) → [preparation_multi_turn_act_method](../../_method/preparation_multi_turn_act_method.md) → PREPARATION_MULTI_TURN_ACT (this skill).
