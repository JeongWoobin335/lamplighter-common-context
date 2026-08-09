---
identity: CAPACITY
finalIdentityNAME: Capacity
normalizedName: capacity
stage3SequenceOrder: 7
stage3SequenceID: S3-capacity
derivedFromStage3: "[S3-capacity](../_artifact/stage3_knowledge_chain_ordering_artifact.md#s3-capacity)"
derivedFromStage2: "[S2-capacity](../_artifact/stage2_identity_fragmentation_artifact.md#c1-output-set-keep--split--merge-survivors)"
derivedFromStage1: "[C-05 / SP-U01-06](../_artifact/20260808_071951_stage1_source_linked_identity_extraction_artifact.md#c0-roster-keep--manual)"
fragmentedFrom: none
collapsedFrom: none
sequencePreviousIdentity: "[RESOLUTION_ORDER](../_artifact/stage3_knowledge_chain_ordering_artifact.md#s3-resolution_order)"
sequenceNextIdentity: "[HARM](../_artifact/stage3_knowledge_chain_ordering_artifact.md#s3-harm)"
---

# Capacity

## What it IS

**Capacity** is the fixed amount spent each span, returning to the same amount and never accumulating. Three properties make it one concept: it is **fixed** (the same number each span), **spendable** (it decreases as acts are taken), and **non-accumulating** (what is unspent does not carry). Stage 1 records that the corpus names it twice; both names denote this one thing, grouped as one candidate rather than recorded twice.

## What it is NOT

- Not a resource pool that grows. Non-accumulation is part of the identity, not a balance choice.
- Not the span that scopes it. The span is a stretch of time; this is a quantity within it.
- Not a cost. A cost belongs to an act; this is the budget the costs are drawn against.

## Identity / entity boundary

The identity is the budget quantity — one meaning, one owner file. Its entities are per-span amounts: the value at span entry, the sequence of decrements, and the remainder discarded at the boundary.

## Role on the chain

A leaf on the forward backbone. Its position is fixed above by the span that scopes it and left free below, because the route onward to delivered harm would have had to pass through a ManualReviewSet record excluded from the ordered set; that edge was HardRejected as H-03 rather than forced.

## Provenance

- Stage 1: [C-05 "Capacity" · SP-U01-06](../_artifact/20260808_071951_stage1_source_linked_identity_extraction_artifact.md#c0-roster-keep--manual)
- Stage 2: [S2-capacity · KEEP/KEEP](../_artifact/stage2_identity_fragmentation_artifact.md#c1-output-set-keep--split--merge-survivors) — fragmentedFrom none, collapsedFrom none
- Stage 3: [S3-capacity · SequenceOrder 7](../_artifact/stage3_knowledge_chain_ordering_artifact.md#s3-capacity)

## Chain position

→ definesGoal — [capacity_goal](../_goal/capacity_goal.md)
