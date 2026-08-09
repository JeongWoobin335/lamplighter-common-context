---
name: GUARD
description: Run a defensive value that substitutes for the total on covered arrivals and expires on the clock rather than on use - write the coverage set as an explicit yes-or-no list including the known bypass, confirm the value sits before the total in the fixed order, record arriving-absorbed-excess-remaining for each covered arrival and an explicit pass-through for each uncovered one, expire unconditionally at the boundary recording the unused remainder, and run the discriminating test on a span where the value is not fully spent. Use when a defence must be spendable only now and never banked, when something is being protected that should not be, or when expire-on-use and expire-on-clock need telling apart. Reports uncovered-arrival-kind and stops rather than deciding coverage at runtime; does not compute the arriving harm and does not reduce the total.
---

# Guard

Use this skill to run a value that **stands in front of the total for what it covers** and is **gone when the span turns, used or not**. The deliverable is a guard record plus an explicit coverage list, because selective substitution is only correct if the exemptions are written down.

## When to use

- A defence must be worth spending now and worthless to hold.
- Something is being intercepted that the rules say should pass through — or the reverse.
- Expire-on-use and expire-on-clock need to be told apart.

## Procedure

1. **Write the coverage set** as arrival kinds with yes or no beside each. The known bypass carries an explicit `no`.
2. **Confirm the position** in the fixed order: before the total, for every covered arrival.
3. **Covered arrival**: record `arriving, absorbed, excess, remaining`; route the excess on without choosing its target.
4. **Uncovered arrival**: record `arriving, passed_through`; leave the value untouched.
5. **Expire at the boundary unconditionally**; record `expired_unused = R`, including zero.
6. **Run the discriminating test** — a span where the value is not fully spent; confirm the remainder is gone at the next entry.

## Stop rule

Arrival kind not on the coverage list then report `uncovered arrival kind` and stop. Deciding it on the spot makes coverage a runtime judgement.

## Boundary

Not harm computation. Not the total. Not universal interception — one route through is intended and stays.

## Derivation

[GUARD](../../_identity/GUARD.md) → [guard_goal](../../_goal/guard_goal.md) → [guard_task](../../_task/guard_task.md) → [guard_knowledge](../../_knowledge/guard_knowledge.md) → [guard_method](../../_method/guard_method.md) → GUARD (this skill).
