# Task — fire once per span end, decrement, and stack by count

*Derived by reading [`_goal/lingering_effect_goal.md`](../_goal/lingering_effect_goal.md).*

## What action the goal requires

1. **Register the instance** with its magnitude and its remaining count, both exact numbers.
2. **Fire once at each span end**, at the position the fixed order gives it — once, not once per source and not continuously.
3. **Route past the absorber.** Deliver to the reducible total directly, and record that the absorber was bypassed. Recording matters: a bypass that is merely the default is indistinguishable from a bypass nobody implemented.
4. **Decrement the count** after firing, and remove the instance when the count reaches zero.
5. **Stack by count.** When a second instance arrives, add an instance rather than increasing a magnitude. Two instances fire twice; they do not fire once for double.
6. **Keep the remaining count readable** as an exact number at any point.
7. **Emit the effect record** — magnitude, each firing with the resulting total change, each decrement, and the removal.

## What the task is not

Not the settling of whether the count is its own identity, and not the reduction the total performs.

## Chain position

← requiresTask — [lingering_effect_goal](../_goal/lingering_effect_goal.md)
→ requiresKnowledge — [lingering_effect_knowledge](../_knowledge/lingering_effect_knowledge.md)
