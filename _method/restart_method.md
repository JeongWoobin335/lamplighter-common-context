# Method — the residue check and the cost-surface check

*Derived by reading [`_knowledge/restart_knowledge.md`](../_knowledge/restart_knowledge.md).*

## How that knowledge is applied

Two enumerations do the work; the restore itself is the easy part.

1. **Take the recorded opening state** from the closed unit record. If none was recorded, report `no recorded opening state` and stop — a reconstruction cannot support the totality claim.
2. **Restore field by field** over the state field list.
3. **Residue check.** Compare restored against recorded, field by field, and emit the comparison table. Report any difference as `residue at field F`.
4. **Cost-surface check.** Enumerate every place a price could be charged — currency, time, attempt counters, rate limits — and record a zero or an absence beside each. A surface with no entry is reported as `unenumerated cost surface`, not assumed free.
5. **Confirm the discard.** The lost attempt values are readable as a record but not reachable by the new attempt. Record which of the two they are.
6. **Emit the restart record** with both tables.

## Note on the cycle

The return to the opening state is a genuine cycle in the system, and upstream it was classified as such rather than flattened onto the forward line. The method records it the same way: as a return edge with its target named, not as a step that follows the terminator in sequence.

## Chain position

← appliedThrough — [restart_knowledge](../_knowledge/restart_knowledge.md)
→ developsSkill — [RESTART](../_skill/RESTART/SKILL.md)
