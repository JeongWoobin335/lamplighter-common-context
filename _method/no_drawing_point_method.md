# Method — the determinism walk

*Derived by reading [`_knowledge/no_drawing_point_knowledge.md`](../_knowledge/no_drawing_point_knowledge.md).*

## How that knowledge is applied

The knowledge says determinism is established by showing every point was checked. The method is therefore a walk, not a scan.

1. **Bound the span.** Name the closed unit the check runs over; record its opening state and its end condition. Outside the span is out of scope.
2. **List the state fields and the choice alphabet.** These two lists are the criterion for fixed; write them before walking.
3. **Walk the rule surface once, in the order the rules fire.** At each rule ask one question: is the value this rule produces a function of the listed state and the listed choice? Yes marks **fixed** and records the fields read; no marks **open**, and the walk does not proceed past it.
4. **Close each open point by naming its stated fixing device**, then re-ask the question. A point closable only by assumption stays open.
5. **Replay twice.** Same opening state, same choice sequence; compare results field by field.
6. **Emit the walk, not the verdict alone.** The output is the enumerated point list with each classification and fixing device. A bare yes is not an application of this method.

## Failure rule

If any point remains open, the method reports **open at point N** and stops. It never rounds an unchecked point up to a fixed one.

## Chain position

← appliedThrough — [no_drawing_point_knowledge](../_knowledge/no_drawing_point_knowledge.md)
→ developsSkill — [NO_DRAWING_POINT](../_skill/NO_DRAWING_POINT/SKILL.md)
