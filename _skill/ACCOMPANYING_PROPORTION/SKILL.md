---
name: ACCOMPANYING_PROPORTION
description: Admit a proportional rendering beside the exact value it depicts and refuse it in place of one - write the stated-value list first, sweep one still instant of the built screen for every bar, fill, gauge or length, and open a ledger row per proportion answering what it depicts, whether that numeral is present, and whether it is legible, at the same moment; admitted needs all three, either no is a substitution, and a rendering pointing at no stated value is unanchored. Use when building or reviewing a screen that carries both figures and counted values, when a bar is proposed for a life total, or when someone argues bars should be banned outright. Repairs a substitution by restoring the numeral beside the proportion rather than by deleting the proportion, holds the number right and the picture wrong when the two disagree, and reports a value edited to suit its display as its own defect; a stated value carrying no proportion produces no row, because this is a permission and never an obligation. Does not decide which values must be on screen and does not judge figures or icons, which carry identity rather than magnitude.
---

# Accompanying proportion

Use this skill to settle one question about a screen, one rendering at a time: **is this proportion standing BESIDE the number, or INSTEAD of it?** A bar drawn alongside an exact life total takes nothing away from the count and adds a reading the count is slow at — how close this is to over, seen without arithmetic. What is forbidden is the substitution, not the bar. The deliverable is a co-presence ledger.

## When to use

- A screen is being built or reviewed that carries both drawn figures and counted values.
- A bar, fill or gauge is proposed for life, a lingering count, capacity or any other stated value.
- Someone proposes banning bars outright, or proposes a bar with the numeral removed "for cleanliness".

## Procedure

1. **Write the stated-value list first** — each side's life, the guard standing, each lingering effect and its remaining count, the capacity left this turn, the announced act's value and its distance in turns, each action's value and cost. Nothing may be depicted that is not on this list.
2. **Sweep one still instant of the built screen** — as rendered, never as designed — and open one row per proportional rendering: `proportion_id, depicts, value_present, value_legible, verdict`.
3. **`depicts`** — resolve it against the list from step 1. Nothing on the list matches, verdict is `unanchored` and the row asks nothing further.
4. **`value_present`** — yes only if the exact numeral is on screen simultaneously with the proportion. Behind a toggle, a hover, a scroll or a second screen is `no`: a count interrupted to go and look is a count restarted.
5. **`value_legible`** — a separate answer, never folded into presence. Size, occlusion, contrast, and whether the face in use actually draws the character asked of it.
6. **Verdict** — `admitted` when `depicts` resolves and both answers are yes; `substitution` when `depicts` resolves and either is no; `unanchored` per step 3.
7. **Agreement check on every `admitted` row** — read the proportion, read the number, compare. On disagreement the number stands: record `picture_corrected` and change the rendering.
8. **Emit the ledger.**

## Stop rule

Any `substitution`, `unanchored`, or `value_adjusted_to_display` row then report it and stop. The named repair for a substitution is the **restored numeral beside the proportion**; `repaired_by_removal` also ends the violation but is the second choice, because it discards a reading that cost nothing. A value edited to make its display look right is a defect in its own name — adjusting a value to suit a display is how a game stops meaning what its rules say.

## Honest state

A stated value carrying no proportion at all produces **no row and no defect**. The ledger lists proportions, not values. This is a permission, never an obligation.

## Boundary

Not the requirement fixing *which* values must be on screen. Not a hunt for bars to remove. Not the judging of figures, opponents or action icons — those carry identity rather than magnitude and answer to a different clause of the corpus.

## Derivation

[ACCOMPANYING_PROPORTION](../../_identity/ACCOMPANYING_PROPORTION.md) → [accompanying_proportion_goal](../../_goal/accompanying_proportion_goal.md) → [accompanying_proportion_task](../../_task/accompanying_proportion_task.md) → [accompanying_proportion_knowledge](../../_knowledge/accompanying_proportion_knowledge.md) → [accompanying_proportion_method](../../_method/accompanying_proportion_method.md) → ACCOMPANYING_PROPORTION (this skill).
