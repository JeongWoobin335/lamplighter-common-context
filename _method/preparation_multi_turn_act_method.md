# Method — the window ledger with a per-span exclusivity check

*Derived by reading [`_knowledge/preparation_multi_turn_act_knowledge.md`](../_knowledge/preparation_multi_turn_act_knowledge.md).*

## How that knowledge is applied

1. **Open from the declaration line.** Copy `kind, magnitude, distance` from the licensing declaration and compute `deadline_span`. Record the source declaration.
2. **Freeze both values.** Write `magnitude` and `deadline_span` once; mark them immutable for the window duration.
3. **Per span in the window, write one line**: `span, remaining_count, opponent_acts_taken`. The count decreases by exactly one per span end.
4. **Run the exclusivity check on each line.** `opponent_acts_taken` must be empty apart from the preparation itself. Any other entry is reported as `exclusivity broken at span N`.
5. **Check the tempo-for-magnitude exchange** once per window: record `spans_given_up` and `magnitude`, so the price is visible and the window cannot be silently shortened while the number stays.
6. **Close** with `landed` at the deadline, or `erased` with the reference to the erasure that fired.
7. **Emit the window record.**

## Failure rule

If `magnitude` or `deadline_span` changes while the window is open, report `window drift` and stop. A drifting window is not this act; the player plan was made against the frozen values.

## Open question, left open

The relation between this count and the end-of-span effect count is not settled here. Both carry a count; upstream holds that question at MANUAL and rejected the direction as ambiguous. The method records both counts separately and asserts nothing about their identity.

## Chain position

← appliedThrough — [preparation_multi_turn_act_knowledge](../_knowledge/preparation_multi_turn_act_knowledge.md)
→ developsSkill — [PREPARATION_MULTI_TURN_ACT](../_skill/PREPARATION_MULTI_TURN_ACT/SKILL.md)
