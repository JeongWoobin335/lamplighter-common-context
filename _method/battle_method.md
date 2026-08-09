# Method — the closure walk

*Derived by reading [`_knowledge/battle_knowledge.md`](../_knowledge/battle_knowledge.md).*

## How that knowledge is applied

1. **Write the two conditions as evaluable tests.** Start and end, each as a predicate over a state. If either can only be settled by judgement, stop and report it.
2. **Write the state field list.** This fixes what "the opening state" and "the closing state" mean.
3. **Enumerate the channels.** For each, one of: carried value, persistent effect, external input, shared reference. For each channel record its closure — reset, expiry, refusal — or mark it **open**.
4. **Open the unit** by evaluating the start predicate and recording the opening state against the field list.
5. **Run the interior spans in order**, without re-evaluating the boundary between them.
6. **Close the unit** by evaluating the end predicate; record which condition fired and the closing state.
7. **Emit the unit record with the channel table.** The channel table is the evidence of closure; the record without it is an assertion.

## Failure rule

Any channel left **open** means the unit is not closed. Report `leak at channel N` and stop; do not run the interior against an unsealed boundary.

## Chain position

← appliedThrough — [battle_knowledge](../_knowledge/battle_knowledge.md)
→ developsSkill — [BATTLE](../_skill/BATTLE/SKILL.md)
