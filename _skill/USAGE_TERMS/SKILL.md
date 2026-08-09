---
name: USAGE_TERMS
description: Classify material obligations by kind on three independent axes with refusal as the default - write the axes, their allowed positions and the usability function before classifying anything, verify axis independence by finding a case that varies one while holding another, read the origin row and refuse outright where origin is unknown, place each material on each axis with readable evidence rather than recollection, then apply the stated function and record positions, evidence and derived state as separate columns. Use when an asset collection must be safe to publish from, when licence names are being treated as if they were obligations, or when unmarked material is accumulating. Refuses to read a kind from a name alone since two sources sharing a name may carry different obligations, and treats any missing axis as terms-unknown and therefore unusable; does not record origin and does not adjudicate whether an obligation was met.
---

# Usage Terms

Use this skill to classify what a piece of material **obliges you to do** — by kind, on three axes, with **unmarked meaning unusable**. The deliverable is a terms register whose positions, evidence and derived state are separate columns, so a reader checks the derivation instead of accepting the verdict.

## When to use

- A collection must be safe to publish from.
- Licence names are being treated as if they were obligations.
- Unmarked material is accumulating and nobody has decided what that means.

## Procedure

1. **Fix the axes, their positions, and the usability function in advance.** Deriving the function per case is how refusal becomes negotiable.
2. **Check axis independence** — for each pair, a case that varies one while holding the other. No such case then the pair is one axis; report it.
3. **Read the origin row.** Unknown origin then `refused: origin unknown`, and stop for that material.
4. **Place on each axis with evidence**: `axis, position, evidence` — a reference to something readable.
5. **Apply the function** and record `usable` or `refused`, naming the axis or axes responsible.
6. **Emit the register** with positions, evidence and derived state as separate columns.

## Refusal rules

- Never read a kind from a name alone. A name is evidence for a placement, not a placement.
- Any axis without a placement then terms-unknown then unusable. Absence of terms is not absence of obligation.

## Why the default is inverted

Permission-by-default discovers missing information at publication, when it is expensive and often unfixable. Refusal-by-default surfaces it at intake, when the answer can still be obtained. The rule is a decision about *when* ignorance is discovered.

## Boundary

Not the origin record. Not adjudication, compliance verdicts or legal advice.

## Derivation

[USAGE_TERMS](../../_identity/USAGE_TERMS.md) → [usage_terms_goal](../../_goal/usage_terms_goal.md) → [usage_terms_task](../../_task/usage_terms_task.md) → [usage_terms_knowledge](../../_knowledge/usage_terms_knowledge.md) → [usage_terms_method](../../_method/usage_terms_method.md) → USAGE_TERMS (this skill).
