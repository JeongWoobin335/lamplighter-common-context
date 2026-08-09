---
name: SCENE
description: Build and check a screen as one inhabited place rather than a partitioned form - write the region map first from the scene itself and never from the value list (ground, dark, left stand, right stand, each side's readout corner, the full-width announcement band, the bottom action band), record for each region what marks it without a border, then write one placement line per displayed value carrying its owner and whether ownership is carried by position or by a label, reject every label-carried and every wrong-owner placement, and run the panel, beside and empty-region checks. Use when laying out a game screen, when a per-side bordered box or a container beside the scene is being proposed, or when a screen that shows every correct value still reads as a form. Reports a form, container_beside or place_lost defect and stops rather than softening the border, and passes a scene map that is internally correct over an incomplete value list; does not decide which values must be shown and does not decide what a picture or a numeral may assert.
---

# Scene

Use this skill to hold a screen as **one place before it is a display**. There is ground the figures
stand on and a dark behind them the lamp does not reach; the lamplighter stands at the left and
whichever opponent is being fought stands opposite at the right, facing each other. The values sit
**on** that scene rather than in containers beside it. The deliverable is a **scene map** — regions,
placements, and three verdicts — because the thing that fails here fails invisibly: every value can
be present, exact and legible while the place has become a form.

## When to use

- A game screen is being laid out and the regions have not yet been fixed.
- A per-side bordered box, a framed readout, or a panel beside the scene is being proposed.
- A screen shows every correct value and still reads as a form rather than a situation.

## Procedure

1. **Region map first**, read off the scene and never off the value list. One line per region:
   `region, owner, found_by, bordered`. Regions: `ground`, `dark`, `left_stand`, `right_stand`,
   `left_corner`, `right_corner`, `announcement_band` (full scene width, between the figures and the
   action band), `action_band` (along the bottom). `owner` ∈ {`player`, `opponent`, `contest`}.
   `found_by` names what marks the region without a border — the figure standing in it, or what it
   lies between. Every `bordered` starts `no`.
2. **Take each value's owner as given.** A value arriving without a settled owner is reported back
   unplaced, not assigned one here.
3. **One placement line per displayed value**: `value, owner, region, carried_by`, with
   `carried_by` ∈ {`position`, `label`}.
4. **Reject `carried_by: label`.** If it needs a label to say whose it is, it has not been placed.
5. **Reject a region owner that differs from the value's owner** — a comparison of two fields, not a
   judgement of the look.
6. **Panel check** — any bordered region separating a side's readout from the ground is a `form`
   defect.
7. **Beside check** — any placement outside the scene's own extent is a `container_beside` defect.
8. **Empty-region check** — every region survives placement, including one that received nothing; a
   region deleted for being empty is a `place_lost` defect.
9. **Emit the scene map**: region lines, placement lines, three verdicts.

## Stop rule

Any `form`, `container_beside` or `place_lost` defect: report it and stop. Do not resolve a `form`
defect by softening the border — a faint box is a box. A bordered box relocates the binding of
value-to-owner from position to enclosure, and once enclosure carries it, position means nothing and
the scene is gone with every value still on screen.

## Honest pass

A scene map that is internally correct over an **incomplete** value list passes. Whether the right
values were supplied is a different check, and answering it here would be this skill answering a
question it cannot see.

## Boundary

Not which values must be shown, and not their exactness. Not what a picture or a numeral may assert.
Not the drawing of the figures, the material they came from, or the face the numerals are set in.
Only where each thing stands.

## Derivation

[SCENE](../../_identity/SCENE.md) → [scene_goal](../../_goal/scene_goal.md) → [scene_task](../../_task/scene_task.md) → [scene_knowledge](../../_knowledge/scene_knowledge.md) → [scene_method](../../_method/scene_method.md) → SCENE (this skill).
