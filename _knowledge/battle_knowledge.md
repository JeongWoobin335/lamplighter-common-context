# Knowledge — what sealing the unit presupposes

*Derived by reading [`_task/battle_task.md`](../_task/battle_task.md).*

## What the task presupposes

- **That the start and end conditions are stated, not judged.** "Two sides face each other" and "one side can no longer act" must each be a condition a reader can evaluate against a state. A boundary settled by judgement is not a boundary.
- **That the state has an enumerable field list.** Recording an opening state presupposes knowing what a state consists of; without the list, "the opening state" is a gesture.
- **That channels are enumerable.** Sealing presupposes it is possible to list the ways something could cross the boundary — carried values, persistent effects, external inputs. A channel nobody listed is a channel nobody closed.
- **That determinism holds.** The claim that the interior is accounted for by the opening state plus what happened presupposes that those two determine the result; otherwise closure buys nothing.

## The load-bearing fact

Closure is what makes every other claim *scoped*. The interior span, the settling instant, the reducible total and the terminator are all defined relative to this unit — so a leak here is not a local defect; it invalidates the scope of everything downstream.

## Chain position

← requiresKnowledge — [battle_task](../_task/battle_task.md)
→ appliedThrough — [battle_method](../_method/battle_method.md)
