# Method — the declaration ledger and the honour check

*Derived by reading [`_knowledge/announcement_knowledge.md`](../_knowledge/announcement_knowledge.md).*

## How that knowledge is applied

1. **Name the exception set once, explicitly** — a list with exactly one member, the erasure. This list is written before play and is the reference every divergence is checked against.
2. **At each span end, write one declaration line**: `declared_at_span, kind, magnitude, distance, due_at_span`, with `due_at_span` computed, not remembered.
3. **Assert exactness.** Reject any field that is a range, a qualitative word or an unresolved reference. A declaration that cannot be written exactly is not made.
4. **At each due span, write one outcome line**: `due_at_span, performed_kind, performed_magnitude, verdict`.
5. **Compare field by field.** Verdict is `honoured` on an exact match, `erased` when the exception fired and is recorded as having fired, and `violated` otherwise.
6. **Report every `violated` line.** A violation is a defect in bindingness and stops the check; it is not smoothed over by widening the exception set.
7. **Emit the ledger.** Declarations, deadlines, outcomes.

## Note

A declaration whose deadline falls outside the contest is recorded as `undelivered by close` — an honest state, distinct from both honoured and violated.

## Chain position

← appliedThrough — [announcement_knowledge](../_knowledge/announcement_knowledge.md)
→ developsSkill — [ANNOUNCEMENT](../_skill/ANNOUNCEMENT/SKILL.md)
