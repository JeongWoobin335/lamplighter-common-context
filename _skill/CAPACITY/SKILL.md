---
name: CAPACITY
description: Keep a per-span budget fixed, spendable and non-accumulating by running it as a ledger - open each span with an unconditional restore line, write one line per act with its cost and the remainder after, refuse and record any act whose cost exceeds the remainder, close the span with an explicit discard line even when the remainder is zero, and read the three properties off the ledger rather than asserting them. Use when spans must stay comparable as peers, when unspent amounts might be carrying over, or when a budget needs to be displayed as exact numbers and checked after the fact. Reports unchecked-discard rather than inferring non-accumulation from the next restore; does not assign costs to acts and does not settle anything at the boundary beyond the discard.
---

# Capacity

Use this skill to hold a **per-span budget** that is the same number every span, is drawn down by acts, and never carries its remainder forward. The deliverable is a span ledger — the artifact the three properties are checked against, since non-accumulation is a negative claim and a negative claim needs a record of what was dropped.

## When to use

- Spans must remain peers so that differences in outcome are differences in choices.
- An unspent amount may be leaking across a boundary.
- A budget must be displayed as an exact number and audited later.

## Procedure

1. **Open the ledger** at span entry: `restored = N`. Assert the restore site is reached exactly once.
2. **One line per act**: `act, cost, remainder_after`, after checking `cost <= remainder_before`. On failure: `refused, cost, remainder_unchanged`.
3. **Assert the unit** once per ledger — costs and amount share it.
4. **Close the ledger** at the boundary: `discarded = R`. Write it even when R is zero.
5. **Check the three properties** off the ledger — fixed, spendable (non-increasing), non-accumulating.

## Stop rule

Missing `discarded` line then report `unchecked discard`. Do not infer non-accumulation from the next restore; that is the claim, not the evidence.

## Boundary

Not cost assignment. Not the span itself. Not boundary settlement beyond the discard.

## Derivation

[CAPACITY](../../_identity/CAPACITY.md) → [capacity_goal](../../_goal/capacity_goal.md) → [capacity_task](../../_task/capacity_task.md) → [capacity_knowledge](../../_knowledge/capacity_knowledge.md) → [capacity_method](../../_method/capacity_method.md) → CAPACITY (this skill).
