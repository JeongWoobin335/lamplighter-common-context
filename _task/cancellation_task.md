# Task — erase the declaration and prove it did not return

*Derived by reading [`_goal/cancellation_goal.md`](../_goal/cancellation_goal.md).*

## What action the goal requires

1. **Identify the target.** Name the specific declaration being erased — the one written in the declaration ledger, not a kind of act.
2. **Check it is still pending.** Only a declaration not yet honoured can be erased. An already-performed act is out of scope, and attempting it is reported.
3. **Erase it.** Remove it from the pending set and mark its ledger outcome `erased`, with the span at which the erasure fired.
4. **Assert non-return.** Confirm the erased declaration does not reappear in any later span pending set, in any form — same kind, same magnitude, or rescheduled. This assertion runs for the remainder of the contest, not just the next span.
5. **Assert permanence of subtraction.** Confirm nothing was added to compensate: the opponent output is smaller by exactly this act.
6. **Emit the erasure record** — target declaration, span, and the non-return and non-compensation checks with their spans of coverage.

## What the task is not

Not the making of declarations, and not the interception of acts already resolving.

## Chain position

← requiresTask — [cancellation_goal](../_goal/cancellation_goal.md)
→ requiresKnowledge — [cancellation_knowledge](../_knowledge/cancellation_knowledge.md)
