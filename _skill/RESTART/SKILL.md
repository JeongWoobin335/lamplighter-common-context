---
name: RESTART
description: Return a failed attempt to its opening state totally and freely, and show both - take the recorded opening state rather than a reconstruction, restore field by field over the state field list, emit a residue comparison table naming any field that differs, then enumerate every surface where a price could be charged - currency, time, attempt counters, rate limits - and record a zero or an absence beside each. Use when attempts must be comparable as the same problem so that learning is possible, when something may be carrying between attempts, or when a retry cost is being introduced. Reports no-recorded-opening-state, residue-at-field-F or unenumerated-cost-surface and stops rather than assuming a clean return, and records the return as a classified cycle edge rather than a forward step; does not decide that a loss occurred and does not undo individual acts.
---

# Restart

Use this skill to return a lost attempt to the **opening state, totally and freely**. The deliverable is two tables — a residue comparison and a cost-surface enumeration — because both properties are negative claims, and a negative claim is only as strong as the enumeration behind it.

## When to use

- Attempts must be comparable as the same problem, so that differences between them are differences between plans.
- Something may be carrying from one attempt into the next.
- A retry cost — a currency, a wait, a cap — is being introduced.

## Procedure

1. **Take the recorded opening state** from the closed unit record.
2. **Restore field by field** over the state field list.
3. **Residue check**: compare restored against recorded, emit the table, report `residue at field F` on any difference.
4. **Cost-surface check**: enumerate currency, time, attempt counters, rate limits; record a zero or an absence beside each.
5. **Confirm the discard**: lost-attempt values may be readable as a record but must not be reachable by the new attempt. Record which they are.

## Stop rules

- No recorded opening state then `no recorded opening state` — a reconstruction cannot support totality.
- Any field differs then `residue at field F`.
- A surface with no entry then `unenumerated cost surface`. Not assumed free.

## Note on the cycle

The return is recorded as a classified cycle edge with its target named, not as a step following the terminator in sequence.

## Boundary

Not the loss decision. Not act-level undo — what cannot be taken back stays taken back; the recovery is at contest scale.

## Derivation

[RESTART](../../_identity/RESTART.md) → [restart_goal](../../_goal/restart_goal.md) → [restart_task](../../_task/restart_task.md) → [restart_knowledge](../../_knowledge/restart_knowledge.md) → [restart_method](../../_method/restart_method.md) → RESTART (this skill).
