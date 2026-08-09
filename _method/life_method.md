# Method — the descending ledger

*Derived by reading [`_knowledge/life_knowledge.md`](../_knowledge/life_knowledge.md).*

## How that knowledge is applied

1. **Declare the route vocabulary** before the contest opens — the closed list of labels a reduction may carry. Date the closure.
2. **Open the ledger**: `opening = N`, with the scope stated as this contest.
3. **Per inbound amount**, write one line: `label, amount, value_after`. Before writing, check the label is in the vocabulary and the amount is non-negative.
4. **Write refusals as lines too**: `refused, reason, value_unchanged`. An increase, an unlabelled arrival, or an unknown label each produce a refusal line. These lines are the monotonicity evidence.
5. **Floor at zero** and record the flooring explicitly when it bites.
6. **Close the ledger** at the contest end with the final value and hand it to the terminator without interpreting it.
7. **Check monotonicity off the ledger**: `value_after` is non-increasing down the accepted lines, and every route in the vocabulary that fired appears at least once.

## Failure rule

An arrival whose label is not in the vocabulary is reported as `unknown route` and stops the walk. Adding the label on the spot would make the closed route set a fiction.

## Chain position

← appliedThrough — [life_knowledge](../_knowledge/life_knowledge.md)
→ developsSkill — [LIFE](../_skill/LIFE/SKILL.md)
