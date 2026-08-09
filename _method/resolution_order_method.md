# Method — the total-order construction and check

*Derived by reading [`_knowledge/resolution_order_knowledge.md`](../_knowledge/resolution_order_knowledge.md).*

## How that knowledge is applied

1. **Close the step set.** List every settling step; declare the list closed and dated. Anything later found outside it triggers step 6.
2. **Test order sensitivity pairwise.** For each pair, ask whether A-then-B and B-then-A give the same state. Pairs that commute may share a rationale; pairs that do not must have their placement reasoned.
3. **Assign positions injectively.** One step per position, one position per step. Verify injectivity explicitly rather than by inspection.
4. **Write the reason column.** For each placement that was not forced, record why. A blank reason on a contested placement is a defect.
5. **Check a firing against the order.** Replay a settling instant and compare the observed sequence to the numbered list, position by position.
6. **On a step with no position:** report `unpositioned step` and stop. Do not append it to the end; appending is a placement decision disguised as bookkeeping.

## Refusal rule

The order is never reversed for a case. A case that appears to need reversal is reported as either an enumeration defect or a challenge to the order itself.

## Chain position

← appliedThrough — [resolution_order_knowledge](../_knowledge/resolution_order_knowledge.md)
→ developsSkill — [RESOLUTION_ORDER](../_skill/RESOLUTION_ORDER/SKILL.md)
