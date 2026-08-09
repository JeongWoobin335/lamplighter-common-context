# Method — the budget ledger

*Derived by reading [`_knowledge/capacity_knowledge.md`](../_knowledge/capacity_knowledge.md).*

## How that knowledge is applied

The method keeps a ledger per span, because each of the three properties is checked against a line in it.

1. **Open the ledger at span entry** with one line: `restored = N`, where N is the fixed number. Assert the restore site is reached exactly once this span.
2. **One line per act**: `act, cost, remainder_after`. Before writing, check `cost <= remainder_before`; on failure write `refused, cost, remainder_unchanged`.
3. **Assert the unit** once per ledger: costs and amount share a unit.
4. **Close the ledger at the boundary** with one line: `discarded = R`, where R is the remainder. This line must be written even when R is zero.
5. **Check the three properties against the ledger:**
   - fixed — the `restored` line equals N in every span ledger;
   - spendable — the remainder is monotonically non-increasing across act lines;
   - non-accumulating — the next span `restored` line equals N regardless of the previous `discarded` line.
6. **Emit the ledger.** The ledger is the deliverable; the properties are read off it, not asserted beside it.

## Failure rule

A missing `discarded` line means non-accumulation was not checked this span. Report `unchecked discard` — do not infer it from the next restore.

## Chain position

← appliedThrough — [capacity_knowledge](../_knowledge/capacity_knowledge.md)
→ developsSkill — [CAPACITY](../_skill/CAPACITY/SKILL.md)
