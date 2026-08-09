# Method — the co-presence ledger

*Derived by reading [`_knowledge/accompanying_proportion_knowledge.md`](../_knowledge/accompanying_proportion_knowledge.md).*

## How that knowledge is applied

1. **Write the stated-value list first**, before looking at any proportion — the exact values the game states: each side's life, the guard standing, each lingering effect and its remaining count, the capacity left this turn, the announced act's value and its distance in turns, and each action's value and cost. Nothing may be depicted that is not on this list.
2. **Sweep one still instant of the built screen** and open one row per proportional rendering: `proportion_id, depicts, value_present, value_legible, verdict`. Sweep the screen as rendered, never the design intent.
3. **Answer `depicts` from the list of step 1.** If no entry on that list is what the rendering shows, the row's verdict is `unanchored` and the rest of the row is not asked — there is nothing to test against.
4. **Answer `value_present` at one instant.** Yes only if the exact numeral is on screen simultaneously with the proportion. A value behind a toggle, a hover, a scroll or another screen is `no`.
5. **Answer `value_legible` separately.** Yes only if the numeral can actually be read as rendered — size, occlusion, contrast, and the character actually drawn by the face in use. Present and legible are two answers, never one.
6. **Fix the verdict mechanically.** `admitted` when `depicts` resolves and both answers are yes; `substitution` when `depicts` resolves and either is no; `unanchored` per step 3.
7. **Run the agreement check on every `admitted` row.** Read the proportion, read the number, and compare. On disagreement the number stands: record `picture_corrected` and change the rendering. A row where the value was edited to suit the display is a defect of its own and is reported as `value_adjusted_to_display`.
8. **Report and stop on any `substitution`, `unanchored` or `value_adjusted_to_display` row.** The named repair for a substitution is the restored numeral beside the proportion; removing the proportion is recorded as `repaired_by_removal` and is the second choice, since it ends the violation by discarding a reading that cost nothing.
9. **Emit the ledger.** Proportions, what each depicts, the two answers, verdicts, repairs.

## Note

A stated value carrying no proportion at all produces **no row and no defect**. The ledger is a list of proportions, not a checklist of values, because the permission is a permission and never an obligation.

## Chain position

← appliedThrough — [accompanying_proportion_knowledge](../_knowledge/accompanying_proportion_knowledge.md)
→ developsSkill — [ACCOMPANYING_PROPORTION](../_skill/ACCOMPANYING_PROPORTION/SKILL.md)
