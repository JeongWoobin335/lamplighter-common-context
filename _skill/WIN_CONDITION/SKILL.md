---
name: WIN_CONDITION
description: Settle a contest by one fixed exhaustive predicate over a single quantity - write and pin the predicate at open so later evaluation can prove it read what was fixed, enumerate before play every way the contest could stop and classify each as a named route or a violation, evaluate only at the settling instant after the quantity has taken its due reductions, and return won, lost or not-yet with every not-yet recorded so the evaluation history is visible. Use when an outcome must be computable from the state, when a third way to end a contest is being proposed, or when a solvability claim needs a terminator it can rest on. Reports unenumerated-termination rather than extending the predicate after the fact, since extending it would break fixity to rescue exhaustiveness; does not reduce the quantity it measures and does not perform the return that follows a loss.
---

# Win Condition

Use this skill to build the **terminator**: a predicate fixed when the contest opens, measured on one quantity, admitting no third route. The deliverable is a settlement record plus the stop enumeration, because "no other way" is a negative claim about the whole rule surface and only an enumeration shows it.

## When to use

- An outcome must be computable from the state rather than judged.
- A third way to end a contest — a timeout, a concession, an exhaustion — is being proposed.
- A solvability claim needs a terminator it can rest on.

## Procedure

1. **Write and pin the predicate at open**, tied to the opening state.
2. **Enumerate every possible stop** before play — the named routes plus every structural stop the surrounding system could impose.
3. **Classify each** as `named route` or `violation`. Neither classification means an unchecked hole; report it.
4. **Evaluate at the settling instant only**, after the quantity has taken its due reductions; record the read position in the fixed order.
5. **Return `won`, `lost` or `not yet`** — recording every `not yet`, so the evaluation history shows the predicate ran each span.
6. **On `lost`, hand off** to the return without performing it.

## Stop rule

Contest ends by a route not on the enumeration then report `unenumerated termination`. Do not extend the predicate afterwards: it was fixed at open, and extending it breaks fixity to rescue exhaustiveness.

## Boundary

Not the quantity it measures. Not the return that follows a loss. Not a score, a ranking or a margin.

## Derivation

[WIN_CONDITION](../../_identity/WIN_CONDITION.md) → [win_condition_goal](../../_goal/win_condition_goal.md) → [win_condition_task](../../_task/win_condition_task.md) → [win_condition_knowledge](../../_knowledge/win_condition_knowledge.md) → [win_condition_method](../../_method/win_condition_method.md) → WIN_CONDITION (this skill).
