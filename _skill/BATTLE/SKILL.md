---
name: BATTLE
description: Establish and hold a closed unit of play - write its start and end conditions as evaluable predicates rather than judgements, fix the state field list, enumerate every channel by which something could enter or leave mid-unit and record each channel closure, open on the predicate, run the interior spans in order, close on the predicate, and emit the unit record together with the channel table that makes the closure checkable. Use when scope needs settling - when claims about what happens during a stretch of play must be bounded, when something may be leaking across a boundary, or when the line between a run and the contests inside it is blurred. Reports leak-at-channel-N and stops rather than running the interior against an unsealed boundary; does not compose units into runs and does not govern what happens inside one interior span.
---

# Battle

Use this skill to establish the **closed unit** everything else is scoped to: a stretch of play with a stated start, a stated end, nothing entering partway and nothing leaking out. The deliverable is a unit record plus the channel table that proves the closure, because closure asserted is not closure shown.

## When to use

- Claims about "during play" need a determinate scope.
- A value or effect may be crossing a boundary it should not.
- The boundary between the run and the contests inside it is unclear.

## Procedure

1. **Write start and end as predicates** over a state. If either needs judgement to settle, stop and report.
2. **Write the state field list.** It fixes what the opening and closing states mean.
3. **Enumerate channels** — carried values, persistent effects, external inputs, shared references — and record each closure (reset, expiry, refusal) or mark it open.
4. **Open** by evaluating the start predicate; record the opening state.
5. **Run the interior spans in order**, without re-evaluating the boundary between them.
6. **Close** by evaluating the end predicate; record which condition fired and the closing state.
7. **Emit the unit record with the channel table.**

## Stop rule

Any channel left open then report `leak at channel N` and stop. Do not run an interior against an unsealed boundary.

## Boundary

Not run composition. Not interior governance. Not narrative framing — the identity is the closure, not the fight.

## Derivation

[BATTLE](../../_identity/BATTLE.md) → [battle_goal](../../_goal/battle_goal.md) → [battle_task](../../_task/battle_task.md) → [battle_knowledge](../../_knowledge/battle_knowledge.md) → [battle_method](../../_method/battle_method.md) → BATTLE (this skill).
