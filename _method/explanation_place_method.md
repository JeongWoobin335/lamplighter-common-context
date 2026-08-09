# Method — the second surface, the two tellings, and the checks that may come back no

*Derived by reading [`_knowledge/explanation_place_knowledge.md`](../_knowledge/explanation_place_knowledge.md).*

## How that knowledge is applied

1. **Open the place as a record entry before a single word is written into it.** Write one line
   first: `place_id, opened_at, separated_from`. Every content line below attaches to that
   `place_id`, and nothing may attach to a `place_id` that was not written first. This ordering is
   the whole of step 1's force: the place is a fact about the build before it is a fact about its
   contents, so an explaining place that is empty and a build that never had one must be two
   different records. A place recognised after the explaining words already stand somewhere is
   entered as `named_afterwards` and is not opened — it is a name given to wherever the words
   landed.

2. **Import the two closed sets, and record the state each arrived in.** (a) `play_surface_regions`
   — the region set of the surface a turn is played on, copied from where it is enumerated closed,
   never extended or trimmed here. (b) `counted_values` — the values a count consumes at choosing
   time, read as a list to check against, never written here. Each set carries
   `arrived` ∈ {`enumerated`, `not_enumerated_by_the_corpus`}. This chain consumes both closures and
   can supply neither. A set arriving `not_enumerated_by_the_corpus` does **not** become a judgement
   call: it fixes the state of the check that reads it, which then stands `unrun` — see the Note.

3. **Write one line per act, with the two obligations in separate fields**:
   `act, position, name, does, does_source`. Five rows, the entries arriving already fixed from the
   band inventory. `does_source` names the rule or quantity identity **off this chain** that settled
   the behaviour; nothing here decides what an act does, it only says it. Naming and explaining are
   separable performances, and the record must be able to show one standing without the other — so a
   row with `name` filled and `does` empty is a row, not a discharge. `does` must be a sentence a
   reader could complete once: a behaviour that can only be given as "depends, re-read it each turn"
   is recorded `not_tellable_once` rather than paraphrased into something that looks tellable, since
   the once-and-never-again structure cannot buy such a behaviour.

4. **Write the convention as the words actually standing in the place, not as a reference to it.**
   One line: `convention_stated, text, says_delivered_place, says_cost_place`, where `text` is the
   sentence a reader would read there. The convention arrives already settled and held identical on
   every control; this step copies and tells it. If `text` says something other than what the
   controls hold, that is a re-statement and a defect, not a variant.

5. **Write the lifecycle as five observables on one line**:
   `before_first_choice, reach_after, spends, returns_to, opens_over_battle`. They go on one line
   because they are one refusal, not five conveniences: the telling is an event, an event has a
   *when*, and each clause is a different way of keeping that event outside the turn. The cost being
   traded is a cost of timing, not of content — the same words cost nothing before the first choice
   and cost something read mid-turn.

6. **Pre-register each check's failing shape before running it.** Beside E1–E5, L and D, write the
   observable shape on a built run that makes it come back **no**; then run it and record what it
   came back no on. The thing inspected is the build, not the reader: "the explanation seems
   adequate" is not an answer any of these accept, and a run that named no shape it was looking for
   has produced a verdict rather than a check.

7. **Check E1 — no such place at all.** Look for the place, not for the words: read `place_id` and
   its `separated_from`. A build whose explaining sentences all exist but sit in whichever region
   they happened to land in comes back no here even though nothing is missing; a place opened first
   and still empty passes E1 and fails E2. The two failures must be able to come apart, and this
   check is the one that keeps them apart.

8. **Check E2 — the five named but not explained.** For each of the five rows, `name` and `does` must
   both be non-empty and `does_source` must name an off-chain owner. The failing shape is five names
   and no sayings — a list that looks like a discharge and is not one.

9. **Check E3 — the convention never stated.** The only admissible evidence is `text` from step 4.
   Run this check with the controls out of view, because recoverability is not evidence: a build in
   which the convention is perfectly recoverable from position and rendering, and nowhere stated,
   comes back no here, and its clean pass on the neighbouring identity is not partial credit toward
   this one. Availability is a property of a drawing; being told is an event that either happened or
   did not.

10. **Check E4 — the owed words printed on the play surface.** Walk `play_surface_regions` region by
    region and look for the sentences owed by steps 3 and 4. Finding them there is a failure even
    where they read well. This is a **look**, never an opinion about whether the screen is crowded —
    which is exactly why it is run against the enumerated region set, and why it stands `unrun` when
    that set arrived `not_enumerated_by_the_corpus` rather than being passed on a glance.

11. **Check E5 — a counted value standing among the explanations.** Compare the marks in the place
    against `counted_values`. Any match is the defect, however correct the value: what is being kept
    out is not wrong information but a reason to come here while a choice is being made. The same
    value staying wherever the count needs it is untouched by this check — presence *here* is the
    hazard, not the value. Stands `unrun` if the list arrived `not_enumerated_by_the_corpus`, since
    a check with nothing to check against silently becomes the judgement call its wording exists to
    prevent.

12. **Check L — the five clauses, scored as one line.** All five of step 5 must hold. Report which
    clause failed, but the verdict is on the line: a single traded clause is a failure of L and is
    not offset by the other four holding. The shapes to look for are the ones that read as
    reasonable — entry that costs a turn, a return that lands somewhere other than where the player
    left, a place that opens itself over a battle in progress "only once". Each moves the event back
    inside the turn, which is the same failure under five descriptions.

13. **Run D, the defeater, against the carriers and never against a player.** Ask whether the five
    acts and the numeral convention can in fact be learned from the play surface alone, and answer
    from what that surface's carriers deliver — the marks admitted on a control, the two addresses,
    the two renderings. Never from how quickly some player worked it out; a defeater decidable by
    cleverness could be asserted of any build and would argue the debt away without building
    anything. If D comes back yes, record `defeated — the play surface carries both tellings` and
    **stop**: the debt was never incurred, the place is not to be built anyway, and E1–E5 and L are
    not scored because they have no subject. D is the one check whose answer does not require the
    place to exist, so it may be run first.

14. **Emit the explaining-place record in two field groups that never mix.** *Scored*: E1–E5, L and
    D, each with its pre-registered failing shape and its outcome or its `unrun` state. *Described
    and not scored*: the location and form the place actually took; the way in that was actually
    used; whether entry before the first choice was unavoidable or merely offered; and the content
    list, left **open** — anything the place taught beyond the two obligations is written down and
    neither credited nor penalized. Describing and judging are separable fields, and the record must
    be able to hold a fact the check is not entitled to score. The record's subject is that the
    telling was **given**. There is no uptake field and none may be added: no inspection could come
    back no on whether the telling was picked up, so such a field would make the record unfailable
    in principle while looking rigorous.

## Stop rule

Every defect is reported, and the only sanctioned repairs are two: **put the missing telling into
this place, or take the offending word or value out of it.** Annotating the band or the controls is
not among them — it is the failure the band's own refusal already names. The refusal that keeps a
word off a control and the obligation that puts the same sentence here are one policy about
*distance*, not two policies in tension: a label is a third carrier because it stands present at the
moment the control is read, and the same sentence one surface away cannot dissolve the other
carriers because it is not there to be read.

A defect at **E3, E4 or L stops the build**, because each has a reflex response that undoes the
identity rather than repairing it. E3's is to argue it away — the layout already makes the
convention recoverable, so surely it has been conveyed; that is the load-bearing confusion itself,
and no amount of learnable ever produces told. E4's is to repair in the wrong direction — move the
sentence onto the band where the player is already looking; that reinstates exactly the per-choice
reading cost the place exists to remove. L's is to trade one clause for a convenience; the event is
then back inside the turn and the whole structure has been paid for and not bought. E1, E2 and E5
are reported and repairable in place by the two sanctioned repairs.

## Note

Three of these are **honest states, distinct from defects**, and are carried forward rather than
closed here.

`counted-value list — not enumerated by the corpus` leaves E5 `unrun`. The chain asserts the list
arrives settled from elsewhere but nowhere enumerates it, so the state records a gap in the corpus,
not a fault in the place. Do not close it by deciding here which values a count consumes — that
belongs to the rule the exclusion is stated *against*, and writing it here would take ownership of a
rule this chain explicitly does not own.

`play-surface region set — not enumerated` leaves E4 `unrun` for the same reason. Do not close it by
eyeballing the screen; a boundary judged case by case turns the inspection into an opinion about
crowding, which is the judgement step 4 refuses.

The four things the corpus states too little about are **described and not scored**, and the method
is not entitled to prefer an answer on any of them: a positive location or form (no screen, overlay,
page, panel or menu is named, and any arrangement meeting the three exclusions and the two reach
facts meets the requirement in full); the affordance that satisfies "reachable from the band" (reach
is required, its means is not a pass condition); whether entry before the first choice is
unavoidable or merely offered (record which the build did, without scoring it); and whether the two
content obligations are a floor or the whole list (a place that also teaches the opponents, the win
condition or the capacity rule is neither better nor worse by this chain's lights). Because of these
four, this method fixes what any conforming place must be checked for and does **not** describe a
place — the corpus does not contain one, and inventing one here would be manufacturing corpus a
stage further from the source.

## Chain position

← appliedThrough — [explanation_place_knowledge](../_knowledge/explanation_place_knowledge.md)

→ developsSkill — [EXPLANATION_PLACE](../_skill/EXPLANATION_PLACE/SKILL.md)

That forward pointer names the destination the **skill** step of this run generates via
`/skill-creator`. The folder and file are **not on disk at the time this method was written**, and
this step did not create them — generating the terminus belongs to the next step, not to this one.
