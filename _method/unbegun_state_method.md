# Method — the record opened at the opening instant, the exit set that must be enumerable, and the checks that may come back no

*Derived by reading [`_knowledge/unbegun_state_knowledge.md`](../_knowledge/unbegun_state_knowledge.md).*

## How that knowledge is applied

Nineteen steps. Each one names the presupposition it applies and does nothing the presupposition does
not license; where the knowledge supplies no presupposition, the step below says so and stands
`unrun` rather than reaching for a plausible rule. The knowledge's fifteen presuppositions are cited
by their own words, in the order that knowledge states them, as **P1**–**P15**:
P1 *a state is a fact about the build before it is a fact about anything standing on it*;
P2 *the opening of the address is an instant an inspection can be placed at*;
P3 *a condition of a build and a moment in it are told apart by inspection, not by argument*;
P4 *what would count as present is fixed outside this chain, so that its absence can be read*;
P5 *the routes out of a state can be enumerated from the build's own carriers*;
P6 *the authorship of a transition is readable independently of the transition's form*;
P7 *a playthrough has an end which is observably a win and not a loss*;
P8 *arriving is an event which can carry a price separate from the state arrived at*;
P9 *standing on a state and being reachable from it are two observations, not one*;
P10 *a place has an identity across the routes into it*;
P11 *whether a requirement applies to a build and whether the build meets it are separately
inspectable*;
P12 *a failure has a determinate shape, so that removal repairs and addition does not*;
P13 *the check's "no" is fully constituted by the six shapes and by no seventh*;
P14 *a record can hold three states and not two*;
P15 *describing and judging are separable fields in one record*.

Every step is performed against a **built** game.

1. **Open the state as a record entry before one observation attaches to it.** *Applies P1.* Write one
   line first: `state_id, opened_at, identified_as_not_the_game_running`. Every line below attaches to
   that `state_id`, and nothing may attach to a `state_id` that was not written first. This ordering
   is the whole of P1's force: the state is a fact about the build before it is a fact about anything
   standing on it, so a build with no such state and a build with an empty one must come out as two
   different records. A state pointed at *afterwards* — by naming whatever the build happened to show
   before contest one — is entered as `named_afterwards` and is **not** opened. It is a name given to
   a frame that went past, and the field exists so that the two can never be written the same way.

2. **Fix the opening instant, and stamp every observation with it.** *Applies P2 and P3.* Write
   `opening_instant` once, as the moment the address is opened, and give every observation below its
   own `read_at ∈ {opening_instant, after_waiting}`. An observation carrying `after_waiting` is not
   weaker evidence — it is **not evidence for this check at all**, and is entered as `watched` rather
   than `checked`. P3 is what makes the field decidable: a build's arrangement is legible as a
   standing fact, so the inspection is placed at the instant and never sampled inside a stretch.
   Nothing may be waited for in order to make any observation below come out yes.

3. **Import the four presence vocabularies, and record where each arrived from.** *Applies P4.* Four
   lines: `absence_name, settled_by, arrived ∈ {supplied, not_supplied}` for *battle open*, *opponent
   standing*, *capacity spent*, *at stake*. `settled_by` names the identity **off this chain** that
   fixes what the corresponding presence is. This chain consumes all four vocabularies and can supply
   none of them; that is not a weakness, it is what makes four separate verdicts possible rather than
   one impression of emptiness. A vocabulary arriving `not_supplied` does **not** become a judgement
   call about whether the state looks empty: it fixes the state of the verdict that reads it, which
   then stands `unrun`.

4. **Write the four absences as four verdicts — four rows, and never five.** *Applies P4, P3.* One
   line per absence: `absence_name, held ∈ {held, not_held}, read_at, settled_by`. Exactly four rows.
   **There is no fifth row and none may be added**: the corpus's four are *no battle open, no opponent
   standing, no capacity spent, nothing at stake*, and the knowledge's absence presupposition
   enumerates four and not five. A clock, timer or countdown observed on the state has no row here; it
   goes to the described group at step 19 and is never scored — see the Note.

5. **Enumerate the exit set from the build's own carriers, and record the enumeration's own state.**
   *Applies P5.* Write `exit_set_arrived ∈ {enumerable_from_carriers, not_enumerable}` first, then one
   line per route: `route_id, what_ends_the_state, authored_by`. The negative half of the exit clause
   is a claim over everything that *could* leave the state, not a report of what was seen to leave it,
   so it is answerable only where the exits are finitely enumerable by looking at what the build is
   made of. **Where `exit_set_arrived = not_enumerable`, the negative half stands `unrun`** and is
   recorded as **a judgement call wearing the grammar of a check** — never scored as a pass. Do not
   close it by observing the state for a while: with no enumerable exit set the negative half collapses
   into *nothing was observed to leave it while we were watching*, which is the watching step 2 refuses,
   and the splash frame that lasts two seconds passes by outlasting the observation. The one failure the
   exit clause exists to make visible is the first one to slip through, which is why this degradation is
   written down rather than absorbed.

6. **Read authorship as a field of its own, filled by attribution and not by form.** *Applies P6.*
   `authored_by ∈ {player, not_player}` on every route of step 5, settled by who caused the transition
   and never by what the transition was. The whole weight of *deliberate* is borne by attribution: the
   corpus fixes nothing about the act's form, so there is nothing else left for the word to mean here.
   **No preference for any input may be written into this field** — not a control, a key, a click or a
   choice among several — and the act's form and its label go to the described group at step 19,
   described and not judged.

7. **Place both arrivals, and take the second on a won playthrough.** *Applies P7.* Two lines:
   `arrival ∈ {before_first_contest, after_playthrough}, present ∈ {present, absent}, ended_by`. The
   second line is written only where `ended_by = win`. A loss-return is a different subject and a
   perfect one is not evidence here — this is exactly why the arrival is taken on a won playthrough
   and never on a loss. A **reopen** arrival — what closing the window and opening the address again
   lands in — has **no seat in this count**, carries no cost verdict, and is written to the described
   group. The arrival census is therefore recorded **open, not closed**, and this method may not close
   it by assigning the reopen arrival a seat.

8. **Record the cost at each arrival, as a price on the reaching and not on the reached.** *Applies
   P8.* One line per arrival: `arrival, spent, waited_out, earned_first, attempt_limit,
   condition_satisfied_first` — five lookable-for shapes, each `found` or `not_found`. Cost is a
   property of the arriving event, which is why it can be asked of the second arrival at all; a cost
   readable only as a property of the state itself would be indistinguishable from the state simply
   being different. Both arrivals are priced, not only the first.

9. **Inspect what stands on the state, over the enumerated four and no further.** *Applies P9, and the
   knowledge's gap on the general clause.* Four lines: `score_to_show`, `kept_record`,
   `settings_panel`, `continue_or_load_slot`, each `present` or `absent` **on** the state. This is a
   look for things *standing on* it, which P9 keeps distinct from things reachable *from* it. Then
   write `general_no_additions: unrun`. **The general no-additions check is not run and is not a
   pass.** The knowledge supplies no presupposition that the state's contents are enumerable in
   general — only over these four — so this inspection is complete over the four and silent past them.
   Anything else found standing there is written to the described group and **scored nowhere**; this
   method may be given no rule for it, and none may be borrowed from the registry.

10. **Check the one permitted member as a reach, and never as content.** *Applies P9 and P10.* One
    line: `reached_from ∈ {yes, no}, place_unchanged ∈ {yes, no}`, where `place_unchanged` is read on
    the three samenesses the corpus states — the same place, the same words, the same going back to
    where you were. P10 is what makes the second field askable: the explaining place is one object with
    an identity independent of the route taken into it, and without that the check would quietly shrink
    to the reach alone. **Not one word of what the place says is copied here or checked here.** If the
    build has written a second, separate explanation into the state, write it to the described group
    with **no owner named** and set `duplication_verdict: unrun` — the sameness-of-place presupposition
    is enough to *observe* the second explanation and supplies no owner for the verdict, so this method
    routes it to neither identity and fails no build on it.

11. **Pre-register each check's failing shape before running it.** *Applies P13 and P3.* Beside
    **U1–U6** and **D**, write the observable shape on a built run that makes that check come back
    **no**; then run it and record what it came back no on. The thing inspected is the build, not the
    reader: "there is a start screen and it seems fine" is not an answer any of these accept, and a run
    that named no shape it was looking for has produced a verdict rather than a check. The shape is
    written before the run because a shape written afterwards can always be made to match what was
    found.

12. **Check U1 — arrival and beginning are one event.** *Shape 1, read off step 1.* Read `state_id`
    and `named_afterwards`. **Failing shape:** opening the address puts the player in contest one; or a
    `state_id` opened only after contest one had already been entered — a name given to a frame that
    went past. A build whose splash *looks* like a beginning screen comes back no here when the record
    shows it was named afterwards, and a state opened first and still bare passes U1 and is scored
    separately at U3 and U5. The two failures must be able to come apart, and this check is what keeps
    them apart.

13. **Check U2 — something other than a deliberate act of the player's leaves it.** *Shape 2, read off
    steps 5 and 6.* Two halves, both owed. **Positive:** at least one route with `authored_by =
    player` leads out into the first contest. **Negative:** no route carries `authored_by =
    not_player`. **Failing shape:** a timer, an auto-start, a splash that expires, anything that begins
    the contest on the player's behalf — and a second route out that merely happens to be *slower* is
    still a second route out. **Where step 5 recorded `not_enumerable`, the negative half stands
    `unrun` and U2 does not pass**, because the positive half alone is satisfied by exactly the
    splash-frame build the negative half exists to catch. An `unrun` negative half is not a held
    negative half.

14. **Check U3 — something is at stake on it.** *Shape 3, read off step 4.* Read the four absence rows.
    Any row `not_held` is the failure. **Failing shape:** a life total standing, capacity spent, an
    opponent drawn opposite, a battle open — at the opening instant. A row whose `read_at` is
    `after_waiting` is not evidence of holding: a state that becomes empty, or that is empty only until
    something elapses, has been watched and not checked. A row whose vocabulary arrived `not_supplied`
    at step 3 stands `unrun`, and U3 does not pass over it.

15. **Check U4 — it is not reached again when the playthrough is over.** *Shape 4, read off step 7.*
    **Failing shape:** winning the third loops straight back into contest one; the `after_playthrough`
    arrival absent. This check is run on a **won** playthrough and on nothing else — a perfect
    loss-return neither satisfies it nor bears on it, which is precisely why this shape survives a
    neighbouring identity's clean pass. A record whose second arrival was taken on a loss has not run
    U4; it stands `unrun`.

16. **Check U5 — something stands on it that the game does not have.** *Shape 5, read off step 9.*
    **Failing shape:** a score, a kept record, a settings panel, a continue-or-load slot, present on
    the state. Exhaustive over those four and silent past them. U5's pass is a pass over the four named
    things and is **not** a general emptiness verdict; the record must not be written in a way that
    lets it be read as one, and `general_no_additions: unrun` travels beside it wherever U5 is
    reported.

17. **Check U6 — reaching it costs something.** *Shape 6, read off step 8.* **Failing shape:** at
    either arrival, something spent, something waited out, something earned first, an attempt limit, a
    condition to satisfy before the state is available. Both arrivals are in scope; a build that is
    free at the first arrival and charges at the second fails U6.

18. **Run D, the defeater, against the build's own carriers — and let it defeat the task, not the
    build.** *Applies P11.* Ask of **this** build's arrangement whether the three costs the corpus
    prices are real in it: whether it has a first announcement that would stand at the opening;
    whether its explaining place can be entered only over a standing battle; whether opening the
    address begins a turn. D does not need the unbegun state to exist, so **it may be run first**, and
    where the carriers permit it should be — a `defeated` reached after U1–U6 were scored must strike
    those scores rather than sit beside them, since the task requires the six left unscored. If
    **none** of the three is real, record `defeated — the three costs are not real in this build` and
    **stop**: the separation repairs nothing here, the goal is wrong for this build, and U1–U6 are not
    scored because they have no subject. Do **not** build the state anyway and do **not** fail the
    build. **The degradation is named and not absorbed:** where the build's carriers do not disclose
    the three, D stands `unrun` — never answered from anybody's preference for a start screen, since
    wanting one is not evidence that the costs are real, and an opinion about whether the aim is worth
    having is the exact thing this step forbids. An `unrun` D is **not** a `not defeated`: the six may
    still be run, and the record must carry that the task's applicability to this build was never
    established.

19. **Emit the unbegun-state record in two field groups that never mix.** *Applies P14 and P15.*
    **Scored:** whether a state exists that is not the game running and how it was identified at the
    opening instant; each of the four absences, held or not held; that an act of the player's leads out,
    and every other route out found, each named; both arrivals, each present or absent, the second
    taken on a won playthrough; the cost observed at each arrival; the four named things, each present
    or absent on the state; the explaining place, reached from here or not, and unchanged or not; D's
    result; and the check's result **with every `unrun` item named**. **Described and not judged:** what
    the leaving act is and what its label says; whatever is drawn on the state, with the note that **no
    standing identity governs its arrangement**; whether the after-arrival is the same state or a second
    occupancy and whether it offers anything different; what reopening the address after closing the
    window lands in; any clock, timer or countdown observed on the state; anything standing there
    besides the four named things; and a second, separate explanation if one was found, recorded with
    no owner named. Every scored field carries **three** states and not two — `held`/`not_held`/`unrun`,
    or `pass`/`fail`/`unrun` — because with only two available each `unrun` would have to be written as
    a pass, which is the precise conversion this chain forbids; the third state is what keeps the other
    two honest. The two groups never mix, and no described field may be promoted into the scored group
    by a later reader. **One honest edge is carried in the record itself:** the explaining-place reach
    is a scored field with **no shape among the six**, so it is a record entry the verdict does not
    consume — reported, and not folded into the six-shape verdict, which is exhaustive over the six and
    over nothing else. The record's subject is that the state was **checked**; it is never evidence that
    a builder was asked to like it.

## Stop rule

Every defect is reported, and the sanctioned repairs are exactly **four**: put a state meeting the four
absences between opening the address and contest one, **and again** where the won playthrough ends; make
the player's own act the only route out by **removing** the other route; take off the state whichever of
the four named things the game does not have was found there; remove the cost of reaching it. All four
are subtractive or constructive-in-place, and that is not a stylistic preference — a failure has a
determinate shape, so removal repairs it and addition does not.

Three things are named as **not repairs**, each refused with the reason it is refused, because each is
the reflex that undoes the aim rather than meeting it:

- **Lengthening the splash.** A longer wait before an auto-start is still an auto-start. Nothing having
  begun is a property of an arrangement, not an interval that has not yet run out, so no length of
  interval converts into the property.
- **Leaving an auto-start in place as a fallback beside a key that also works.** Shape 2 is failed by the
  **existence** of the second route and not by the absence of the first, so adding a good route repairs
  nothing: exit-uniqueness is a property of the whole route set and never of any good member of it.
- **Writing the explanation's words into the state** instead of reaching the explaining place from it.
  That produces two explaining surfaces. It is not a cheaper way of satisfying the reach — it is the
  failure the no-additions clause already names, because the one thing permitted on this state is
  permitted precisely because it is **not on it**.

No fifth repair is sanctioned here, and a defect this method cannot repair by the four is reported as a
defect and left standing.

**D's stop:** `defeated — the three costs are not real in this build` ends the run with U1–U6 unscored.
Neither building the state anyway nor failing the build is an outcome this method has.

**The `unrun` rule, which governs every stop above:** an `unrun` check **blocks the claim that the build
was checked and never stands in for having passed**. A record carrying an `unrun` may not be reported as
a pass with a footnote, and a build may not be failed on an `unrun` either — an `unrun` is the absence of
a verdict, not a verdict of either sign.

## Note

The states below are **honest states, distinct from defects**. They record gaps in the corpus, not faults
in a build, and they are carried forward rather than closed here.

**Nine unsettleds, carried for the fifth stage running.** On each of these the knowledge presupposes
nothing and supplies nothing, so this method requires nothing and prefers nothing, and **no build may be
failed on any of them**:

1. **What the deliberate act is.** No check on the act's form exists; step 6 fills `authored_by` by
   attribution alone, and the act's form and label are described at step 19 and not judged.
2. **Whether the state has a visible form at all, and what governs it if it does.** A drawing here is
   governed by **no standing identity**, and nothing can be borrowed from the registry to govern it. A
   build with no drawing and a build with an elaborate one are treated identically by every step above;
   the drawing is described at step 19 and not judged.
3. **Whether the offer set may hold anything besides the explaining place — the raw unit's over-reach,
   stated and not repaired.** The unit as originally offered said the state is where "**anything** they
   are owed before the first decision can be offered to them"; the corpus names **exactly one** owed
   thing and adds a no-additions clause whose stated reason forbids only offers of *absent* things. That
   generality is not read in here. **`general_no_additions` is `unrun`** (step 9) and is not a pass.
4. **Which identity a duplicating build fails.** **`duplication_verdict` is `unrun`** (step 10). The
   observation is recorded with no owner named and routed to neither identity.
5. **"No clock running" — carried as derived with a thin ground, not as corpus.** The tokens *clock*,
   *timer* and *countdown* appear nowhere in the owning document, and grounding this would need a
   sentence that does not exist while dropping it would be a settlement no step of this chain is
   entitled to make. Both ways out were honestly refused upstream and the refusal is inherited here
   unchanged. **No clock check exists**: step 4 writes four rows and never five, a clock observed on the
   state is described at step 19 and never scored, and no build may be failed for having one.
   **The trap, named here because this is the stage where it would be sprung.** The load-bearing fact —
   *nothing having begun is a standing property of an arrangement, never an interval that has not yet run
   out* — reads at first glance like a ground for a no-clock clause. **It is not one and must not be used
   as one.** It forbids a state whose emptiness is constituted by an interval that has not run out; it
   says nothing whatever about a clock that starts nothing. U2 refuses a *timer that starts the contest*
   on the deliberate-act clause and on no no-clock clause. The two claims are different and are not
   merged by this method, nor may they be merged by the stage after it.
6. **Whether the two arrivals are one state or two.** Only *satisfiable twice* is presupposed, never one
   reusable object. Step 7 may not presuppose a single reusable state, **the sameness question is not
   checked**, and any difference between the two arrivals — including a difference in what the
   after-arrival offers — is described and not scored.
7. **How it relates to closing the window.** The arrival census is **open, not closed**. A reopen arrival
   has no seat in the count, carries no cost verdict, and step 7 may not close the census by giving it
   one.
8. **Nothing about `PLAYTHROUGH`'s "widest container" sentence.** No step above reads on it, and this
   note is **not authorization for any downstream step to edit** `_identity/PLAYTHROUGH.md`. What is owed
   there is owed by a supersede-or-amendment run owning that file and its staged provenance, and by no
   step of this chain.
9. **Whether `EXPLANATION_PLACE`'s undecidable #3 is now closed.** Recorded, not acted on. Step 10
   requires the reach and the unchangedness of the place and says **nothing** about whether entry before
   the first choice is unavoidable or merely offered; that stays exactly as that identity's own sealed
   chain records it — described and not scored — and moving it is an amendment across six stages, not an
   act of applying this knowledge.

**Two further gaps disable checks and are named rather than closed by a guess.**

`exit set — not enumerable from the build's carriers` leaves **U2's negative half `unrun`**, and with it
U2 (step 13). Do not close it by watching the state for a while; the check does not weaken gracefully
here — it reverts to watching, and watching is the thing the state clause was written to refuse.

`the three costs — not disclosed by the build's carriers` leaves **D `unrun`** (step 18). Do not close it
by asking whether a start screen is wanted; a defeater answered from preference could be asserted of any
build, and it is the exact substitution step 18 forbids.

**Neither `unrun` is a pass, and neither is a failure.** Together with the three carried above, this
method can emit up to **five** `unrun` states — `general_no_additions`, `duplication_verdict`, U2's
negative half, D, and any absence row whose vocabulary arrived `not_supplied` — and every one of them
must be named in the record's check result at step 19.

Because of these nine and these two, this method fixes **what any conforming build must be checked for**
and does **not** describe a state. It cannot, because the corpus does not contain one, and inventing one
here would be manufacturing corpus a stage further from the source.

## Chain position

← appliedThrough — [unbegun_state_knowledge](../_knowledge/unbegun_state_knowledge.md)
→ developsSkill — [UNBEGUN_STATE](../_skill/UNBEGUN_STATE/SKILL.md)

That forward pointer names the terminus the **skill** step of this run generates via `/skill-creator`.
The folder `_skill/UNBEGUN_STATE/` and the file `SKILL.md` inside it are **not on disk** at the time this
method was written — the `_skill/` listing was taken at this step's own moment (28 folders) and holds no
`UNBEGUN_STATE` among them — and **this step did not create either of them**. Generating the terminus belongs
to the next step, not to this one. No `_identity`, `_goal`, `_task`, `_knowledge`, `_skill`, `_entity` or
`_artifact` file was created or edited by this step, and no game code was written.
