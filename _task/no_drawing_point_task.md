# Task — enumerate every candidate draw site and close it

*Derived by reading [`_goal/no_drawing_point_goal.md`](../_goal/no_drawing_point_goal.md).*

## What action the goal requires

The goal is a single-valued state-to-result map. Holding it requires one action, performed over the whole rule surface:

1. **Enumerate** every point at which a value enters play that is not already fixed by the state and the choice — resolution steps, effect applications, opponent behaviour, turn-boundary settlement.
2. **Classify** each point as *fixed* (determined by state and choice) or *open* (a candidate draw site).
3. **Close** every open point by fixing it — a stated order, a stated number, a stated sequence — so nothing is left to be sampled.
4. **Replay-test** the closed surface: run the same opening state with the same choice sequence twice and compare results.

## What the task is not

Not a code audit for random-number calls; the property is stated at the rule level, so the enumeration is over rules, not implementations.

## Chain position

← requiresTask — [no_drawing_point_goal](../_goal/no_drawing_point_goal.md)
→ requiresKnowledge — [no_drawing_point_knowledge](../_knowledge/no_drawing_point_knowledge.md)
