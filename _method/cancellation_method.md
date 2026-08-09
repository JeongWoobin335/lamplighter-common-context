# Method — the erasure record with a contest-long non-return check

*Derived by reading [`_knowledge/cancellation_knowledge.md`](../_knowledge/cancellation_knowledge.md).*

## How that knowledge is applied

1. **Address the target by ledger id**, not by kind. Record `declaration_id, kind, magnitude, due_span`.
2. **Check pending.** Confirm the declaration is in the pending set and not yet honoured. If it has already been performed, report `not pending` and stop.
3. **Erase** — remove from the pending set, write `erased` with `erased_at_span` into the declaration ledger.
4. **Open the non-return watch.** For every remaining span in the contest, compare the pending set against the erased entry on kind, magnitude and due span. Record the watch as covering spans `erased_at_span + 1` through the contest close.
5. **Open the compensation watch.** Record the opponent pending-set size before and after; confirm no entry was added in the same span that would restore the lost output.
6. **Close both watches at the contest end** and emit their coverage explicitly. A watch that ran for one span is reported as covering one span, not as a clean result.
7. **Emit the erasure record.**

## Failure rules

- A matching entry reappears then report `deferred, not erased at span N` with both entries.
- A compensating entry appears then report `compensated erasure` — the subtraction was local, not permanent.

## Note on vacuity

If the system has no reschedule mechanism at all, the non-return check is recorded as `vacuously satisfied` rather than as a pass. The distinction matters: the erasure claim carries information only where deferral was possible.

## Chain position

← appliedThrough — [cancellation_knowledge](../_knowledge/cancellation_knowledge.md)
→ developsSkill — [CANCELLATION](../_skill/CANCELLATION/SKILL.md)
