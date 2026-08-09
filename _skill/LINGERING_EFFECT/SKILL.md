---
name: LINGERING_EFFECT
description: Run recurring effects as a list of individuated instances so they stack in duration rather than in force - append unconditionally on arrival instead of merging into an existing instance, walk the list once at each span end at the position the fixed order gives it, apply each magnitude directly to the total while recording that the absorber was bypassed, decrement and remove at zero after the walk, expose every remaining count as an exact number, and run the two-instances test that separates count-stacking from force-stacking. Use when an effect must reach the total without meeting a defence, when repeated applications should buy more time rather than a bigger hit, or when stacked effects are collapsing into one. Reports merge-on-arrival and stops rather than simulating count-stacking with a larger magnitude and a longer timer; does not settle whether the remaining count is its own identity and does not perform the total reduction.
---

# Lingering Effect

Use this skill to run an effect that **fires once at each span end, bypasses the absorbing value, and stacks in count rather than force**. The deliverable is an instance list with a firing record per span end — because once two instances are merged, the two firings that were intended cannot be recovered.

## When to use

- A threat must reach the total without meeting the defence that covers arriving harm.
- Repeated application should lengthen an effect, not deepen it.
- Stacked effects appear to be collapsing into a single larger one.

## Procedure

1. **Append on arrival, unconditionally.** New instance with magnitude and remaining count. Never search for one to increase.
2. **Walk the list once at each span end**, at this effect position in the fixed order. Per instance: apply magnitude to the total; record `instance, magnitude, absorber_bypassed = true, total_after`; decrement.
3. **Remove zeros after the walk**, not during it, so the order stays stable.
4. **Assert single firing** — one entry per instance per span end.
5. **Expose the counts** as exact numbers.
6. **Run the two-instances test**: two of magnitude M must give two firings of M, never one of 2M.

## Stop rule

Instances cannot be held separately then report `merge on arrival` and stop. A bigger magnitude on a longer timer is a different effect wearing this name.

## Boundary

Not the standing of the remaining count, which is held open upstream. Not the reduction the total performs. Not an effect the absorber stops — the bypass is intended.

## Derivation

[LINGERING_EFFECT](../../_identity/LINGERING_EFFECT.md) → [lingering_effect_goal](../../_goal/lingering_effect_goal.md) → [lingering_effect_task](../../_task/lingering_effect_task.md) → [lingering_effect_knowledge](../../_knowledge/lingering_effect_knowledge.md) → [lingering_effect_method](../../_method/lingering_effect_method.md) → LINGERING_EFFECT (this skill).
