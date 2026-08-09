---
name: ORIGIN_OF_VISUAL_MATERIAL
description: Capture where each piece of material came from at the only moment anyone knows - enumerate every intake and gate each one, hold an origin register outside the material where re-encoding cannot reach it, write the row before the material becomes usable with class made, received or generated plus take-time detail and a timestamp, write an explicit unknown with its reason where intake was missed, and correct only by a superseding timestamped row that leaves the original visible. Use when material is entering a project and its provenance will be needed later, when an asset collection has rows nobody can account for, or when someone proposes deriving origin by inspecting files. Refuses to infer a class from the material itself, since a made image and an identical received one are byte-identical, and reports unknowns as a standing count rather than a backlog to be resolved by inference; does not derive usage obligations and does not decide whether material may be used.
---

# Origin Of Visual Material

Use this skill to record **where material came from, at the moment it arrives** — made, received or generated. The deliverable is an origin register held outside the material, because origin is a fact about an event and nothing in the bytes carries it.

## When to use

- Material is entering a project and its provenance will be needed later.
- A collection has assets nobody can account for.
- Someone proposes recovering origins by inspecting the files.

## Procedure

1. **Enumerate the intakes** and gate each. An ungated intake is recorded as an unknown source and reported.
2. **Hold the register outside the material**, keyed by a stable reference.
3. **At each gate, write the row before the material is usable**: `reference, class, take_time, known_detail`. Usable-then-recorded is how unknowns are made.
4. **Class is one of three.** Anything else is `unknown` with a reason — never a fourth class invented at the counter.
5. **Freeze the row.** Corrections come as superseding rows with their own timestamp and reason; the original stays visible.
6. **Report unknowns as a standing count** — the number that tells a reader how much of the register is knowledge.

## Refusal rule

Never infer a class from the material. A made image and a received one can be byte-identical; an inferred class is a fabricated record in the shape of a real one.

## Boundary

Not the obligations that follow from the class. Not the decision to use. Not a licence, a format or a checksum.

## Derivation

[ORIGIN_OF_VISUAL_MATERIAL](../../_identity/ORIGIN_OF_VISUAL_MATERIAL.md) → [origin_of_visual_material_goal](../../_goal/origin_of_visual_material_goal.md) → [origin_of_visual_material_task](../../_task/origin_of_visual_material_task.md) → [origin_of_visual_material_knowledge](../../_knowledge/origin_of_visual_material_knowledge.md) → [origin_of_visual_material_method](../../_method/origin_of_visual_material_method.md) → ORIGIN_OF_VISUAL_MATERIAL (this skill).
