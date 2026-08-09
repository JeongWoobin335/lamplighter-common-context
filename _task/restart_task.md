# Task — return to the opening state and prove nothing carried

*Derived by reading [`_goal/restart_goal.md`](../_goal/restart_goal.md).*

## What action the goal requires

1. **Take the recorded opening state.** The return uses the state the contest recorded when it opened, not a reconstruction.
2. **Restore every field.** Walk the state field list and set each one. A field not on the list is a field nobody restored.
3. **Run the residue check.** Compare the restored state to the recorded opening state field by field. Any difference is residue and is reported, not tolerated.
4. **Charge nothing and wait for nothing.** Assert no cost was deducted, no timer imposed, and no attempt counter decremented. Assert it explicitly, because a cost that exists but is currently zero is a cost.
5. **Discard the lost attempt state** rather than archiving it into the new one; a record kept for the player to read is fine, a value the new attempt reads is residue.
6. **Emit the restart record** — the lost attempt reference, the field-by-field residue check, and the three no-cost assertions.

## What the task is not

Not the deciding that a loss occurred, and not the undoing of any single act.

## Chain position

← requiresTask — [restart_goal](../_goal/restart_goal.md)
→ requiresKnowledge — [restart_knowledge](../_knowledge/restart_knowledge.md)
