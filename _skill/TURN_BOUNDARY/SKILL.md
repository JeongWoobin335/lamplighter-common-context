---
name: TURN_BOUNDARY
description: Hold settlement to a single instant and prove it stayed there - enumerate every deferral channel in advance, close the span at the boundary, collect the pending set by walking that channel list rather than from memory, check each item applied-flag to catch consequences that landed off-site, settle the set in the stated order, record the firing with the channel list as evidence, and open the next span carrying only the settled state. Use when a state read mid-span must be a settled state, when timing questions need to reduce to which-boundary rather than where-in-the-span, or when an effect is suspected of landing early. Reports off-site-settlement-at-item-N or unenumerated-channel and stops rather than absorbing the exception; does not choose the order the pending set resolves in and admits no player choices.
---

# Turn Boundary

Use this skill to make **one instant the only place state settles**. The deliverable is a firing record — state before, what fired in order, state after — together with the deferral-channel list that is the evidence the site claim held, because exclusivity is a claim about absence elsewhere and absence is only shown by enumeration.

## When to use

- A state observed mid-span must be guaranteed settled.
- Timing questions should reduce to *which boundary*, never *where in the span*.
- Something looks like it is landing early.

## Procedure

1. **Enumerate the deferral channels in advance** — every way a consequence can be held between trigger and settlement. Write the list before the first firing.
2. **Close the span** at the instant; refuse further actions; record the state before.
3. **Collect the pending set by walking the channel list.** An empty channel is recorded empty, never skipped.
4. **Run the exclusivity check** on each item applied-flag.
5. **Settle in the stated order**, delegating the ordering, setting each applied-flag as it lands.
6. **Record the firing** with the walked channel list.
7. **Open the next span** carrying only the settled state.

## Stop rules

- Item already applied then report `off-site settlement at item N` and stop.
- Channel discovered mid-firing that was not on the list then report `unenumerated channel` and stop. Do not add it silently.

## Boundary

Not the span it closes. Not the ordering of the settling steps. No choices are made here.

## Derivation

[TURN_BOUNDARY](../../_identity/TURN_BOUNDARY.md) → [turn_boundary_goal](../../_goal/turn_boundary_goal.md) → [turn_boundary_task](../../_task/turn_boundary_task.md) → [turn_boundary_knowledge](../../_knowledge/turn_boundary_knowledge.md) → [turn_boundary_method](../../_method/turn_boundary_method.md) → TURN_BOUNDARY (this skill).
