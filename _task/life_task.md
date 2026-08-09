# Task — accept labelled reductions, never increase, expose the value

*Derived by reading [`_goal/life_goal.md`](../_goal/life_goal.md).*

## What action the goal requires

1. **Open at the contest start** with the opening value, recorded as an exact number.
2. **Accept reductions only.** Each inbound amount arrives with a label naming its route — direct harm, absorber excess, or end-of-span effect. An unlabelled reduction is refused, because an unlabelled arrival makes the confluence unverifiable.
3. **Reject increases.** Any inbound amount that would raise the value is refused and reported. Refusal is the action; there is no clamping and no silent ignore.
4. **Floor at zero.** The value does not go below zero; reaching zero is a state the terminator reads, not an overshoot to be tracked.
5. **Expose the value** as an exact number at every point, including its change and its absence.
6. **Emit the descending ledger** — opening value, each reduction with amount and label and resulting value, and the closing value.

## What the task is not

Not the declaring of a winner, and not the computation of any arriving amount.

## Chain position

← requiresTask — [life_goal](../_goal/life_goal.md)
→ requiresKnowledge — [life_knowledge](../_knowledge/life_knowledge.md)
