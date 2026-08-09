# Method — the settlement-site walk

*Derived by reading [`_knowledge/turn_boundary_knowledge.md`](../_knowledge/turn_boundary_knowledge.md).*

## How that knowledge is applied

1. **Enumerate the deferral channels once, in advance.** List every way a consequence can be held between trigger and settlement. This list is what the exclusivity claim rests on; write it before the first boundary fires.
2. **At the instant, close the span.** Refuse further actions; record the state before.
3. **Collect the pending set** by walking the channel list, not by memory. A channel that yields nothing is recorded as empty, not skipped.
4. **Run the exclusivity check.** For each item, read its applied-flag. Any item already applied is reported as `off-site settlement at item N` — the site claim is false for this firing and the walk stops.
5. **Settle in the stated order**, delegating the ordering to the identity that owns it, and set each applied-flag as it lands.
6. **Record the firing** — state before, the ordered list of what fired, state after, and the channel list showing each channel was walked.
7. **Open the next span**, carrying only the settled state.

## Failure rule

An unenumerated channel discovered during a firing invalidates the exclusivity claim for that firing. Report it as `unenumerated channel` rather than adding it silently.

## Chain position

← appliedThrough — [turn_boundary_knowledge](../_knowledge/turn_boundary_knowledge.md)
→ developsSkill — [TURN_BOUNDARY](../_skill/TURN_BOUNDARY/SKILL.md)
