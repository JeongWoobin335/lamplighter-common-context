# Method — the band inventory and its six checks

*Derived by reading [`_knowledge/action_band_knowledge.md`](../_knowledge/action_band_knowledge.md).*

## How that knowledge is applied

1. **Write the inventory before drawing anything.** Five rows, one per action, each `position, action, shape, delivered, cost`. `position` is an integer 1–5 and is settled here, once. `delivered` and `cost` are copied from the action table, never chosen; `delivered` is empty for an act that delivers no quantity of its own.

2. **Check M1 — a shape, its numerals, and no word.** For each entry, count and name the marks on the control. Admitted: the identifying shape, the numeral for what the act delivers, and the cost numeral — and for an act that delivers no quantity of its own, the shape and the cost alone. A word of any kind — a name, an effect line, a hover text carrying either — is a defect against that entry, and so is any further mark. Applying `## Stop rule` below, a defect here is not styled away.

3. **Check M2 — pairwise distinguishability.** Take all 10 pairs of the five shapes and record, for each, whether the two are tellable apart **at the size drawn on screen**. Record the size used. A pair judged at any other size has not been checked.

4. **Check M3 — no magnitude in the drawing.** Compare the entries' drawn extents and weights. Any entry drawn larger, heavier or brighter than another is a defect, whatever it costs or does. Difference of *form* passes; difference of *amount* does not. This is the check that keeps M2 from being satisfied the wrong way.

5. **Check M4 — one region.** Confirm the five sit inside one band along the bottom, not five bordered containers. The test is enclosure: one region containing five entries passes; five regions each containing one entry fails, however neatly they are aligned.

6. **Check M5 — cost exactness and simultaneity.** Each cost matches the action table exactly and is a numeral. Confirm it is legible in the same look that identifies the shape — a cost the player must go and find is an interrupted count.

7. **Check M6 — position stability.** Record the five positions once, then compare them at the opening of every battle of a playthrough. Any difference between two battles is a defect, not a variation.

8. **Record where the learning happens.** Write the place the player learns what an action does. If the corpus names none, write `learning place — not settled by the corpus` and stop there. Do not invent a tutorial to close the line, and do not close it by putting the explanation back on the band.

9. **Emit the inventory with its check results** — the five rows, M1–M6 with their outcomes, and the learning-place line in whichever of its two states it stands.

## Stop rule

A defect at M1, M4 or M6 is reported and stops the build. The reflex fix for each is the one that undoes the identity: a shape people confuse gets a label, five entries that look loose get boxed, an order that reads awkwardly gets rearranged. Adding the word back reinstates exactly the cost the band exists to remove, so the repair is a better shape, a wider region, or an order settled once — never a returned word.

## Note

`learning place — not settled by the corpus` is an honest state, distinct from a defect. It records a gap in the corpus, not a fault in the band, and it is carried forward rather than resolved here.

## Chain position

← appliedThrough — [action_band_knowledge](../_knowledge/action_band_knowledge.md)
→ developsSkill — [ACTION_BAND](../_skill/ACTION_BAND/SKILL.md)
