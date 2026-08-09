---
identity: NUMERAL_KIND_DISCRIMINATION
finalIdentityNAME: Numeral kind discrimination
normalizedName: numeral_kind_discrimination
derivationKind: incremental single-concept derivation (concept_to_skill_skill, 2026-08-09)
derivedFromDocument: "[The Game This Corpus Describes — 2026-08-07](../_input/_document/the_game_this_corpus_describes_2026_08_07.md)"
derivedFromSection: "What this game looks like"
corroboratingDocument: "[What the Screen Must Carry for a Decision to Be Possible — 2026-08-07](../_input/_document/what_the_screen_must_carry_for_a_decision_to_be_possible_2026_08_07.md)"
corroboratingSection: "What must be on screen for a decision to be possible"
fragmentedFrom: none
collapsedFrom: none
sequenceMembership: "none — not a member of the Stage-3 OrderedIdentityChain; this identity carries no Stage 1/2/3 provenance because no staged run produced it"
---

# Numeral kind discrimination

## What it IS

**Numeral kind discrimination** is the requirement that, where two exact numerals stand together on
one control, **which kind each numeral is** must be recoverable from that numeral's placement and
rendering alone.

The concept lives entirely in the **relation between two co-present numerals**, not in either one.
Its ground is that the two are counted against different things — what the act delivers is counted
against a life total, what it costs is counted against the capacity left this turn — so a reader who
takes one for the other has not misread a digit but has been handed the **wrong arithmetic**. The
demanded property is therefore a *difference*: the two must differ in where each sits and in how each
is drawn, by enough that no reading is needed to tell which is which.

Two clauses, and the second is only readable because of the first:

- **Kind is carried by position and rendering, never by a word.** A word saying which is which would
  satisfy the reader and fail the requirement, because the requirement is that the kinds be
  distinguishable *without* one. The prohibition on the word is not a separate rule; it is the
  closing-off of the one route that would otherwise look like a repair.
- **A control whose act delivers no quantity of its own shows only the cost.** That is the **absence
  of a value, not a value of zero**, and nothing is drawn in the place a value would have stood. This
  clause is internal to the concept and not a second one: "nothing is drawn where a value would have
  stood" is readable as an absence only *because* a positional convention has fixed where a value
  stands. Remove the discrimination requirement and the empty place has no address, so the clause has
  nothing left to say.

The identity is checkable and can come back **no**: given a rendered control carrying two numerals,
the question "is the kind of each recoverable, without a word, from position and rendering" has an
inspectable answer.

## What it is NOT

- **Not `ACTION_BAND`.** `ACTION_BAND` answers which marks earn their place on a control — an
  inventory question settled by the durability of what a mark gives the player — and it is silent on
  this one, because both numerals are equally durable and so both survive its test; this identity
  takes the inventory as already settled and answers how two numerals sharing one control are told
  apart by **kind**. The two are independent in both directions: a band that is one row, icon-only
  and carries nothing superfluous can still print 6 and 1 side by side at identical size and weight
  with no positional convention, passing `ACTION_BAND` and failing this; five labelled cards, each
  with its delivered quantity large at the top-left and its cost small at the bottom-right, fail
  `ACTION_BAND` at its first clause while satisfying this entirely. This question would still arise
  on a surface that was not a band at all.
- **Not `ACCOMPANYING_PROPORTION`.** That identity governs a **proportion standing beside an exact
  value** — an inexact rendering admitted beside the number it depicts and refused instead of it.
  Here **both** numerals are exact, nothing is standing in for anything, and the failure is confusion
  between two present values rather than substitution of one.
- **Not `SCENE`.** `SCENE`'s position-binding says **whose** a value is, at **region** grain — a
  side's readout gathers at that side's own corner, so position tells you the owner. This says
  **what kind** a numeral is, **within one control**. A screen can satisfy `SCENE` completely while
  every numeral in the band is indistinguishable in kind.
- **Not numeral legibility.** Legibility fails when an 8 is read as a 3. This fails when both
  numerals are read perfectly and the reader still counts the delivered quantity against capacity.
  The corpus itself keeps the two apart with an analogy rather than an identification: the
  mis-kinded reader has been given the wrong problem *exactly as* a misread numeral would. A face
  with full coverage and perfectly distinguishable digits still fails this identity if both numerals
  are set identically — so this is not `TYPEFACE` either.
- **Not the pair of quantities themselves.** What an action delivers and what it costs are settled
  elsewhere: `HARM`, `GUARD` and the restoring act own what is delivered, `CAPACITY` owns the budget
  a cost is drawn against. This owns none of the quantities and only their telling-apart on a
  surface.
- **Not the corpus's separate absence rule.** "Zero is a value here rather than a reason to draw
  nothing" governs a guard standing at zero and an absent lingering effect. This identity states the
  opposite for a superficially similar case — a delivered quantity that does not exist is an absence
  and nothing is drawn — and it is stated *against* that neighbouring rule, not derived from it.
- **Not a style preference.** Its test is mechanical, and the repair when it fails is to move or
  restyle a numeral — never to remove a mark, which would cause a failure rather than cure one.

## Identity / entity boundary

The identity is the kind-discrimination requirement — one meaning, one owner file, this one.

Its entities are **individual controls on a built screen**: for each control, its two numerals, each
numeral's kind (delivered quantity / cost), each one's position within the control, each one's
rendering, and the verdict that the two differ by enough. The degenerate entity is the control whose
act delivers no quantity of its own — one numeral, one empty place, and the record that nothing is
drawn there. No standing identity's entity set indexes that grain: `ACTION_BAND`'s entities are band
entries indexed by place in the row, `SCENE`'s are screen regions and their owners, `TYPEFACE`'s are
typefaces in use with their coverage.

## Provenance

This identity is an **incremental single-concept derivation**. It carries **no Stage 1/2/3 artifact
links**, because no staged run produced it and a fabricated link would be worse than none.

- Corpus (owning): [`the_game_this_corpus_describes_2026_08_07.md`](../_input/_document/the_game_this_corpus_describes_2026_08_07.md)
  § *What this game looks like* — the paragraph beginning "So each entry carries a shape and **two
  numerals, and no word**", which states that the two numerals are of different kinds, that one is
  counted against a life total and the other against the capacity left this turn, that they are told
  apart on the control itself by where each sits and how each is drawn and never by a word. That
  paragraph illustrated the empty delivered place with the erasing action; the action was removed on
  2026-08-10 and the illustration went with it, while the clause it illustrated — an act delivering no
  quantity of its own carries the shape and the cost alone, and the place stays a place rather than
  becoming a zero — stands unchanged and is what this identity rests on.
- Corpus (owning): [`what_the_screen_must_carry_for_a_decision_to_be_possible_2026_08_07.md`](../_input/_document/what_the_screen_must_carry_for_a_decision_to_be_possible_2026_08_07.md)
  § *What must be on screen for a decision to be possible* — the paragraph beginning "Where two of
  these numbers stand on the same control", which fixes the requirement, the wrong-arithmetic
  failure, the misread-numeral analogy, and the absence-of-a-value-not-a-value-of-zero clause; and
  the required-value list item "the available actions, each with its value and its cost, both
  standing on the control itself".
- **Both paragraphs were written into the corpus after the 2026-08-08 Stage-1 harvest sealed.** No
  Stage-1 unit covers this material and no ManualReview row claims it; the sealed harvest could not
  have seen text that did not yet exist. No stage link is claimed here, in either direction.
- The prior derivation of `ACTION_BAND` was made against the pre-amendment clause "each with its cost
  on it and nothing else", which no longer exists in the corpus. Correcting that file's bytes belongs
  to its own owner and is not done here.

## Chain position

→ definesGoal — [numeral_kind_discrimination_goal](../_goal/numeral_kind_discrimination_goal.md)
