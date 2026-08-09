# Method — the kind assignment, the two carriers, and the six checks

*Derived by reading [`_knowledge/numeral_kind_discrimination_knowledge.md`](../_knowledge/numeral_kind_discrimination_knowledge.md).*

## How that knowledge is applied

1. **Fix the assignment before any control is drawn.** Write one convention block, once, for the
   whole screen:
   `delivered_place` · `cost_place` — two distinct addresses in the control's **form**, not in its
   contents; `delivered_render` · `cost_render` — two distinct `size, weight` pairs. All four are
   chosen here, because the corpus names no top, bottom, left, right, size or weight. Chosen once
   and held identically on every control thereafter. Nothing below may re-open this block.

2. **Write one line per numeral before checking anything**:
   `control, numeral, kind, kind_source, place, render`. `kind` ∈ {`delivered`, `cost`}.
   `kind_source` names what settled the kind **off the screen** — `HARM`, `GUARD` or the restoring
   act for `delivered`, the `CAPACITY` budget the numeral is charged against for `cost`. A numeral
   that cannot be given a source is not drawn.

3. **Write one occupancy line per control**: `control, occupancy`, where `occupancy` ∈
   {`both_filled`, `delivered_empty`}. Exactly these two states are admitted; there is no third.

4. **Check K1 — the kind arrives, it is not read off the place.** For each numeral line, read
   `kind_source`. It must name one of the four off-screen owners. A source that names the address
   the numeral sits in, the side it is drawn on, or any other field of the layout is a defect:
   position is then *assigning* kind rather than carrying it, and every check below would be asking
   the drawing to confirm its own choice.

5. **Check K2 — two kinds, and no third occupant.** Count the marks that are numerals on each
   control and match each to one of the two addresses. Admitted: two numerals, one at each address;
   or one numeral at `cost_place` with `delivered_place` empty. A numeral standing at neither
   address, a third numeral, and *anything at all* standing in a `delivered_place` recorded as empty
   — a dash, a placeholder, a bullet — are each a defect. The empty place means "delivers no
   quantity of its own" only while nothing can be sitting in it.

6. **Check K3 — the place holds when the numeral is alone.** For every `delivered_empty` control,
   measure the surviving numeral's address and compare it, field to field, against `cost_place`.
   Equality passes; any other address fails, a centred one included — a sole numeral that slides is
   a place read off contents instead of off form. Then confirm `delivered_place` carries no drawn
   `0`: the empty place is an **absence of a value**, and a zero is a value.

7. **Check K4 — the two carriers are checked apart, never together.** Two passes over the same
   built screen. (a) *Rendering flattened* — redraw every numeral at one size and one weight, then
   read each numeral's kind from its address alone. (b) *Address discarded* — lift each numeral out
   of the layout and present it at its drawn size and weight, then read its kind from those alone.
   A control passes only when **both** passes return the kinds written in step 2. A control that
   answers correctly only with both carriers present has one carrier drawn twice, not two carriers,
   and it fails the redraw that leaves only one of them standing.

8. **Check K5 — the difference reads as kind, not as amount.** Collect the drawn size and weight of
   every numeral. Within each kind there must be exactly one pair, identical on every control and
   for every value: a delivered `3` and a delivered `11` are drawn the same. Any variation inside a
   kind is a defect — it makes the drawing say *amount*. Then take a value that appears in both
   kinds — a `3` delivered and a `3` charged — and confirm the two are drawn with the two different
   pairs. Both numerals are exact and neither is more than the other, so no larger or heavier
   numeral may be readable as the greater one.

9. **Check K6 — no word carries the kind, and no mark is removed to make one.** Apply both
   flattenings of K4 **at once** — one size, one weight, addresses discarded — and try to read kind
   anyway. If kind is still recoverable, a third carrier is present: find it among the marks that
   are not the two numerals — a name, a header over a place, an effect line, hover or tooltip text,
   a legend anywhere on the screen — and report it. Deleting one of the two numerals to end a
   confusion is likewise a defect here, not a repair.

10. **State each check's failing shape before running it.** Beside each of K1–K6, write the
    observable shape on a built screen that makes it come back **no**, then run it and record the
    controls it came back no on. The thing inspected is the carrier, not the reader: "the control
    looks clear" is not an answer any of K1–K6 accepts, and a run that names no shape it was looking
    for has produced a verdict rather than a check.

11. **Record the convention, and write the open line in its state.** Copy the step-1 block into the
    record; afterwards the assignment is recovered from the record, never re-derived by looking at
    the controls. Then write `convention's teaching place — not settled by the corpus` unless the
    corpus names a place where a player learns which address and which rendering mean what. Do not
    close that line by putting a word back on a control.

12. **Emit the kind map with its check results** — the numeral lines, the occupancy lines, K1–K6
    each with its pre-registered failing shape and its outcome, the convention block, and the
    teaching-place line in whichever of its two states it stands.

## Stop rule

A defect at K3, K5 or K6 is reported and stops the build. Each has a reflex repair that undoes the
identity: the empty place gets a drawn `0`, the pair that reads as amount gets one of its numerals
taken away, the confusable pair gets a word. The zero turns an absence into a value; the removal is
a different failure, not a repair, because nothing in an exact numeral tells you what kind it is and
there is no partial recovery to fall back on; and the word is a third carrier and a *sufficient*
one — it satisfies the reader completely while dissolving the need for the other two, so the screen
ends fully understood and carrying no kind at all. The repair is a different address, a different
`size, weight` pair, or an assignment held identically — never a returned word.

## Note

`convention's teaching place — not settled by the corpus` is an honest state, distinct from a
defect. It records a gap in the corpus, not a fault in the controls, and it is carried forward
rather than resolved here. A numeral that needs a word to say what kind it is has not been placed
and its rendering has not been spent, so closing the gap with a label would trade the whole
identity for the appearance of having closed it.

## Chain position

← appliedThrough — [numeral_kind_discrimination_knowledge](../_knowledge/numeral_kind_discrimination_knowledge.md)

→ developsSkill — [NUMERAL_KIND_DISCRIMINATION](../_skill/NUMERAL_KIND_DISCRIMINATION/SKILL.md)
