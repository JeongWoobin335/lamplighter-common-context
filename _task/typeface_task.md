# Task — classify it as material, then test it against the real character set

*Derived by reading [`_goal/typeface_goal.md`](../_goal/typeface_goal.md).*

## What action the goal requires

1. **Run it through the material obligations.** Read its origin row, place it on the three obligation axes, derive its usable state. No exemption for being text.
2. **Enumerate the required character set** — every character the game will actually render: the digits and signs the exact values need, every string in the interface, and every character reachable from any content the game displays.
3. **Test coverage against that set**, character by character, and record the misses. A miss is a specific character, not a percentage.
4. **Decide on the misses explicitly** — replace the component, restrict the content, or record the gap as accepted with its consequence. Silence is not one of the three.
5. **Re-run coverage when the required set changes.** Coverage is a relation between a component and a set; changing either invalidates the result.
6. **Emit the component record** — terms classification, required set reference, coverage result with the miss list, and the decision taken.

## What the task is not

Not the settling of whether coverage is its own identity, and not the classification machinery itself, which it invokes.

## Chain position

← requiresTask — [typeface_goal](../_goal/typeface_goal.md)
→ requiresKnowledge — [typeface_knowledge](../_knowledge/typeface_knowledge.md)
