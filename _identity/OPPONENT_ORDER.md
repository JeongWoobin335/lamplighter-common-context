---
identity: OPPONENT_ORDER
finalIdentityNAME: Opponent order
normalizedName: opponent_order
stage3SequenceOrder: 12
stage3SequenceID: S3-opponent_order
derivedFromStage3: "[S3-opponent_order](../_artifact/stage3_knowledge_chain_ordering_artifact.md#s3-opponent_order)"
derivedFromStage2: "[S2-opponent_order](../_artifact/stage2_identity_fragmentation_artifact.md#c1-output-set-keep--split--merge-survivors)"
derivedFromStage1: "[C-13 / SP-U01-13](../_artifact/20260808_071951_stage1_source_linked_identity_extraction_artifact.md#c0-roster-keep--manual)"
fragmentedFrom: none
collapsedFrom: none
sequencePreviousIdentity: "[LIFE](../_artifact/stage3_knowledge_chain_ordering_artifact.md#s3-life)"
sequenceNextIdentity: "[ANNOUNCEMENT](../_artifact/stage3_knowledge_chain_ordering_artifact.md#s3-announcement)"
---

# Opponent order

## What it IS

**Opponent order** is the fixed sequence the other side walks, returning to its beginning when exhausted, and **unchanged by what the player did**. It is also what opponents differ by: the corpus says the three opponents are each hard along a different axis rather than by holding more or striking harder, and the sequence is where that difference lives.

Its identity is *independence*: the sequence is a property of the opponent, not a response to the player.

## What it is NOT

- Not the opponent. The other-side role and the named actors are held at MANUAL upstream; this identity is the sequence, not the entity that walks it.
- Not a reactive policy, an AI, or a difficulty curve. Nothing about the player state enters it.
- Not the declaration drawn from it. The declaration is a separate identity that reads this sequence.

## Identity / entity boundary

The identity is the fixed walked sequence — one meaning, one owner file. Its entities are individual sequences: an ordered list of acts and a cursor that advances and wraps.

## Role on the chain

Scoped by the closed unit above it, and it determines which act is declared below it. Its self-referring repetition — returned to unchanged — was HardRejected as a SelfLoop (H-01) rather than carried as an edge, which left its position free between those two bounds; the Stage-2 C1 row-index tie-break settled it here.

## Provenance

- Stage 1: [C-13 "Opponent order" · SP-U01-13](../_artifact/20260808_071951_stage1_source_linked_identity_extraction_artifact.md#c0-roster-keep--manual)
- Stage 2: [S2-opponent_order · KEEP/KEEP](../_artifact/stage2_identity_fragmentation_artifact.md#c1-output-set-keep--split--merge-survivors) — fragmentedFrom none, collapsedFrom none
- Stage 3: [S3-opponent_order · SequenceOrder 12](../_artifact/stage3_knowledge_chain_ordering_artifact.md#s3-opponent_order)

## Chain position

→ definesGoal — [opponent_order_goal](../_goal/opponent_order_goal.md)
