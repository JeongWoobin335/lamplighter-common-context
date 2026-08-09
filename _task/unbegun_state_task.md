# Task — hold the four absences at the opening instant, let only the player's act leave, and let the check come back no

*Derived by reading [`_goal/unbegun_state_goal.md`](../_goal/unbegun_state_goal.md).*

## What action the goal requires

Ten actions, read out of the goal's two aims and the one rule about what they constitute. Every one is
performed against a **built** game and is answerable by looking at it.

1. **Find the state at the instant the address is opened, before looking at anything standing on it.**
   Settle first that the build has somewhere to be that is **not the game running** — a state that is
   not a contest and not a screen inside one — and only then inspect what is on it. A state pointed at
   afterwards, by naming whatever the build happened to show before contest one, is not this state; it
   is a name given after the fact to a frame that went past. The first failure the goal names is
   *arrival and beginning are one event*, and it is caught by looking for the state at the opening
   instant, not by finding something that looked like a beginning screen.

2. **Check the four absences, at that instant, without watching anything happen.** No battle open, no
   opponent standing, no capacity spent, nothing at stake. These are the corpus's four, and the goal
   aims at these four deliberately (see *What this task does not settle* #5). Each is checked as a
   **condition of the build** and not as a moment in it: a state that becomes empty, or that is empty
   only until something elapses, has not been checked — it has been watched. Nothing may be waited for
   in order to make this step come out yes.

3. **Require that one deliberate act of the player's leaves it, and that nothing else does.** Two
   obligations, both owed. Positively: an act of the player's leads out of the state into the first
   contest. Negatively: **no other route out exists** — no timer, no auto-start, no splash that
   expires, nothing that begins the contest on the player's behalf. The negative half is what makes
   step 2 testable at all: *nothing has begun* on its own is satisfied by a splash frame that lasts two
   seconds and then starts the game, and only the exit clause gives that failure a shape to look for.
   A second route out that merely happens to be slower is still a second route out. What the act **is**
   — control, key, click, one of several — is not checked here; see #1 below.

4. **Check both arrivals, not one.** The state is occupied on **both** sides of a run: once before the
   first contest, and again whenever the playthrough is over. Winning the third must not loop straight
   back into contest one. This step is run on a **won** playthrough and never on a loss — a loss-return
   is a different subject and a perfect one says nothing about where a won playthrough lands.

5. **Check that reaching it costs nothing, at each arrival.** Nothing spent, nothing waited out,
   nothing earned first, no attempt limit, no condition to satisfy before the state is available. Cost
   is checked at both arrivals of step 4 and not only at the first.

6. **Check the enumerated emptiness, and go exactly that far.** Look on the state for the four things
   the game does not have: a score to show, a kept record, a settings panel, a continue-or-load slot.
   Finding any of the four is a failure. **The general clause is not checked here.** Whether the state
   may hold some other thing the game genuinely does have is unsettled (#3), so this step is run
   against the enumerated four and must not be widened into a general emptiness verdict; anything else
   found standing there is recorded and not scored.

7. **Check the one permitted member as a reach, and never as content.** The explaining place is
   *reached from* the state, the place itself unchanged — the same place, the same words, the same
   going back to where you were. What is checked is the **reach**: that from this state the explaining
   place can be entered and that entering it does not change it. What is **not** checked, here or ever,
   is a word of what it says — this task carries no copy of that content. If the build has written a
   second, separate explanation into the state, that is recorded as an observation; which identity such
   a build fails is not decided by this task (#4).

8. **Run the defeater before or against the check, and let it defeat the task rather than the build.**
   The goal rests on three costs the corpus prices for letting arriving and beginning be one act: the
   first announcement standing on screen before the player has looked at anything; the explaining place
   having to interrupt a battle already standing in order to be entered; and a turn begun on behalf of
   someone who only opened the address to see what this was. Ask of **this** build's own arrangement
   whether those three costs are real in it — whether it has a first announcement that would stand at
   the opening, whether its explaining place can be entered only over a standing battle, whether
   opening the address begins a turn. If **none** of the three is real here, the separation this task
   requires repairs nothing, the goal is wrong for this build, and the honest outcome is to record
   *defeated — the three costs are not real in this build* and **stop**, with the six shapes of step 9
   left unscored. Do not build the state anyway, and do not fail the build. The defeater is decidable
   from the build's own carriers; it is never run against anybody's preference for a start screen, and
   wanting one is not evidence that the costs are real.

9. **Run the check on the build, and let it come back no.** Ask the one inspectable question: *is
   there a place before the playthrough where nothing has begun, left only by the player's own act?*
   Six failure shapes are what to look for, one per shape the goal carries:

   | shape | what to look for | step it is checked at |
   |---|---|---|
   | 1 | opening the address puts the player in contest one — arrival and beginning are one event | 1 |
   | 2 | something other than a deliberate act of the player's leaves it — a timer, an auto-start, a splash that expires | 3 |
   | 3 | something is at stake on it — a life total standing, capacity spent, an opponent drawn opposite, a battle open | 2 |
   | 4 | it is not reached again when the playthrough is over | 4 |
   | 5 | something stands on it that the game does not have — a score, a kept record, a settings panel, a continue-or-load slot | 6 |
   | 6 | reaching it costs something | 5 |

   **All six are invisible to every other identity in this registry**, so a build that passes every
   other check standing here may still fail this one, and this check must be allowed to fail it. Shape
   4 additionally survives a **perfect** loss-return, which is why step 4 is run on a won playthrough.

   **Repair only in these four ways**: put a state meeting the four absences between opening the
   address and contest one, and again where the won playthrough ends; make the player's own act the
   only route out by **removing** the other route; take off the state whichever of the four named
   things the game does not have was found there; remove the cost of reaching it. Three things are
   named here as **not** repairs, because each is the reflex that undoes the aim: lengthening the
   splash, since a longer wait before an auto-start is still an auto-start; leaving an auto-start in
   place as a fallback beside a key that also works, since shape 2 is failed by the existence of the
   second route and not by the absence of the first; and writing the explanation's words into the state
   instead of reaching the explaining place from it, which produces two explaining surfaces — a
   different thing from satisfying this.

10. **Emit the unbegun-state record**, in two groups of fields that never mix. **Scored:** whether a
    state exists that is not the game running and how it was identified at the opening instant; each of
    the four absences, held or not held; that an act of the player's leads out, and every other route
    out found, each named; both arrivals, each present or absent, the second taken on a won
    playthrough; the cost observed at each arrival; the four named things, each present or absent on
    the state; the explaining place, reached from here or not, and unchanged or not; the defeater's
    result; and the check's result with every `unrun` item named. **Described and not judged:** what
    the leaving act is and what its label says; whatever is drawn on the state, with the note that no
    standing identity governs its arrangement; whether the after-arrival is the same state or a second
    occupancy and whether it offers anything different; what reopening the address after closing the
    window lands in; any clock, timer or countdown observed on the state; anything standing there
    besides the four named things; and a second, separate explanation if one was found, recorded with
    no owner named. The record is evidence that the state was **checked**, never evidence that a
    builder was asked to like it.

## What the task is not

Not the telling the explaining place owes — `EXPLANATION_PLACE` owns the five acts explained and the
numeral convention stated, and step 7 checks the **reach** and carries no copy of that content; a build
may pass this task with that one perfectly unsatisfied, and the reverse. Not the shape of a run —
`PLAYTHROUGH`, whose entities are an ordered triple of contest instances with their results, in which
nothing this task inspects could sit; this state is where the player is *between* runs. Not what
happens once two sides face each other — `BATTLE`, which the corpus excludes by definition; here no
opponent stands, so this is the opening state of nothing. Not what a loss returns to — `RESTART`; the
overlap is exactly one term, costlessness, and step 4 is deliberately run on a won playthrough for that
reason. Not the play screen — `SCENE`, whose regions are enumerated closed over the surface a turn is
played on, and this state is none of them; if a build draws something here, no standing identity
governs its arrangement **and this task does not step in to govern it**. Not any of the rule and
quantity identities — `TURN`, `TURN_BOUNDARY`, `RESOLUTION_ORDER`, `CAPACITY`, `HARM`, `GUARD`, `LIFE`,
`LINGERING_EFFECT`, `ANNOUNCEMENT`, `CANCELLATION`, `PREPARATION_MULTI_TURN_ACT`, `OPPONENT_ORDER`,
`WIN_CONDITION`, `QUESTION_INESCAPABILITY` — every one of which is silent about a state in which nothing
is at stake. Not the display-surface identities — `ACTION_BAND`, `NUMERAL_KIND_DISCRIMINATION`,
`ACCOMPANYING_PROPORTION` — all conditions on controls and values that do not exist here. Not the
wording and material identities — `COMPOSED_LINE`, `PLAYER_FACING_NAME`, `TYPEFACE`,
`ORIGIN_OF_VISUAL_MATERIAL`, `USAGE_TERMS`; any words standing here fall under the first two, and that
is a relation, not this task's subject. **Not the building of a start menu**: the operator's requested
UI is an entity, this task requires no menu, no options and no title, and the corpus contradicts that
request on its central point by refusing to duplicate the help. And not taste, usability, or the claim
that a start screen is nice to have — every action above is mechanical and every failure is enumerated.

## What this task does not settle, because the goal states too little

Nine, carried forward exactly as the goal carries them, so the knowledge step derives rather than
invents. On each of these the goal aims at nothing and this task therefore requires nothing, and **no
build may be failed on any of them**. Two are honest corrections against the raw unit as it was
originally offered and are restated plainly rather than quietly repaired. Where one of them disables a
check or leaves a record field described rather than judged, that consequence is stated: **an `unrun`
check blocks the claim that the build was checked and never stands in for having passed, and a
described-not-judged field is a record entry and never a verdict.**

1. **What the deliberate act is.** That one deliberate act of the player's leaves the state is required
   by step 3; nothing about its form is — not what the act is, not what it is called, not whether it is
   a control, a key, a click or a choice among several, not whether more than one act may lead out to
   the same first contest, and not what the act's own label says. *Consequence:* step 3 checks only
   that the act is the player's and that it is the only route out; **no check on the act's form exists**,
   and step 10's act field is described and not judged.

2. **Whether the state has a visible form at all, and what governs it if it does.** No drawing, layout,
   geometry, extent or words are fixed. Because `SCENE`'s regions are closed over the play surface and
   exclude this, a drawing here is governed by **no standing identity**; whether that is a registry gap
   or a deliberate silence is not stated, and this task asserts neither. *Consequence:* **no check on
   form or arrangement exists** — a build with no drawing at all and a build with an elaborate one are
   scored identically — and step 10's form field is described and not judged.

3. **Whether the offer set may hold anything besides the explaining place — the raw unit's over-reach,
   stated and not repaired.** The exclusion list is specific ("no score to show, no record to keep, no
   settings to offer and no saved game to resume") and so is its stated reason ("a threshold that
   offers them would be offering things the game **does not have**"), which read that way forbids only
   offers of *absent* things; the sentence opening the paragraph is general — "**Nothing else may be
   added to that place because there is room.**" The raw unit as originally offered over-reaches its
   source here: it said the state is where "**anything** they are owed before the first decision can be
   offered to them", where the corpus names **exactly one** owed thing and adds a no-additions clause.
   This task does not read that generality into the corpus. *Consequence:* step 6 runs against the
   enumerated four only; **the general no-additions check is `unrun`**, and it is not a pass. Anything
   else found standing on the state is recorded and not scored.

4. **Which identity a duplicating build fails.** That the explaining place is *reached from* here and
   unchanged is settled and checked at step 7. What verdict a build earns if it writes a second,
   separate explanation into the state — whether it fails the no-additions clause, or
   `EXPLANATION_PLACE`'s single-place requirement, or both — is not stated, and no owner is invented
   here. *Consequence:* **the duplication check is `unrun`**; the observation is recorded with no owner
   named and no build is failed on it by this task.

5. **"No clock running" — carried as derived with a thin ground, not as corpus.** The raw unit's four
   negatives and the corpus's four are not the same four. The corpus gives *no battle open, no opponent
   stands, no capacity spent, nothing at stake*; the raw unit gave *nothing at stake, nothing open,
   nothing spent, no clock running*, and **"no clock running" has no direct corpus sentence behind it**
   — the tokens *clock*, *timer* and *countdown* were confirmed to appear nowhere in the owning
   document. The goal offers this step two ways out, ground it or drop it, and **this task can honestly
   take neither**: grounding it would need a corpus sentence that does not exist, and dropping it would
   be a settlement this step is not entitled to make. So it is carried. *Consequence:* step 2's absence
   check enumerates **four and not five**; **no clock check exists**, a clock observed on the state is
   recorded and never scored, and no build may be failed for having one. Note that shape 2 already
   refuses a *timer that starts the contest*, on the deliberate-act clause and not on any no-clock
   clause; the two claims are different and must not be merged.

6. **Whether the two arrivals are one state or two.** Whether the after-arrival is numerically the same
   state as the before-arrival, or a second occupancy of the same requirement, is not stated — nor
   whether the after-arrival may differ in what it offers, the player having now seen the game.
   *Consequence:* step 4 checks that a state meeting steps 2 and 3 is reached on both sides and stops
   there; **the sameness question is not checked**, and a difference between the two arrivals is
   recorded and not scored.

7. **How it relates to closing the window.** The corpus says elsewhere that "closing the window returns
   to the beginning" and "There is nothing to save either". Whether reopening the address lands in the
   unbegun state, and whether that arrival is the "once, before the first contest" arrival or a third
   case, is not stated. *Consequence:* the arrival census in step 10 is left **open**, not closed —
   steps 4 and 5 are run on the two arrivals the corpus names, and a reopen arrival is recorded with no
   cost verdict and no place in the count.

8. **Nothing about `PLAYTHROUGH`'s "widest container" sentence.** It is under mild pressure from an
   amendment that puts a place outside the run on both sides, and it may well need no change at all. No
   action of this task reads on it, and this note is **not authorization for any downstream step to
   edit** `_identity/PLAYTHROUGH.md`. What is owed there is owed by a supersede-or-amendment run owning
   that file and its staged provenance, and by no step of this chain.

9. **Whether `EXPLANATION_PLACE`'s undecidable #3 is now closed.** The corpus does say "Entering it is
   therefore never unavoidable", which reads directly on that open question — but that identity and its
   sealed chain currently carry it as *described and not scored*, and changing that is an amendment
   moving across six stages at once, not an act of deriving this task. Recorded, not acted on.
   *Consequence:* step 7 requires the **reach** and requires nothing about whether entry is unavoidable
   or merely offered; that is recorded there without being scored, exactly as that chain already
   records it.

## Chain position

← requiresTask — [unbegun_state_goal](../_goal/unbegun_state_goal.md)
→ requiresKnowledge — [unbegun_state_knowledge](../_knowledge/unbegun_state_knowledge.md)

That forward pointer names the destination the **knowledge** step of this run derives. The file is **not
on disk** at the time this task was written — the `_knowledge/` listing was re-taken at this step's own
moment and holds no `unbegun_state_knowledge.md` — and **this step did not create it**. Writing it
belongs to the next step, not to this one. No `_identity`, `_goal`, `_knowledge`, `_method`, `_skill`,
`_entity` or `_artifact` file was created or edited by this step, and no game code was written.
