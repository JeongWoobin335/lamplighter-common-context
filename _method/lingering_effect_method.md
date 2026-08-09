# Method — the instance-list walk

*Derived by reading [`_knowledge/lingering_effect_knowledge.md`](../_knowledge/lingering_effect_knowledge.md).*

## How that knowledge is applied

The method keeps a **list of instances**, never a summed magnitude, because the merge is the mistake.

1. **On arrival, append.** Add an instance with its magnitude and remaining count. Never look for an existing instance to increase — the append is unconditional.
2. **At the span end, walk the list once** at this effect position in the fixed order. For each instance: apply its magnitude to the total, record `instance, magnitude, absorber_bypassed = true, total_after`, then decrement.
3. **Remove instances at zero** after the walk, not during it, so the walk order is stable.
4. **Assert single firing.** Each instance appears exactly once in each span-end record. Two entries for one instance is a defect.
5. **Expose the counts.** Emit the list with each remaining count as an exact number.
6. **Run the discriminating test.** Two instances of magnitude M must produce two firings of M across two span ends, not one firing of 2M. This is the test that separates count-stacking from force-stacking.

## Failure rule

If the system cannot hold two instances separately, report `merge on arrival` and stop. Do not simulate count-stacking with a bigger magnitude and a longer timer; that is a different effect with the same name.

## Chain position

← appliedThrough — [lingering_effect_knowledge](../_knowledge/lingering_effect_knowledge.md)
→ developsSkill — [LINGERING_EFFECT](../_skill/LINGERING_EFFECT/SKILL.md)
