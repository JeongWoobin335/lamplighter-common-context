# Method — the region map, the placement lines, and the two refusals

*Derived by reading [`_knowledge/scene_knowledge.md`](../_knowledge/scene_knowledge.md).*

## How that knowledge is applied

1. **Write the region map before any value is named.** One line per region:
   `region, owner, found_by, bordered`. The regions are read off the scene, never off the value list:
   `ground` · `dark` · `left_stand` · `right_stand` · `left_corner` · `right_corner`
   · `announcement_band` · `action_band`. `owner` ∈ {`player`, `opponent`, `contest`}.
   `found_by` records what marks the region without a border — the figure standing in it, or what it
   lies between. Every `bordered` field is written `no` at this step.
2. **Take the owner of every value as given.** Ownership is an input to this method, not an output of
   it. A value arriving without a settled owner is not placed; it is reported back unplaced.
3. **Write one placement line per displayed value**: `value, owner, region, carried_by`, where
   `carried_by` ∈ {`position`, `label`}.
4. **Reject every line whose `carried_by` is `label`.** If the thing needs a label to say whose it
   is, it has not been placed — the label is enclosure doing position's job at a distance.
5. **Reject every line whose region owner differs from the value's owner.** A legible value in the
   wrong side's region is misplaced, and the check is a comparison of two fields, not a judgement.
6. **Run the panel check.** Any region whose `bordered` field has become `yes` and which separates a
   side's readout from the ground is a `form` defect. Report it and stop. Do not resolve it by
   softening the border; a faint box is a box.
7. **Run the beside check.** Any placement whose region lies outside the scene's own extent is a
   `container_beside` defect. Report it and stop.
8. **Run the empty-region check.** Every region in the map must still be in the map after placement,
   including any that received nothing. A region deleted for being empty is a `place_lost` defect.
9. **Emit the scene map** — the region lines, the placement lines, and the three check verdicts.

## Note

This method never asks whether the right values were supplied. A scene map that is internally
correct over an incomplete value list is a **passing** scene map; the missing value is a defect of a
different check, and reporting it here would be this method answering a question it cannot see.

## Chain position

← appliedThrough — [scene_knowledge](../_knowledge/scene_knowledge.md)
→ developsSkill — [SCENE](../_skill/SCENE/SKILL.md)
