---
name: EXPLANATION_PLACE
description: Build and check the one place, apart from the surface a turn is played on, whose whole work is to tell the player in words what that surface refuses to say - the five acts named AND explained, and the numeral convention stated - entered before the first choice, reachable from the band after it, costing nothing, and holding no value the count consumes. Open the place as a record entry before a single word attaches to it; import the play-surface region set and the counted-value list as closures this chain reads and never writes; write five act rows with name and does in separate fields plus an off-chain does_source; write the convention as the words actually standing there; write the five lifecycle clauses on one line. Then run seven checks, each with its failing shape written down before it is run - E1 a place at all, not merely words that landed somewhere; E2 the five named and told, never five names; E3 the convention stated, judged with the controls out of view because recoverable is not told; E4 no owed sentence printed on the play surface, walked region by region; E5 no counted value standing among the explanations, presence being the hazard and not incorrectness; L the five lifecycle clauses scored as one refusal; D the defeater, run against the play surface's carriers and never against a player's cleverness. Use when an explaining, tutorial, help, rules, how-to-play or onboarding surface is being built or inspected, when the action band has been reduced to icons and costs and someone asks where the player learns what the icons mean, when someone proposes labelling the band or a control to end a confusion, or when a build passes every play-surface inspection and the arithmetic is still unavailable. Reports a defect at E3, E4 or L and stops rather than repairing it by arguing recoverability, by moving the sentence onto the band, or by trading one lifecycle clause; carries E4 and E5 as unrun rather than guessing when their closure did not arrive; and describes without scoring the four things the corpus states too little about, so no build may be failed on them. Does not decide what any act does or costs, does not place the band, the figures, the announcement or the readouts, does not own the screen-sufficiency rule, and never asks whether the telling was taken up.
---

# Explanation place

Use this skill on a built game that has a band of icon-only controls carrying shapes and bare
numerals. That band was bought by a claim - that an explanation's usefulness expires while a
locator's does not - and the claim runs a debt: **an explanation that expires must first have been
given, and the band gives none.** This skill builds and checks the place that pays it: **one surface
the turn is never played on, entered once before the first choice, reachable on demand after, whose
whole work is to say in words the two things the play surface deliberately refuses to say.**

The deliverable is an **explaining-place record** with E1-E5, L and D run against it. Three of those
failures are invisible to every inspection that looks only at the play surface, which is why a build
can pass every neighbouring identity and still owe this in full.

The load-bearing distinction, and the reason this skill exists at all: **being learnable and having
been told are different facts, and no amount of the first ever produces the second.** A band that
carries everything perfectly has made the acts and the convention *available*. Availability is a
property of a drawing; being told is an event that either happened or did not.

## When to use

- An explaining, tutorial, help, rules, how-to-play or onboarding surface is being built, placed or
  inspected.
- The action band has been reduced to shapes and costs, and the question of where the player learns
  what the shapes mean comes up.
- Someone proposes putting a name, an effect line, a header, a tooltip or a legend back on a control
  or beside the band to settle a confusion.
- A build passes every play-surface check and the arithmetic is still unavailable to a first-time
  player.
- An explaining surface exists and its entry, its way back, its cost or its timing is being changed.

## Procedure

1. **Open the place as a record entry before a single word is written into it.** One line first:
   `place_id, opened_at, separated_from`. Every content line below attaches to that `place_id`, and
   nothing attaches to a `place_id` that was not written first. The ordering carries the whole force
   of this step: the place is a fact about the build before it is a fact about its contents, so an
   explaining place that is empty and a build that never had one must come out as two different
   records. A place recognised *after* the explaining words already stand somewhere is entered as
   `named_afterwards` and is **not** opened - that is a name given to wherever the words landed.

2. **Import the two closed sets, and record the state each arrived in.**
   (a) `play_surface_regions` - the region set of the surface a turn is played on, copied from where
   it is enumerated closed; never extended or trimmed here.
   (b) `counted_values` - the values a count consumes at choosing time, read as a list to check
   against; never written here.
   Each set carries `arrived` in {`enumerated`, `not_enumerated_by_the_corpus`}. This skill consumes
   both closures and can supply neither. A set arriving `not_enumerated_by_the_corpus` does **not**
   become a judgement call - it fixes the state of the check that reads it, which then stands
   `unrun`. See *Honest states*.

3. **Write one line per act, with the two obligations in separate fields**:
   `act, position, name, does, does_source`. Five rows - Cut, Hold, Pierce, Rot, Mend - their
   positions and identities arriving already fixed from the band inventory. `does_source` names the
   rule or quantity identity **off this chain** that settled the behaviour; nothing here decides what
   an act does, it only says it. Naming and explaining are separable performances and the record must
   be able to show one standing without the other, so a row with `name` filled and `does` empty is a
   row, not a discharge. `does` must be a sentence a reader could complete once; a behaviour statable
   only as "depends, re-read it each turn" is recorded `not_tellable_once` rather than paraphrased
   into something that looks tellable - the once-and-never-again structure cannot buy such a
   behaviour.

4. **Write the convention as the words actually standing in the place, not as a reference to it.**
   One line: `convention_stated, text, says_delivered_place, says_cost_place`, where `text` is the
   sentence a reader would read there. The convention arrives already settled and held identical on
   every control; this step copies and tells it. If `text` says something other than what the
   controls hold, that is a re-statement and a defect, not a variant.

5. **Write the lifecycle as five observables on one line**:
   `before_first_choice, reach_after, spends, returns_to, opens_over_battle`. One line because they
   are one refusal, not five conveniences: the telling is an event, an event has a *when*, and each
   clause is a different way of keeping that event outside the turn. The cost being traded is a cost
   of timing, not of content - the same words cost nothing before the first choice and cost something
   read mid-turn.

6. **Pre-register each check's failing shape before running it.** Beside E1-E5, L and D, write the
   observable shape *on a built run* that makes it come back **no**; then run it and record what it
   came back no on. The thing inspected is the build, not the reader - "the explanation seems
   adequate" is not an answer any of these accepts, and a run that named no shape it was looking for
   has produced a verdict rather than a check.

7. **E1 - no such place at all.** Look for the place, not for the words: read `place_id` and its
   `separated_from`. *Failing shape:* every explaining sentence exists but sits in whichever region it
   happened to land in, with no surface separated from the play surface holding them - this comes back
   no even though nothing is missing. A place opened first and still empty **passes E1 and fails E2**.
   The two failures must be able to come apart, and E1 is the check that keeps them apart.

8. **E2 - the five named but not explained.** For each of the five rows, `name` and `does` must both be
   non-empty and `does_source` must name an off-chain owner. *Failing shape:* five names and no
   sayings - a list that looks like a discharge and is not one.

9. **E3 - the convention never stated.** The only admissible evidence is `text` from step 4. Run this
   check **with the controls out of view**, because recoverability is not evidence. *Failing shape:* a
   build in which the convention is perfectly recoverable from position and rendering, and nowhere
   stated. Its clean pass on the neighbouring identity is not partial credit toward this one -
   availability is a property of a drawing, being told is an event.

10. **E4 - the owed words printed on the play surface.** Walk `play_surface_regions` region by region
    and look for the sentences owed by steps 3 and 4. *Failing shape:* an act's explanation or the
    convention sentence found standing inside an enumerated play-surface region - a failure even where
    it reads well. This is a **look**, never an opinion about whether the screen is crowded, which is
    exactly why it is run against the enumerated region set and why it stands `unrun` when that set
    arrived `not_enumerated_by_the_corpus` rather than being passed on a glance.

11. **E5 - a counted value standing among the explanations.** Compare the marks in the place against
    `counted_values`. *Failing shape:* any match, however correct the value. What is kept out is not
    wrong information but a reason to come here while a choice is being made. The same value staying
    wherever the count needs it is untouched by this check - presence *here* is the hazard, not the
    value. Stands `unrun` if the list arrived `not_enumerated_by_the_corpus`, since a check with
    nothing to check against silently becomes the judgement call its wording exists to prevent.

12. **L - the five clauses, scored as one line.** All five of step 5 must hold. Report which clause
    failed, but the verdict is on the line: a single traded clause is a failure of L and is not offset
    by the other four holding. *Failing shapes, and they read as reasonable:* entry that costs a turn;
    a return that lands somewhere other than where the player left; a place that opens itself over a
    battle in progress "only once". Each moves the event back inside the turn - the same failure under
    five descriptions.

13. **D - the defeater, run against the carriers and never against a player.** Ask whether the five
    acts and the numeral convention can in fact be learned from the play surface alone, and answer from
    what that surface's carriers deliver: the marks admitted on a control, the two addresses, the two
    renderings. Never from how quickly some player worked it out - a defeater decidable by cleverness
    could be asserted of any build and would argue the debt away without building anything. If D comes
    back **yes**, record `defeated - the play surface carries both tellings` and **stop**: the debt was
    never incurred, the place is not to be built, and E1-E5 and L are not scored because they have no
    subject. D is the one check whose answer does not require the place to exist, so it may be run
    first.

14. **Emit the explaining-place record in two field groups that never mix.**
    *Scored*: E1-E5, L and D, each with its pre-registered failing shape and its outcome or its
    `unrun` state.
    *Described and not scored*: the location and form the place actually took; the way in that was
    actually used; whether entry before the first choice was unavoidable or merely offered; and the
    content list, left **open** - anything the place taught beyond the two obligations is written down
    and neither credited nor penalized.
    Describing and judging are separable fields, and the record must be able to hold a fact the check
    is not entitled to score. The record's subject is that the telling was **given**. There is no
    uptake field and none may be added: no inspection could come back no on whether the telling was
    picked up, so such a field would make the record unfailable in principle while looking rigorous.

## Stop rule

Every defect is reported, and the sanctioned repairs are exactly two: **put the missing telling into
this place, or take the offending word or value out of it.** Annotating the band or the controls is
not among them - it is the failure the band's own refusal already names. The refusal that keeps a word
off a control and the obligation that puts the same sentence here are one policy about *distance*, not
two policies in tension: a label is a third carrier because it stands present at the moment the
control is read, and the same sentence one surface away cannot dissolve the other carriers because it
is not there to be read.

A defect at **E3, E4 or L stops the build**, because each has a reflex response that undoes the
identity rather than repairing it. E3's is to argue it away - the layout already makes the convention
recoverable, so surely it has been conveyed; that is the load-bearing confusion itself, and no amount
of learnable ever produces told. E4's is to repair in the wrong direction - move the sentence onto the
band where the player is already looking; that reinstates exactly the per-choice reading cost the place
exists to remove. L's is to trade one clause for a convenience; the event is then back inside the turn
and the whole structure has been paid for and not bought.

E1, E2 and E5 are reported and repairable in place by the two sanctioned repairs.

## Honest states

Two states are **not defects and not passes**, and are carried forward rather than closed here. A check
standing `unrun` blocks the claim that the build was checked; it never stands in for having passed.

- `counted-value list - not enumerated by the corpus` leaves **E5 `unrun`**. The list is asserted to
  arrive settled from elsewhere and is nowhere enumerated, so the state records a gap in the corpus, not
  a fault in the place. Do not close it by deciding here which values a count consumes - that belongs to
  the rule the exclusion is stated *against*, and deciding it here would take ownership of a rule this
  chain does not own.
- `play-surface region set - not enumerated` leaves **E4 `unrun`** for the same reason. Do not close it
  by eyeballing the screen; a boundary judged case by case turns the inspection into an opinion about
  crowding, which is the judgement E4 refuses.

## What this skill refuses to settle

Four things the corpus states too little about. They are **described and not scored**, this skill is not
entitled to prefer an answer on any of them, and **no build may be failed on any of them** - a record
that fails a build here has exceeded the skill.

1. **A positive location or form.** No screen, overlay, page, panel or menu is named; no geometry, extent
   or way-in appearance. Any arrangement meeting the three exclusions and the two reach facts meets the
   requirement in full. Record what the build did; score none of it.
2. **The affordance that satisfies "reachable from the band."** Reach is required; its means is not a pass
   condition. A visible way in standing on the band and mere reachability from the state in which the band
   is showing are both open.
3. **Whether entry before the first choice is unavoidable or merely offered.** Fixed only that the entry
   happens before the first choice. Record which the build did, without scoring it.
4. **Whether the two content obligations are a floor or the whole list.** Exactly two are required, under
   E5's one exclusion. A place that also teaches the opponents, the win condition or the capacity rule is
   neither better nor worse by this skill's lights.

Because of these four, this skill fixes **what any conforming place must be checked for** and does **not
describe a place**. The corpus does not contain one, and inventing one here would be manufacturing corpus
a stage further from the source. A builder is free on all four; a checker is silent on all four.

## Boundary

Not what the five acts do or cost - those arrive from the rule and quantity identities and are named in
`does_source`, never decided here. Not the layout of the band, the figures, the announcement or the
readouts. Not `NUMERAL_KIND_DISCRIMINATION`, which fixes that the convention *can* be discriminated from
placement and rendering; this owns that it was **taught**, and that identity's "never by a word"
prohibition is scoped to a control's own face, so saying the convention here does not breach it. Not
`ACTION_BAND`, which *creates* this debt and cannot pay it. Not `SCENE`, whose regions are enumerated
closed and of which this place is by definition none. Not `TYPEFACE`, which asks whether words can be
drawn rather than whether they are there. Not the screen-sufficiency rule - E5 is stated *against* that
rule and must never be read as owning it. Not the language or the quality of the words. And never whether
the telling was taken up.

## Derivation

[EXPLANATION_PLACE](../../_identity/EXPLANATION_PLACE.md) → [explanation_place_goal](../../_goal/explanation_place_goal.md) → [explanation_place_task](../../_task/explanation_place_task.md) → [explanation_place_knowledge](../../_knowledge/explanation_place_knowledge.md) → [explanation_place_method](../../_method/explanation_place_method.md) → EXPLANATION_PLACE (this skill).
