---
identity: TURN
finalIdentityNAME: Turn
normalizedName: turn
stage3SequenceOrder: 4
stage3SequenceID: S3-turn
derivedFromStage3: "[S3-turn](../_artifact/stage3_knowledge_chain_ordering_artifact.md#s3-turn)"
derivedFromStage2: "[S2-turn](../_artifact/stage2_identity_fragmentation_artifact.md#c1-output-set-keep--split--merge-survivors)"
derivedFromStage1: "[C-02 / SP-U02-06](../_artifact/20260808_071951_stage1_source_linked_identity_extraction_artifact.md#c0-roster-keep--manual)"
fragmentedFrom: none
collapsedFrom: none
sequencePreviousIdentity: "[BATTLE](../_artifact/stage3_knowledge_chain_ordering_artifact.md#s3-battle)"
sequenceNextIdentity: "[TURN_BOUNDARY](../_artifact/stage3_knowledge_chain_ordering_artifact.md#s3-turn_boundary)"
---

# Turn

## What it IS

**Turn** is the interior span the closed unit contains: the stretch in which the player spends capacity and in which actions resolve one at a time, each fully before the next begins. Its content is two commitments at once — a **budget scope** (the amount available is scoped to this span) and a **serial resolution discipline** (no two actions are in flight together).

It is explicitly distinct from the instant that closes it. The span is where things happen; the boundary is where they settle.

## What it is NOT

- Not the boundary that closes it. Stage 2 records these as two identities, and the distinction is load-bearing: effects act at the boundary, not during the span.
- Not the closed unit that contains it. A contest contains many spans; a span contains none.
- Not a round in the sense of both sides acting. The identity is one side interior stretch, bounded by the settling instant.

## Identity / entity boundary

The identity is the span form — one meaning, one owner file. Its entities are individual turns: an entry state, the ordered actions resolved within, and the amount spent. Instances live wherever play is recorded.

## Provenance

- Stage 1: [C-02 "Turn" · SP-U02-06](../_artifact/20260808_071951_stage1_source_linked_identity_extraction_artifact.md#c0-roster-keep--manual)
- Stage 2: [S2-turn · KEEP/KEEP](../_artifact/stage2_identity_fragmentation_artifact.md#c1-output-set-keep--split--merge-survivors) — fragmentedFrom none, collapsedFrom none
- Stage 3: [S3-turn · SequenceOrder 4](../_artifact/stage3_knowledge_chain_ordering_artifact.md#s3-turn) — bounded-by the settling instant, which is why it is fixed before that boundary rather than after

## Chain position

→ definesGoal — [turn_goal](../_goal/turn_goal.md)
