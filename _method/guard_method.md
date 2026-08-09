# Method — the coverage-and-expiry check

*Derived by reading [`_knowledge/guard_knowledge.md`](../_knowledge/guard_knowledge.md).*

## How that knowledge is applied

1. **Write the coverage set explicitly**, as a list of arrival kinds with a yes or no beside each. The known bypass — the end-of-span effect — appears on this list with a `no`, so the exemption is visible rather than emergent.
2. **Confirm the position** in the fixed order: this value is read before the total for every covered arrival.
3. **On each covered arrival**, record `arriving, absorbed, excess, remaining`. Excess is routed on; the routing target is recorded but not chosen here.
4. **On each uncovered arrival**, record `arriving, passed_through` and leave the value untouched.
5. **At the boundary, expire unconditionally** and record `expired_unused = R`, including when R is zero.
6. **Run the discriminating test.** Construct a span in which the value is *not* fully spent, and confirm the remainder is gone at the next span entry. This is the only test that separates clock expiry from use expiry.

## Failure rule

An arrival kind absent from the coverage list is reported as `uncovered arrival kind` and stops the check. Deciding it on the spot would make coverage a runtime judgement, which is what the explicit list exists to prevent.

## Chain position

← appliedThrough — [guard_knowledge](../_knowledge/guard_knowledge.md)
→ developsSkill — [GUARD](../_skill/GUARD/SKILL.md)
