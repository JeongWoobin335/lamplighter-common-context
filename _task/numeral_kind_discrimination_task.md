# Task — fix one convention of place and rendering, hold every control to it, and refuse the word

*Derived by reading [`_goal/numeral_kind_discrimination_goal.md`](../_goal/numeral_kind_discrimination_goal.md).*

## What action the goal requires

1. **Fix the positional convention first, before any control is drawn.** Settle once, for the whole
   screen, which place on a control carries what the act **delivers** and which place carries what it
   **costs** — and hold that assignment identical on every control. A convention settled per control,
   or read off after the controls are drawn, is not a convention; it is a description of what
   happened to be done.
2. **Fix the rendering difference in the same act.** The two kinds must also differ in how they are
   drawn — the drawn difference is settled once, alongside the places, and held. Position and
   rendering are the two carriers the goal permits, and both are to be spent here, so that a control
   still tells its kinds apart when only one of them survives a redraw.
3. **Apply both to every control that carries two numerals.** Every such control uses the same place
   for the delivered quantity and the same place for the cost, with the same drawn difference between
   them. A control that carries only one numeral still stands the numeral it has in that numeral's own
   place under the convention — it does not slide the cost into the empty place because the place is
   free.
4. **Refuse any word that says which numeral is which**, on the control or beside it — no label, no
   heading, no legend, no tooltip. The refusal is recorded with its reason: a word would satisfy the
   reader while leaving the requirement unmet, so admitting it closes the only route that could still
   be a repair. A control that needs the word has failed and is to be moved or restyled, not annotated.
5. **Leave the empty place empty.** Where a control's act delivers no quantity of its own, the
   delivered place is occupied by nothing drawn — no numeral, no `0`, no dash standing in for one. It
   is an absence of a value, not a value of zero, and it has an address only because step 1 gave it
   one.
6. **Run the check on each control, and let it come back no.** For every control, ask the one
   inspectable question: *is the kind of each numeral recoverable, without a word, from position and
   rendering alone?* The failure to look for has a shape — two exact numerals set at identical size
   and weight with no positional convention between them — and it is found by looking for that shape,
   not by judging whether the control looks clear. A control whose numerals are both read perfectly
   can still fail here.
7. **Repair only by moving or restyling a numeral.** A failing control is fixed by putting a numeral
   in its conventional place or by restoring the drawn difference. Removing a mark is not a repair —
   it causes a different failure — and adding a word is refused by step 4.
8. **Emit the numeral-kind record**: for each control, which numerals it carries, the place each
   stands in, how each is drawn, whether the delivered place is empty, and the result of step 6's
   check — as the record that kind was carried by position and rendering rather than asserted.

## What the task is not

Not the deciding of **which** marks earn a place on a control — that arrives already settled from
`ACTION_BAND`, and both numerals survive it equally. Not the deciding of **what** the two quantities
are: `HARM`, `GUARD` and the restoring act own what is delivered, `CAPACITY` owns the budget a cost
is drawn against. Not the deciding of **whose** a value is — that is `SCENE`, at region grain, and a
screen can place every value with its owner while every numeral in the band stays indistinguishable
in kind. Not the question of whether an inexact rendering may stand beside an exact one — that is
`ACCOMPANYING_PROPORTION`; here both numerals are exact. And not legibility: coverage, digit shapes
and face choice are settled elsewhere and cannot repair a control that fails this task.

## Chain position

← requiresTask — [numeral_kind_discrimination_goal](../_goal/numeral_kind_discrimination_goal.md)
→ requiresKnowledge — [numeral_kind_discrimination_knowledge](../_knowledge/numeral_kind_discrimination_knowledge.md)
