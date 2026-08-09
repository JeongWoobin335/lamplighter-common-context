---
name: ANNOUNCEMENT
description: Make the coming act knowable and hold the statement binding - name the exception set explicitly as a closed one-member list before play, write one declaration line per span end carrying kind, magnitude and distance as exact values with a computed rather than remembered deadline, reject any field that is a range or a qualitative word, then write one outcome line per due span and compare field by field into honoured, erased or violated. Use when a player must be able to plan against the future rather than react to it, when declared and performed behaviour are drifting apart, or when a second exception is being proposed. Reports every violated line and stops rather than widening the exception set to absorb it, and records a deadline falling past the close as undelivered-by-close rather than forcing a verdict; does not perform the declared act and does not decide when an erasure applies.
---

# Announcement

Use this skill to declare the coming act — **what it does, how much, how many spans away** — as exact values, and to hold that declaration binding with exactly one named exception. The deliverable is a declaration ledger with an outcome per deadline, because bindingness is what turns knowledge of the future into a plan worth making.

## When to use

- A player should be able to plan against what is coming rather than react to it.
- Declared and performed behaviour appear to be drifting apart.
- Someone is proposing a second exception to a binding declaration.

## Procedure

1. **Name the exception set** before play: a closed list with exactly one member.
2. **One declaration line per span end**: `declared_at_span, kind, magnitude, distance, due_at_span` — the deadline computed, never remembered.
3. **Assert exactness.** Reject ranges, qualitative words, unresolved references. What cannot be written exactly is not declared.
4. **One outcome line per due span**: `due_at_span, performed_kind, performed_magnitude, verdict`.
5. **Compare field by field** — `honoured` on exact match, `erased` when the named exception fired and was recorded, `violated` otherwise.
6. **Emit the ledger.**

## Stop rule

Any `violated` line then report it and stop. Widening the exception set to absorb it does not weaken bindingness slightly; it ends it, because the player can no longer tell which declarations are safe.

## Honest state

A deadline falling past the contest close is `undelivered by close` — distinct from both honoured and violated.

## Boundary

Not the performing of the act. Not the erasure that voids a declaration. Not a hint or a probability — exactness is definitional.

## Derivation

[ANNOUNCEMENT](../../_identity/ANNOUNCEMENT.md) → [announcement_goal](../../_goal/announcement_goal.md) → [announcement_task](../../_task/announcement_task.md) → [announcement_knowledge](../../_knowledge/announcement_knowledge.md) → [announcement_method](../../_method/announcement_method.md) → ANNOUNCEMENT (this skill).
