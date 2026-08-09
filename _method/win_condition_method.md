# Method — the terminator with an exhaustiveness enumeration

*Derived by reading [`_knowledge/win_condition_knowledge.md`](../_knowledge/win_condition_knowledge.md).*

## How that knowledge is applied

1. **Write the predicate at open** and hash or otherwise pin it to the opening state, so later evaluation can prove it read the same predicate that was fixed.
2. **Enumerate every way the contest could stop** — the two named routes plus every structural stop the surrounding system could impose. This list is the exhaustiveness evidence and is written before play.
3. **Classify each enumerated stop** as `named route` or `violation`. A stop with neither classification is an unchecked hole and is reported.
4. **Evaluate at the settling instant only**, after the total has taken its due reductions. Record the read position from the fixed order.
5. **Return one of `won`, `lost`, `not yet`.** Record `not yet` explicitly each time; the sequence of `not yet` results is what shows the predicate was evaluated every span rather than only at the end.
6. **On `lost`, hand off** to the return without performing it.
7. **Emit the settlement record with the enumeration.**

## Failure rule

A contest observed to end by a route not on the enumeration means exhaustiveness is false. Report `unenumerated termination` with the route; do not extend the predicate after the fact, because the predicate was fixed at open and extending it would break fixity to rescue exhaustiveness.

## Chain position

← appliedThrough — [win_condition_knowledge](../_knowledge/win_condition_knowledge.md)
→ developsSkill — [WIN_CONDITION](../_skill/WIN_CONDITION/SKILL.md)
