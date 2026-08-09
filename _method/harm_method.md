# Method — the three-number computation

*Derived by reading [`_knowledge/harm_knowledge.md`](../_knowledge/harm_knowledge.md).*

## How that knowledge is applied

Every harm computation emits three numbers and one formula reference. Nothing less is a computation; it is a claim.

1. **Assert the unit** shared by the declared value and the standing value.
2. **Timestamp the read.** Record the resolution step at which the standing value was read, from the fixed order. A computation without this cannot be replayed.
3. **Compute in the fixed order**: subtract first, then floor at zero. Write the intermediate difference even when it is negative — the intermediate is what makes the floor visible.
4. **Emit the triple** `declared, standing, result` plus the intermediate. A zero result is emitted like any other.
5. **Hand the result on** without deciding its destination.

## Check

Replay: given the same declared value and the same standing value read at the same resolution step, the result must be identical. If it is not, the divergence is either an unstated unit mismatch or a read at a different step.

## Failure rule

If the standing value cannot be read at a determinate step, report `indeterminate read step` and stop. Do not read it at declaration time as an approximation; that is a different quantity wearing the same name.

## Chain position

← appliedThrough — [harm_knowledge](../_knowledge/harm_knowledge.md)
→ developsSkill — [HARM](../_skill/HARM/SKILL.md)
