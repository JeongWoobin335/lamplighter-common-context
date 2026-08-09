# Task — compose the run and hold its succession

*Derived by reading [`_goal/playthrough_goal.md`](../_goal/playthrough_goal.md).*

## What action the goal requires

1. **Fix the length.** State how many contests the run contains, as an exact number, before any contest opens.
2. **Fix the order.** Write the succession as a sequence, so that position N is determined and not selected.
3. **Advance on completion only.** Move from position N to N+1 exactly when the contest at N has reached its own end condition — never earlier, never on a choice.
4. **Close the run at the last position.** When the final contest ends, the run ends; there is no continuation to offer.
5. **Refuse branches.** Reject any construction that would make position N+1 depend on anything other than N having ended.

## What the task is not

Not the running of a contest. What happens inside a contest belongs to the closed unit; this task only composes and advances.

## Chain position

← requiresTask — [playthrough_goal](../_goal/playthrough_goal.md)
→ requiresKnowledge — [playthrough_knowledge](../_knowledge/playthrough_knowledge.md)
