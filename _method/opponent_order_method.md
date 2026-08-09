# Method — the independence test on a cursor walk

*Derived by reading [`_knowledge/opponent_order_knowledge.md`](../_knowledge/opponent_order_knowledge.md).*

## How that knowledge is applied

1. **Write the list and freeze it.** Ordered acts, finite, no conditional tail. Record the freeze.
2. **Bind the cursor to the opponent**, initialised at position one, and state explicitly that no rule outside the advance may move it.
3. **Advance and wrap** on each act: `position = (position mod length) + 1`. Record `step, position, act`.
4. **Run the independence test.** Two contests, same opponent, deliberately different player behaviour — different acts, different defences, different amounts of harm dealt. Compare the emitted act sequences step by step. They must be identical for as long as both contests run.
5. **On divergence, locate the read.** A difference at step N means something read player state at or before N. Report `reactive at step N` with the two sequences; do not adjust the list to hide it.
6. **Expose list and cursor** in the emitted record.

## Note on the wrap

The return to the beginning is a genuine cycle in the opponent behaviour, and upstream it was classified rather than treated as an ordering edge. The method treats it the same way: the wrap is recorded as a wrap, not flattened into a longer list.

## Chain position

← appliedThrough — [opponent_order_knowledge](../_knowledge/opponent_order_knowledge.md)
→ developsSkill — [OPPONENT_ORDER](../_skill/OPPONENT_ORDER/SKILL.md)
