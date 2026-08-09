---
name: HARM
description: Compute the one floored subtraction the whole system is counted in - assert a shared unit, timestamp which resolution step the standing value was read at, subtract before flooring at zero, and emit the declared value, the standing value, the negative-capable intermediate difference and the floored result together so the computation can be replayed rather than trusted. Use when reductions from different sources must be commensurable, when a floor is being applied inconsistently, or when the same act appears to produce different amounts on different runs. Reports indeterminate-read-step and stops rather than approximating by reading at declaration time; does not decide what absorbs the result and does not reduce the total.
---

# Harm

Use this skill to compute **the** subtraction — declared value less the value standing against it, floored at zero — as one operation defined in one place. The deliverable is a four-number record, because a result alone cannot be checked and the floor is only visible if the intermediate is kept.

## When to use

- Reductions arriving from different sources must be commensurable.
- A floor is being applied in the consumer rather than in the operation, and results are diverging.
- The same act seems to produce different amounts depending on when it resolved.

## Procedure

1. **Assert the unit** shared by declared and standing values.
2. **Timestamp the read** — record which resolution step the standing value was read at.
3. **Compute in order**: subtract, then floor. Keep the intermediate difference even when negative.
4. **Emit** `declared, standing, intermediate, result`. A zero result is emitted like any other; zero means the standing value met or exceeded the declared value, which is a fact the reader needs.
5. **Hand the result on** without choosing its destination.

## Check

Same declared value, same standing value, same read step then identical result. Divergence means an unstated unit mismatch or a read at a different step.

## Stop rule

Standing value not readable at a determinate step then report `indeterminate read step` and stop. Reading at declaration time is a different quantity wearing the same name.

## Boundary

Not the act that declares a value. Not the absorber. Not the total.

## Derivation

[HARM](../../_identity/HARM.md) → [harm_goal](../../_goal/harm_goal.md) → [harm_task](../../_task/harm_task.md) → [harm_knowledge](../../_knowledge/harm_knowledge.md) → [harm_method](../../_method/harm_method.md) → HARM (this skill).
