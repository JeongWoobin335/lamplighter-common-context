---
name: RESOLUTION_ORDER
description: Construct a fixed total order over settling steps so that ties become impossible rather than resolvable - close the step set, test each pair for order sensitivity, assign positions injectively and verify the injectivity, record a reason for every placement that was not forced, and check real firings against the numbered list position by position. Use when simultaneous effects must never need a tie-breaker, when the sequence of end-of-span settlement has to be auditable, or when a new effect has appeared with no position. Reports unpositioned-step and stops rather than appending the step to the end, and refuses to reverse the order for a case, reporting an enumeration defect or a challenge to the order instead; does not perform the settling and does not decide which effects exist.
---

# Resolution Order

Use this skill to build the **fixed order** in which things resolve at a settling instant — the construction that makes ties impossible rather than breakable. The deliverable is a numbered step list with a reason beside every deliberate placement, which is what lets a reader check a firing rather than take one on trust.

## When to use

- Several effects land at the same instant and no tie-breaker should ever be needed.
- The settlement sequence must be auditable after the fact.
- A new effect has appeared and has nowhere to sit.

## Procedure

1. **Close the step set** and date the closure.
2. **Test order sensitivity pairwise** — does A-then-B differ from B-then-A? Reason every non-commuting placement.
3. **Assign positions injectively** and verify injectivity explicitly.
4. **Write the reason column.** A contested placement with a blank reason is a defect.
5. **Check firings** by replaying a settling instant against the numbered list.

## Stop rule

A step with no position then report `unpositioned step` and stop. Appending it to the end is a placement decision disguised as bookkeeping.

## Refusal rule

Never reverse the order for a case. Report an enumeration defect, or a challenge to the order itself.

## Boundary

Not the settling instant (that is *when*). Not the settling itself. Not a priority heuristic consulted after a clash — this is prior to clashes.

## Derivation

[RESOLUTION_ORDER](../../_identity/RESOLUTION_ORDER.md) → [resolution_order_goal](../../_goal/resolution_order_goal.md) → [resolution_order_task](../../_task/resolution_order_task.md) → [resolution_order_knowledge](../../_knowledge/resolution_order_knowledge.md) → [resolution_order_method](../../_method/resolution_order_method.md) → RESOLUTION_ORDER (this skill).
