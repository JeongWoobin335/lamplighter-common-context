---
name: TURN
description: Run one interior span of play so that it stays readable as an ordered list - fix a single unit of cost, record the entry state and the amount scoped to this span alone, admit one action at a time, refuse any action whose cost exceeds the remainder, apply each effect fully and confirm its completion before admitting the next, route trailing effects to the boundary instead of letting them overlap, and emit the span record. Use when spending must be bounded per span rather than accumulated, when an ordered account of an interior stretch is needed, or when effects appear to be interleaving. Reports overlap-at-step-N and stops rather than reconstructing an order after the fact; performs no settlement, no expiry and no announcement, which belong to the boundary that closes the span.
---

# Turn

Use this skill to run the **interior span** the closed unit contains — the stretch in which a scoped amount is spent and actions resolve one at a time, each fully before the next. The deliverable is a span record that can be read as a list and replayed.

## When to use

- Spending needs to be bounded per span rather than allowed to accumulate.
- An ordered, replayable account of an interior stretch is required.
- Effects look like they are interleaving, and the order is in doubt.

## Procedure

1. **Fix the unit of cost.** Amount and costs in one unit, or stop and report.
2. **Enter and record** the entry state and this span amount.
3. **One action at a time**: take it, check `cost <= remaining`, refuse and record if not, apply the full effect, confirm completion, decrement, append to the list.
4. **Route trailing effects** to the boundary and record the routing. Do not let them run alongside the next action.
5. **Stop** when nothing admissible remains or the player declines.
6. **Emit the span record** — entry state, ordered actions with costs, unspent amount, routed effects.

## Stop rule

Two effects in flight at once then report `overlap at step N` and stop. An order reconstructed afterwards is not the order that held.

## Boundary

Not settlement, expiry or announcement — those fire at the settling instant, which is a separate identity. Not the closed unit that contains the span.

## Derivation

[TURN](../../_identity/TURN.md) → [turn_goal](../../_goal/turn_goal.md) → [turn_task](../../_task/turn_task.md) → [turn_knowledge](../../_knowledge/turn_knowledge.md) → [turn_method](../../_method/turn_method.md) → TURN (this skill).
