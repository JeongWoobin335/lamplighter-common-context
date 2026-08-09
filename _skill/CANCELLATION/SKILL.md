---
name: CANCELLATION
description: Erase a pending declaration so that it is gone rather than deferred, and prove it - address the target by ledger id rather than by kind, confirm it is still pending, remove it and mark the ledger, then open a non-return watch that runs to the contest close comparing every later pending set against the erased entry, plus a compensation watch confirming nothing was added to restore the lost output, and report each watch actual span coverage. Use when an answer to a declared act must permanently subtract from what an opponent will ever do, when a supposed cancellation may really be a long postponement, or when an exception set is at risk of growing past one member. Reports deferred-not-erased-at-span-N or compensated-erasure, records the check as vacuously-satisfied where the system has no reschedule mechanism at all, and stops on a target that is not pending; does not make declarations and does not intercept acts already resolving.
---

# Cancellation

Use this skill to **erase** a pending declaration — gone, not postponed — and to show it stayed gone. The deliverable is an erasure record whose value lies in its two watches, because checked only locally, an erasure and a long deferral look exactly alike.

## When to use

- Answering a declared act should permanently reduce what the opponent will ever do.
- A cancellation may really be a postponement.
- An exception set is at risk of growing past its single member.

## Procedure

1. **Address by ledger id**: `declaration_id, kind, magnitude, due_span`. Never by kind alone — erasing a kind is a rule change.
2. **Check pending.** Already performed then report `not pending` and stop.
3. **Erase** — remove from the pending set; write `erased` and `erased_at_span`.
4. **Non-return watch** over every remaining span: compare the pending set against the erased entry on kind, magnitude and due span.
5. **Compensation watch**: pending-set size before and after; no entry added that restores the lost output.
6. **Close both watches** at the contest end and report their actual coverage. One span of coverage is reported as one span, not as a clean result.

## Stop rules

- Matching entry reappears then `deferred, not erased at span N`, with both entries.
- Compensating entry appears then `compensated erasure` — the subtraction was local, not permanent.

## Vacuity note

Where no reschedule mechanism exists at all, record the non-return check as `vacuously satisfied`, not as a pass. The claim only carries information where deferral was possible.

## Boundary

Not declaration-making. Not interception of a resolving act. Not a general effect-removal facility — an open exception set ends the bindingness declarations depend on.

## Derivation

[CANCELLATION](../../_identity/CANCELLATION.md) → [cancellation_goal](../../_goal/cancellation_goal.md) → [cancellation_task](../../_task/cancellation_task.md) → [cancellation_knowledge](../../_knowledge/cancellation_knowledge.md) → [cancellation_method](../../_method/cancellation_method.md) → CANCELLATION (this skill).
