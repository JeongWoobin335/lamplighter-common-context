---
name: LIFE
description: Hold one monotone reducible total that every reduction route flows into, as a descending ledger - declare the closed route vocabulary before the contest opens, write one labelled line per inbound amount with the value after it, write refusals as lines too so that increases and unlabelled arrivals leave evidence rather than silence, floor at zero and record the flooring, and check monotonicity off the ledger at the close. Use when several reduction paths must meet in one auditable quantity, when a total might be rising where it should not, or when a terminator needs a single thing to measure. Reports unknown-route and stops rather than inventing a label at runtime; does not compute arriving amounts and does not declare a winner.
---

# Life

Use this skill to keep the **reducible total**: the quantity every reduction route flows into, that never rises within a contest, and that a terminator reads. The deliverable is a descending ledger including its refusal lines — because a system that silently ignores an increase and one that never received an increase are indistinguishable without them.

## When to use

- Several reduction paths must meet in one quantity that can be audited.
- A total may be rising where the rules say it cannot.
- A terminator needs exactly one thing to measure.

## Procedure

1. **Declare the route vocabulary** before the contest opens; date the closure.
2. **Open the ledger**: `opening = N`, scope stated as this contest.
3. **One line per inbound amount**: `label, amount, value_after`, after checking the label is known and the amount non-negative.
4. **Write refusals as lines**: `refused, reason, value_unchanged` for increases, unlabelled arrivals and unknown labels. These are the evidence.
5. **Floor at zero**, recording the flooring when it bites.
6. **Close** and hand the final value to the terminator without interpreting it.
7. **Check monotonicity** off the ledger.

## Stop rule

Label not in the vocabulary then report `unknown route` and stop. Adding it on the spot makes the closed route set a fiction.

## Scope note

Monotonicity is scoped to one contest. Across contests the value is restored by the return that follows a loss; state the scope or the two claims look contradictory.

## Boundary

Not amount computation. Not the terminator. Not a restorable resource.

## Derivation

[LIFE](../../_identity/LIFE.md) → [life_goal](../../_goal/life_goal.md) → [life_task](../../_task/life_task.md) → [life_knowledge](../../_knowledge/life_knowledge.md) → [life_method](../../_method/life_method.md) → LIFE (this skill).
