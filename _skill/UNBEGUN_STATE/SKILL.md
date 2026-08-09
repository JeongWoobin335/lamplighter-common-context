---
name: UNBEGUN_STATE
description: Build and check the place before the playthrough where nothing has begun - no battle open, no opponent standing, no capacity spent, nothing at stake - reached at no cost, occupied once before the first contest and again whenever the playthrough is over, left for the first contest only by one deliberate act of the player's, and closed against additions. Open the state as a record entry before one observation attaches to it; fix the opening instant and stamp every observation with it, because a state that is empty only until something elapses has been watched and not checked; import the four presence vocabularies from off this chain; write the four absences as four verdicts and never five; enumerate the exit set from the build's own carriers and record the enumeration's own state; fill authorship by attribution and never by the act's form; place both arrivals and take the second on a won playthrough; price each arrival; inspect what stands on the state over the enumerated four and no further; and check the explaining place as a reach and never as content. Then run seven checks, each with its failing shape written down before it is run - U1 arrival and beginning are one event; U2 the exit clause in two halves, the negative half owed; U3 something at stake at the opening instant; U4 not reached again when a won playthrough ends; U5 something standing on it that the game does not have; U6 reaching it costs something; D the defeater, run against the build's own carriers and never against anybody's preference for a start screen. Use when a start screen, title screen, main menu, launch screen, splash, landing state or "what the player sees before the game starts" is being built or inspected, when opening the address drops the player straight into play, when a timer or auto-start or expiring splash begins the contest on the player's behalf, when someone proposes putting a score, a saved game, a settings panel or a copy of the help text on that screen, or when winning the last contest loops straight back into the first. Reports a defect and repairs it only by the four sanctioned repairs; carries U2's negative half and D as unrun rather than guessing when the build's carriers did not disclose what they need; and describes without scoring the nine things the corpus states too little about, so no build may be failed on any of them. Does not decide what the leaving act is, does not govern what is drawn on the state, does not copy or check a word of the explaining place's content, and never asks whether a builder likes having a start screen.
---

# Unbegun state

Use this skill on a built game to check, or to build toward, **a place before the playthrough where
nothing has begun** — and to leave it for the first contest only by one deliberate act of the player's.

Its ground is a defect the corpus names in its own voice and then repairs: **opening an address is not
the same act as beginning a contest**, and letting the two be one act costs three real things — the
first announcement standing on screen before the player has looked at anything, the explaining place
having to interrupt a battle already standing in order to be entered, and a turn begun on behalf of
someone who only opened the address to see what this was.

The deliverable is an **unbegun-state record** with U1–U6 and D run against it, emitted in two field
groups that never mix.

The load-bearing distinction, and the reason this skill exists at all: **nothing having begun is a
standing property of an arrangement, never an interval that has not yet run out.** A splash frame that
lasts two seconds satisfies every temporal reading of "nothing has begun" — nothing had begun, briefly —
and fails this entirely, because a state that is empty *until* something elapses was never empty as a
condition of the build; it was empty as a moment in it. That single distinction is why every check sits
at the instant the address is opened, why nothing may be waited for to make an absence come out yes, and
why lengthening the splash is a non-repair rather than a partial one.

Its consequence, which is what makes the exit clause an instrument rather than a second requirement:
**the only way to tell an arrangement from an interval, from outside, is to ask what ends it.** A state
that anything but the player's own act can end was an interval all along, whatever it looked like at the
opening instant.

## When to use

- A start screen, title screen, main menu, launch screen, landing state or splash is being built,
  placed, or inspected.
- Opening the address puts the player straight into the first contest, and someone asks whether that is
  a problem.
- A timer, a countdown, an auto-start or an expiring splash begins the contest without the player having
  acted.
- Someone proposes putting a score, a kept record, a settings panel, a continue-or-load slot, or a copy
  of the help text onto that screen.
- Winning the last contest loops straight back into the first, with nowhere to land in between.
- A build passes every play-surface inspection in the registry and there is still nowhere the game is
  *not yet running*.

## Procedure

Every step is performed against a **built** game. Where a step's input did not arrive, the step says so
and stands `unrun` rather than reaching for a plausible rule — see *Honest states*.

1. **Open the state as a record entry before one observation attaches to it.** Write one line first:
   `state_id, opened_at, identified_as_not_the_game_running`. Everything below attaches to that
   `state_id`, and nothing may attach to a `state_id` that was not written first. The ordering carries
   the whole force of this step: the state is a fact about the build before it is a fact about anything
   standing on it, so a build with no such state and a build with an empty one must come out as two
   different records. A state pointed at *afterwards* — by naming whatever the build happened to show
   before contest one — is entered as `named_afterwards` and is **not** opened. That is a name given to
   a frame that went past, and the field exists so the two can never be written the same way.

2. **Fix the opening instant, and stamp every observation with it.** Write `opening_instant` once, as
   the moment the address is opened, and give every observation below its own
   `read_at ∈ {opening_instant, after_waiting}`. An observation carrying `after_waiting` is not weaker
   evidence — it is **not evidence for this check at all**, and is entered as `watched` rather than
   `checked`. Nothing may be waited for in order to make any observation below come out yes.

3. **Import the four presence vocabularies, and record where each arrived from.** Four lines:
   `absence_name, settled_by, arrived ∈ {supplied, not_supplied}` for *battle open*, *opponent
   standing*, *capacity spent*, *at stake*. `settled_by` names the identity **off this chain** that
   fixes what the corresponding presence is. This skill consumes all four vocabularies and can supply
   none of them; that is not a weakness, it is what makes four separate verdicts possible rather than
   one impression of emptiness. A vocabulary arriving `not_supplied` does **not** become a judgement
   call about whether the state looks empty — it fixes the state of the verdict that reads it, which
   then stands `unrun`.

4. **Write the four absences as four verdicts — four rows, and never five.** One line per absence:
   `absence_name, held ∈ {held, not_held}, read_at, settled_by`. Exactly four rows, and none may be
   added: the corpus's four are *no battle open, no opponent standing, no capacity spent, nothing at
   stake*. A clock, timer or countdown observed on the state has **no row here**; it is described at
   step 19 and never scored. See *refuses to settle* #5 for why, and for the trap that would put a fifth
   row here if it were not named.

5. **Enumerate the exit set from the build's own carriers, and record the enumeration's own state.**
   Write `exit_set_arrived ∈ {enumerable_from_carriers, not_enumerable}` first, then one line per route:
   `route_id, what_ends_the_state, authored_by`. The negative half of the exit clause is a claim over
   everything that *could* leave the state, not a report of what was seen to leave it, so it is
   answerable only where the exits are finitely enumerable by looking at what the build is made of.
   Where `exit_set_arrived = not_enumerable`, the negative half stands `unrun` and is recorded as a
   judgement call wearing the grammar of a check. Do not close it by observing the state for a while:
   with no enumerable exit set the negative half collapses into *nothing was observed to leave it while
   we were watching*, which is the watching step 2 refuses, and the splash frame that lasts two seconds
   passes by outlasting the observation.

6. **Read authorship as a field of its own, filled by attribution and not by form.**
   `authored_by ∈ {player, not_player}` on every route of step 5, settled by who caused the transition
   and never by what the transition was. The whole weight of *deliberate* is borne by attribution,
   because the corpus fixes nothing about the act's form and there is nothing else left for the word to
   mean here. No preference for any input may be written into this field — not a control, a key, a click
   or a choice among several — and the act's form and its label go to the described group at step 19.

7. **Place both arrivals, and take the second on a won playthrough.** Two lines:
   `arrival ∈ {before_first_contest, after_playthrough}, present ∈ {present, absent}, ended_by`. The
   second line is written only where `ended_by = win`. A loss-return is a different subject and a
   perfect one is not evidence here — which is exactly why the arrival is taken on a won playthrough and
   never on a loss. A **reopen** arrival — what closing the window and opening the address again lands
   in — has no seat in this count, carries no cost verdict, and is described at step 19. The arrival
   census is therefore recorded **open, not closed**, and this skill may not close it.

8. **Record the cost at each arrival, as a price on the reaching and not on the reached.** One line per
   arrival: `arrival, spent, waited_out, earned_first, attempt_limit, condition_satisfied_first` — five
   lookable-for shapes, each `found` or `not_found`. Cost is a property of the arriving event, which is
   why it can be asked of the second arrival at all; a cost readable only as a property of the state
   itself would be indistinguishable from the state simply being different. Both arrivals are priced.

9. **Inspect what stands on the state, over the enumerated four and no further.** Four lines:
   `score_to_show`, `kept_record`, `settings_panel`, `continue_or_load_slot`, each `present` or `absent`
   **on** the state. This is a look for things *standing on* it, which is a different observation from
   things reachable *from* it. Then write `general_no_additions: unrun`. The general no-additions check
   is not run and is not a pass: nothing settles that the state's contents are enumerable in general —
   only over these four — so this inspection is complete over the four and silent past them. Anything
   else found standing there is described at step 19 and **scored nowhere**.

10. **Check the one permitted member as a reach, and never as content.** One line:
    `reached_from ∈ {yes, no}, place_unchanged ∈ {yes, no}`, where `place_unchanged` is read on the
    three samenesses the corpus states — **the same place, the same words, the same going back to where
    you were**. The explaining place is one object with an identity independent of the route taken into
    it, which is what makes the second field askable at all; without it the check would quietly shrink
    to the reach alone. **Not one word of what the place says is copied here or checked here.** If the
    build has written a second, separate explanation into the state, describe it at step 19 with **no
    owner named** and set `duplication_verdict: unrun` — observing the second explanation is one thing
    and owning the verdict is another, and this skill routes it to neither identity and fails no build
    on it.

11. **Pre-register each check's failing shape before running it.** Beside **U1–U6** and **D**, write the
    observable shape on a built run that makes that check come back **no**; then run it and record what
    it came back no on. The thing inspected is the build, not the reader: "there is a start screen and it
    seems fine" is not an answer any of these accepts, and a run that named no shape it was looking for
    has produced a verdict rather than a check. The shape is written first because a shape written
    afterwards can always be made to match what was found.

12. **U1 — arrival and beginning are one event.** Read `state_id` and `named_afterwards`. *Failing
    shape:* opening the address puts the player in contest one; or a `state_id` opened only after
    contest one had already been entered — a name given to a frame that went past. A build whose splash
    *looks* like a beginning screen comes back no here when the record shows it was named afterwards,
    and a state opened first and still bare **passes U1** and is scored separately at U3 and U5. The two
    failures must be able to come apart, and U1 is what keeps them apart.

13. **U2 — something other than a deliberate act of the player's leaves it.** Two halves, both owed.
    *Positive:* at least one route with `authored_by = player` leads out into the first contest.
    *Negative:* no route carries `authored_by = not_player`. *Failing shape:* a timer, an auto-start, a
    splash that expires, anything that begins the contest on the player's behalf — and a second route
    out that merely happens to be *slower* is still a second route out. Where step 5 recorded
    `not_enumerable`, the negative half stands `unrun` and **U2 does not pass**, because the positive
    half alone is satisfied by exactly the splash-frame build the negative half exists to catch. An
    `unrun` negative half is not a held negative half.

14. **U3 — something is at stake on it.** Read the four absence rows. Any row `not_held` is the failure.
    *Failing shape:* a life total standing, capacity spent, an opponent drawn opposite, a battle open —
    at the opening instant. A row whose `read_at` is `after_waiting` is not evidence of holding: a state
    that becomes empty, or that is empty only until something elapses, has been watched and not checked.
    A row whose vocabulary arrived `not_supplied` at step 3 stands `unrun`, and U3 does not pass over it.

15. **U4 — it is not reached again when the playthrough is over.** *Failing shape:* winning the last
    contest loops straight back into contest one; the `after_playthrough` arrival absent. Run on a
    **won** playthrough and on nothing else — a perfect loss-return neither satisfies this nor bears on
    it, which is precisely why this shape survives a neighbouring identity's clean pass. A record whose
    second arrival was taken on a loss has not run U4; it stands `unrun`.

16. **U5 — something stands on it that the game does not have.** *Failing shape:* a score, a kept
    record, a settings panel, a continue-or-load slot, present on the state. Exhaustive over those four
    and silent past them. U5's pass is a pass over the four named things and is **not** a general
    emptiness verdict; the record must not be written in a way that lets it be read as one, and
    `general_no_additions: unrun` travels beside it wherever U5 is reported.

17. **U6 — reaching it costs something.** *Failing shape:* at either arrival, something spent, something
    waited out, something earned first, an attempt limit, a condition to satisfy before the state is
    available. Both arrivals are in scope; a build that is free at the first arrival and charges at the
    second fails U6.

18. **D — the defeater, run against the build's own carriers, defeating the task and not the build.**
    Ask of **this** build's arrangement whether the three costs the corpus prices are real in it:
    whether it has a first announcement that would stand at the opening; whether its explaining place
    can be entered only over a standing battle; whether opening the address begins a turn. D does not
    need the unbegun state to exist, so it **may be run first**, and where the carriers permit it should
    be — a `defeated` reached after U1–U6 were scored must **strike** those scores rather than sit beside
    them, since a defeated task leaves the six without a subject. If **none** of the three is real,
    record `defeated — the three costs are not real in this build` and **stop**: the separation repairs
    nothing here, the goal is wrong for this build, and U1–U6 are not scored. Do not build the state
    anyway and do not fail the build. Where the build's carriers do not disclose the three, D stands
    `unrun` — never answered from anybody's preference for a start screen, since wanting one is not
    evidence that the costs are real, and a defeater answered from preference could be asserted of any
    build. An `unrun` D is **not** a `not defeated`: the six may still be run, and the record must carry
    that the task's applicability to this build was never established.

19. **Emit the unbegun-state record in two field groups that never mix.**
    *Scored:* whether a state exists that is not the game running and how it was identified at the
    opening instant; each of the four absences, held or not held; that an act of the player's leads out,
    and every other route out found, each named; both arrivals, each present or absent, the second taken
    on a won playthrough; the cost observed at each arrival; the four named things, each present or
    absent on the state; the explaining place, reached from here or not, and unchanged or not; D's
    result; and the check's result **with every `unrun` item named**.
    *Described and not judged:* what the leaving act is and what its label says; whatever is drawn on the
    state, with the note that **no standing identity governs its arrangement**; whether the after-arrival
    is the same state or a second occupancy and whether it offers anything different; what reopening the
    address after closing the window lands in; **any clock, timer or countdown observed on the state**;
    anything standing there besides the four named things; and a second, separate explanation if one was
    found, recorded with no owner named.
    Every scored field carries **three** states and not two — `held`/`not_held`/`unrun`, or
    `pass`/`fail`/`unrun` — because with only two available each `unrun` would have to be written as a
    pass, which is the precise conversion this chain forbids; the third state is what keeps the other two
    honest. The two groups never mix, and no described field may be promoted into the scored group by a
    later reader.
    One honest edge is carried in the record itself: the explaining-place reach is a scored field with
    **no shape among the six**, so it is a record entry the verdict does not consume — reported, and not
    folded into the six-shape verdict, which is exhaustive over the six and over nothing else. The
    record's subject is that the state was **checked**; it is never evidence that a builder was asked to
    like it.

## Stop rule

Every defect is reported, and the sanctioned repairs are exactly **four**:

1. Put a state meeting the four absences between opening the address and contest one, **and again**
   where the won playthrough ends.
2. Make the player's own act the only route out by **removing** the other route.
3. Take off the state whichever of the four named things the game does not have was found there.
4. Remove the cost of reaching it.

All four are subtractive or constructive-in-place, and that is not a stylistic preference — a failure has
a determinate shape, so removal repairs it and addition does not.

Three things are **not repairs**, each refused with the reason it is refused, because each is the reflex
that undoes the aim rather than meeting it:

- **Lengthening the splash.** A longer wait before an auto-start is still an auto-start. Nothing having
  begun is a property of an arrangement, not an interval that has not yet run out, so no length of
  interval converts into the property.
- **Leaving an auto-start in place as a fallback beside a key that also works.** U2 is failed by the
  **existence** of the second route and not by the absence of the first, so adding a good route repairs
  nothing: exit-uniqueness is a property of the whole route set and never of any good member of it.
- **Writing the explanation's words into the state** instead of reaching the explaining place from it.
  That produces two explaining surfaces. It is not a cheaper way of satisfying the reach — it is the
  failure the no-additions clause already names, because **the one thing permitted on this state is
  permitted precisely because it is not on it.** Reaching-from and standing-on are different, and the
  no-additions clause and the single admitted member are one policy about a relation, not two policies
  traded off against each other.

No fifth repair is sanctioned, and a defect these four cannot repair is reported as a defect and left
standing.

**D's stop:** `defeated — the three costs are not real in this build` ends the run with U1–U6 unscored.
Neither building the state anyway nor failing the build is an outcome this skill has.

**The `unrun` rule, which governs every stop above:** an `unrun` check **blocks the claim that the build
was checked and never stands in for having passed**. A record carrying an `unrun` may not be reported as
a pass with a footnote, and a build may not be failed on an `unrun` either — an `unrun` is the absence of
a verdict, not a verdict of either sign.

## Honest states

Up to **five** `unrun` states can stand in one record, and every one must be named in the check result at
step 19. None is a defect and none is a pass; each records a gap in what arrived, not a fault in a build.

| `unrun` | what did not arrive | why it may not be closed here |
|---|---|---|
| `general_no_additions` (step 9) | any settlement that the state's contents are enumerable in general | the enumeration holds over the four named things only; a general verdict would read generality into a clause that does not carry it |
| `duplication_verdict` (step 10) | an owner for the verdict on a duplicating build | observing a second explanation is settled; whose failure it is is not, and inventing an owner routes a build to an identity that never claimed it |
| **U2's negative half** (steps 5, 13) | an exit set enumerable from the build's own carriers | with no enumerable exit set the check reverts to *nothing left it while we were watching* — the watching step 2 refuses, which the two-second splash outlasts |
| **D** (step 18) | the three costs, disclosed by the build's own carriers | a defeater answered from a preference for a start screen could be asserted of any build; wanting one is not evidence that the costs are real |
| any absence row whose vocabulary arrived `not_supplied` (steps 3, 14) | what the corresponding *presence* is, settled off this chain | deciding here what counts as a battle open or a capacity spent takes ownership of a rule this chain does not own |

## What this skill refuses to settle

Nine things the corpus states too little about. They are **described and not scored**, this skill is not
entitled to prefer an answer on any of them, and **no build may be failed on any of them** — a record
that fails a build on one of these has exceeded the skill. Two of the nine are **honest corrections
against the raw unit as it was originally offered**, stated plainly rather than quietly repaired.

1. **What the deliberate act is.** No check on the act's form exists; step 6 fills `authored_by` by
   attribution alone, and the act's form and label are described at step 19. Not a control, a key, a
   click, a choice among several; not whether more than one act may lead out; not what its label says.

2. **Whether the state has a visible form at all, and what governs it if it does.** A drawing here is
   governed by **no standing identity**, and nothing may be borrowed from the registry to govern it. A
   build with no drawing and a build with an elaborate one are treated identically by every step above.
   A builder is free here; a checker is silent here.

3. **Whether the offer set may hold anything besides the explaining place — the raw unit's over-reach,
   stated and not repaired.** The unit as originally offered said the state is where "**anything** they
   are owed before the first decision can be offered to them". The corpus names **exactly one** owed
   thing — the explaining place — and adds a no-additions clause whose stated reason forbids only offers
   of *absent* things. That generality is not read in here. `general_no_additions` is `unrun` (step 9)
   and is not a pass.

4. **Which identity a duplicating build fails.** `duplication_verdict` is `unrun` (step 10). The
   observation is recorded with no owner named and routed to neither identity.

5. **"No clock running" — carried as derived with a thin ground, not as corpus.** The tokens *clock*,
   *timer* and *countdown* appear nowhere in the owning document. Grounding this would need a sentence
   that does not exist; dropping it would be a settlement no stage of this chain is entitled to make.
   Both ways out were honestly refused upstream and the refusal is inherited here unchanged. So: **no
   clock check exists.** Step 4 writes four rows and never five, a clock observed on the state is
   described at step 19 and never scored, and no build may be failed for having one.

   **The trap, named here because this is where it would be sprung.** The load-bearing fact — *nothing
   having begun is a standing property of an arrangement, never an interval that has not yet run out* —
   reads at first glance like a ground for a no-clock clause. **It is not one and must not be used as
   one.** It forbids a state whose emptiness is constituted by an interval that has not run out; it says
   nothing whatever about a clock that starts nothing. U2 refuses a *timer that starts the contest* on
   the deliberate-act clause and on no no-clock clause. The two claims are different, they are not
   merged here, and merging them would manufacture a fifth absence row out of a sentence the corpus
   never wrote.

6. **Whether the two arrivals are one state or two.** Only *satisfiable twice* is settled, never one
   reusable object. Step 7 may not presuppose a single reusable state, the sameness question is not
   checked, and any difference between the two arrivals — including a difference in what the
   after-arrival offers — is described and not scored.

7. **How it relates to closing the window.** The arrival census is **open, not closed**. A reopen arrival
   has no seat in the count, carries no cost verdict, and step 7 may not close the census by giving it
   one.

8. **Nothing about `PLAYTHROUGH`'s "widest container" sentence.** No step above reads on it, and this is
   **not authorization for any run to edit** `_identity/PLAYTHROUGH.md`. What is owed there is owed by a
   supersede-or-amendment run owning that file and its staged provenance.

9. **Whether `EXPLANATION_PLACE`'s undecidable #3 is now closed.** Recorded, not acted on. Step 10
   requires the reach and the unchangedness of the place and says **nothing** about whether entry before
   the first choice is unavoidable or merely offered; that stays exactly as that identity's own sealed
   chain records it — described and not scored.

Because of these nine, this skill fixes **what any conforming build must be checked for** and does **not
describe a state**. It cannot, because the corpus does not contain one, and inventing one here would be
manufacturing corpus a stage further from the source.

## Boundary

Not the telling the explaining place owes. That place is **reached from** this state and **never
duplicated inside it** — the corpus's three clauses of sameness are *the same place, the same words, the
same going back to where you were* — and step 10 checks the reach and the unchangedness only, carrying no
copy of that content and checking not one word of it. Not the shape of a run: `PLAYTHROUGH`'s entities are
an ordered triple of contest instances with their results, and this state is where the player stands
*between* runs, outside the span on both sides. Not `BATTLE`, which the corpus excludes by definition —
here no opponent stands, so this is the opening state of nothing. Not `RESTART`: the overlap is exactly
one term, costlessness, which is why U4 is run on a **won** playthrough and a perfect loss-return neither
satisfies it nor bears on it. Not `SCENE`, whose regions are enumerated closed over the surface a turn is
played on and of which this state is none — so a drawing here is governed by no standing identity **and
this skill does not step in to govern it**. Not the rule and quantity identities, every one of which is
silent about a state in which nothing is at stake. Not the display-surface identities, whose subjects are
controls and values that do not exist here. Not the wording and material identities: any words standing
here fall under them, and that is a relation, not this skill's subject. **Not the building of a start
menu** — a requested UI is an entity, and this skill requires no menu, no options and no title. And never
taste, usability, or the claim that a start screen is nice to have.

## Derivation

[UNBEGUN_STATE](../../_identity/UNBEGUN_STATE.md) → [unbegun_state_goal](../../_goal/unbegun_state_goal.md) → [unbegun_state_task](../../_task/unbegun_state_task.md) → [unbegun_state_knowledge](../../_knowledge/unbegun_state_knowledge.md) → [unbegun_state_method](../../_method/unbegun_state_method.md) → UNBEGUN_STATE (this skill).
