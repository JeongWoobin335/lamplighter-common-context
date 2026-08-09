---
name: OPPONENT_ORDER
description: Run an other-side behaviour as a frozen ordered list walked by a cursor that wraps and never reads player state - freeze a finite list with no conditional tail, bind the cursor to the opponent so nothing outside the advance can move it, record step-position-act at each advance, expose both list and cursor so the sequence is learnable, and prove independence by running two contests with deliberately different player behaviour and comparing the emitted act sequences step by step. Use when an opponent must be a problem to solve rather than a reaction to survive, when difficulty should live in the sequence itself rather than in bigger numbers, or when a behaviour is suspected of reacting. Reports reactive-at-step-N with both sequences rather than adjusting the list to hide the divergence; does not model the opponent entity and does not announce the act it selects.
---

# Opponent Order

Use this skill to run the **fixed sequence the other side walks** — advancing by one, wrapping at the end, and reading nothing from the player. The deliverable is a walk record plus the independence test result, because "does not react" is a claim until two differently-played contests have been compared.

## When to use

- An opponent should be learnable: observed once, known.
- Difficulty must live in the sequence rather than in larger numbers.
- A behaviour is suspected of reacting to the player.

## Procedure

1. **Freeze the list** — finite, ordered, no conditional tail. Record the freeze.
2. **Bind the cursor to the opponent**, starting at position one; no rule outside the advance may move it.
3. **Advance and wrap**: `position = (position mod length) + 1`; record `step, position, act`.
4. **Run the independence test**: two contests, same opponent, deliberately different player behaviour; compare act sequences step by step.
5. **Expose list and cursor** in the record.

## Stop rule

Sequences diverge at step N then report `reactive at step N` with both sequences. Something read player state at or before N. Do not adjust the list to hide it.

## Note on the wrap

The return to the beginning is recorded as a wrap, not flattened into a longer list — it is a genuine cycle in the behaviour, not an ordering edge.

## Boundary

Not the opponent entity, whose standing is held open upstream. Not the declaration that reads this walk. Not a reactive policy or a difficulty curve.

## Derivation

[OPPONENT_ORDER](../../_identity/OPPONENT_ORDER.md) → [opponent_order_goal](../../_goal/opponent_order_goal.md) → [opponent_order_task](../../_task/opponent_order_task.md) → [opponent_order_knowledge](../../_knowledge/opponent_order_knowledge.md) → [opponent_order_method](../../_method/opponent_order_method.md) → OPPONENT_ORDER (this skill).
