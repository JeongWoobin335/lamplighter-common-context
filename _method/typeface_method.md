# Method — obligations first, then coverage against a named set

*Derived by reading [`_knowledge/typeface_knowledge.md`](../_knowledge/typeface_knowledge.md).*

## How that knowledge is applied

1. **Classify as material first**, using the general obligation axes without modification. Record the result exactly as for any other asset. If it is refused on terms, stop — coverage on unusable material is wasted work.
2. **Build the required character set and name it.** Enumerate from the actual sources: numeric output, interface strings, and any displayed content. Give the set an identifier and a version; it is referenced by every coverage result.
3. **Test glyph by glyph** against the named set. Emit `set_id, tested, covered, misses[]`. Misses are listed as characters, never summarised as a percentage.
4. **Force an explicit decision on the miss list** — replace, restrict, or accept-with-consequence. Record which, with a reason. An empty decision field is a defect, not a default.
5. **Bind the result to the set version.** When the set changes, the previous result is marked stale rather than carried forward.
6. **Record both properties side by side** — terms state and coverage state — and never let one stand in for the other.

## Failure rule

If the displayed content is open-ended so the required set cannot be closed, report `unbounded character set` and record coverage as `checked against subset S only`. Do not report coverage as holding; a subset result stated as a general one is the failure this whole check exists to prevent.

## Chain position

← appliedThrough — [typeface_knowledge](../_knowledge/typeface_knowledge.md)
→ developsSkill — [TYPEFACE](../_skill/TYPEFACE/SKILL.md)
