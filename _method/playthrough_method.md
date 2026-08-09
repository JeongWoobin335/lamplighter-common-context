# Method — the run composition walk

*Derived by reading [`_knowledge/playthrough_knowledge.md`](../_knowledge/playthrough_knowledge.md).*

## How that knowledge is applied

1. **Declare the run form first.** Write the length as an exact number and the ordered list of positions. This is done before any contest opens and is not revised mid-run.
2. **Check peerhood.** For each position, confirm the occupant is the same kind of closed unit. A position holding something else is reported, not accommodated.
3. **Name the joint rule explicitly.** For each joint between position N and N+1, state what carries across and what does not. An unstated carry is recorded as a gap, never assumed to be none.
4. **Advance only on a recorded end.** Read the contest end condition at position N; only when it is satisfied does position N+1 open. Record the transition with the end that licensed it.
5. **Close at the last position** and emit the run record: the ordered positions, their results, and the joint rules that held between them.

## Refusal rule

Any construction in which position N+1 depends on anything but "N ended" is refused as a branch. The method does not model it and does not approximate it; it reports the construction and stops.

## Chain position

← appliedThrough — [playthrough_knowledge](../_knowledge/playthrough_knowledge.md)
→ developsSkill — [PLAYTHROUGH](../_skill/PLAYTHROUGH/SKILL.md)
