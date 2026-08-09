# Method — the one-at-a-time span walk

*Derived by reading [`_knowledge/turn_knowledge.md`](../_knowledge/turn_knowledge.md).*

## How that knowledge is applied

1. **Fix the unit of cost.** Confirm the amount and every action cost are expressed in one unit. If not, stop and report.
2. **Enter and record.** Write the entry state and the amount available for this span.
3. **Loop, one action at a time:**
   - take the next chosen action;
   - check `cost <= remaining`; if not, refuse it and record the refusal;
   - apply its full effect;
   - confirm completion against a stated completion test;
   - decrement the remaining amount and append the action to the span list.
4. **Detect trailing effects.** Any effect that does not complete within the step is not resolved here — route it to the boundary and record the routing rather than letting it overlap the next action.
5. **Stop** when no admissible action remains or the player declines.
6. **Emit the span record** — entry state, ordered action list with costs, unspent amount, routed effects.

## Failure rule

If two effects are ever in flight together, the span has lost its order. Report `overlap at step N` and stop; do not reconstruct an order after the fact.

## Chain position

← appliedThrough — [turn_knowledge](../_knowledge/turn_knowledge.md)
→ developsSkill — [TURN](../_skill/TURN/SKILL.md)
