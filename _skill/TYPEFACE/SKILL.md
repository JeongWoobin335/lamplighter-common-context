---
name: TYPEFACE
description: Treat a text component as a load-bearing part rather than a decoration - classify it through the general material obligation axes without exemption and stop if it is refused on terms, then build and name a versioned required character set enumerated from numeric output, interface strings and displayed content, test coverage glyph by glyph and list misses as characters rather than a percentage, force an explicit replace-restrict-or-accept decision on the miss list, and record terms state and coverage state side by side. Use when a display requirement for exact values must actually be satisfiable, when a component is being chosen on appearance alone, or when a character set has changed. Reports unbounded-character-set and records coverage as checked-against-a-subset rather than stating a subset result as a general one, and marks prior results stale when the set version changes; does not settle whether coverage is its own identity and does not reimplement the obligation classification it invokes.
---

# Typeface

Use this skill to handle the text component as **a part, not a decoration** — subject to every material obligation, plus one condition images do not carry: it must be able to render what it will be asked to render. The deliverable is a record holding terms state and coverage state side by side, since neither implies the other.

## When to use

- A requirement to display exact values must actually be satisfiable down to the glyph.
- A component is being selected on appearance alone.
- The set of characters the product displays has changed.

## Procedure

1. **Classify as material first** on the general obligation axes, unmodified. Refused on terms then stop — coverage on unusable material is wasted work.
2. **Build and name the required character set**, enumerated from numeric output, interface strings and displayed content. Give it an id and a version.
3. **Test glyph by glyph**: emit `set_id, tested, covered, misses[]`. List misses as characters, never as a percentage.
4. **Force an explicit decision** on the miss list — replace, restrict, or accept-with-consequence — with a reason. An empty decision field is a defect, not a default.
5. **Bind the result to the set version**; mark prior results stale when the set changes.
6. **Record both properties side by side.**

## Stop rule

Content open-ended so the set cannot be closed then report `unbounded character set` and record coverage as `checked against subset S only`. Stating a subset result as a general one is the failure this check exists to prevent.

## Why coverage is a relation

Coverage holds between a component and a specific set, never of the component alone. A coverage result without the set it was measured against is not a result.

## Left open

Whether the coverage condition is its own identity is held open upstream and is not settled here.

## Boundary

Not the obligation classification itself, which this invokes. Not a style choice.

## Derivation

[TYPEFACE](../../_identity/TYPEFACE.md) → [typeface_goal](../../_goal/typeface_goal.md) → [typeface_task](../../_task/typeface_task.md) → [typeface_knowledge](../../_knowledge/typeface_knowledge.md) → [typeface_method](../../_method/typeface_method.md) → TYPEFACE (this skill).
