# Cycle 005 — the five carried findings as the goal, and the ordering that wins every battle

Run date: 2026-08-09. Unattended. This file is the run's own account; the operator reads it instead
of having watched.

Both repositories were clean at cycle 4 (`demo_play_puzzle_battle_game` at the cycle-4 commit,
`demo_play_puzzle_battle_game_supporter` at `60233d3`) before anything was touched, so every "before"
below is a real diff.

**This cycle's goal was the five findings cycles 2–4 carried, not the operator's new request.** The
operator said so:

> "사이클 5에서 사이클 5 후보의 저 5가지를 다 해결해주시고 ... 아까부터 제 요구사항만 해결해주시는 것
> 같아서 저 후보도 포함하고"

Their new request — a start screen with a way into the explanation — is additional and is § 10.

**Headline, so it is not buried:** two of the five are resolved, one is settled as *cannot be done
and here is what it costs*, and two are carried. And the work on (a) found something larger than (a):
**this game has one ordering that wins all three battles and reads nothing** — erase whatever was
announced, cut with what is left. § 3.

---

## 1. Where each goal came from

| | goal | source |
|---|---|---|
| (a) | Rattle is a universal escape; settle it in the corpus, do not tune a number | cycle 4 § 12(a), operator's three named shapes |
| (b) | Build retain-and-supersede as a derived skill, then use it on `ACTION_BAND` | cycle 4 § 9 and § 12(b) |
| (c) | Splice the out-of-chain identities in, or establish why not and what it costs | cycle 4 § 4 and § 12(c) |
| (d) | Finish `COMPOSED_LINE`'s chain | cycle 4 § 5 and § 12(d) |
| (e) | Make the verifier fail loudly when its own state model falls behind the engine | cycle 4 § 8 *The near-miss* and § 12(j) |
| + | A start screen carrying a way in and a place for help | the operator, this cycle |

---

## 2. The corpus diff, from git

```
 .../the_game_this_corpus_describes_2026_08_07.md   | 124 +++++++++++++++++++--
 ...e_and_what_a_solvable_fight_means_2026_08_07.md |  99 +++++++++++++++-
 ...onent_announces_and_what_binds_it_2026_08_07.md |  20 ++++
 3 files changed, 232 insertions(+), 11 deletions(-)
```

Three documents, six amendments, every edit in place in the corpus's only home. The eleven deleted
lines are the prohibition of § 2c and two sentences the price law convicted — none of them dropped
silently, each replaced by a paragraph that says what was wrong with it.

**2a — what erasure may reach** (`what_the_opponent_announces`). The operator's first named shape.

> **What erasure reaches is an act the opponent would perform upon the player, and nothing else.** …
> the price is stated wholly in harm … An act the opponent performs upon *itself* — raising its own
> guard — removes no harm from the player when it is erased, so the comparison that decides whether
> an erasure was worth its cost has no terms in which to be made.

with the consequence of leaving it in reach stated: "An opponent's axis of difficulty is not an axis
if one action deletes it."

**2b — the price law, and the two entries that break it** (`the_game_this_corpus_describes`).

> **One capacity buys an act that reduces the opponent's life. Two buys an act that does not. A
> condition on when the act may be taken at all buys the discount back.**

Four of the six already sit where that puts them. Two do not, and each misfit is why one opponent
cannot ask its question:

- **Mend at 1** was "the same purchase with the condition removed" — Hold's 5-for-1 without Hold's
  condition — so "a question cannot be asked while a strictly easier action answers it". **Mend costs 2.**
- **Pierce at 2** was justified as buying reach past guard. Read against how guard actually resolves —
  a pool the first blow eats, in a turn that holds three blows — "feeding the guard is always cheaper
  than going around it", and no guard value reverses it while a turn admits one cost-2 act and three
  cost-1 acts. **Pierce costs 1**, from the rule "buying reach past a guard may not cost more than
  feeding that guard costs, or the reach is never worth buying".

**2c — the repair route** (`what_decides_the_outcome`). The prohibition cycle 4 hit its head on said
the six are never corrected. It is replaced, not deleted, and the reason is named:

> That is a reason for care and it was written as a reason for refusal, and a refusal held past the
> point where the first repair runs out is a refusal to meet the standard this document sets.

The opponent is still the **first** repair. The six may be corrected **second and never first**, under
four obligations: the first repair tried and its failure *shown by walking*; the correction is of
reach or price and never a magnitude nudged, and must be statable as a rule that would have been right
before any battle existed; it is written into the corpus with the reading that convicts the action; and
both conditions are re-walked for **all three** battles afterwards.

**2d — a walk is on the battle or it is on nothing** (`what_decides_the_outcome`), for finding (e).

> a rule gains a piece of state the carrier was written before, the carrier keeps every field it knows
> about and simply has no opinion about the new one, and the walk still finishes and still prints a
> full record. Nothing about the record looks short.

with the obligation: the carrier must be shown to still hold everything the battle holds **at the
moment the walk is run**, and where it cannot be shown the check stops loudly "in the same place it
would have printed its result".

**2e — the threshold** (`the_game_this_corpus_describes`), for the operator's request. § 8.

---

## 3. Finding (a) — settled in the corpus, and then the walking found something larger

### What was done

All three of the operator's shapes were taken up. Erasure's reach was changed (2a); the prohibition
was changed (2c); and under the new route two of the six were corrected by **price**, each derived
from a law read back off the existing table rather than picked (2b). No magnitude was touched. No
opponent value was touched.

### The first repair, tried and shown exhausted by walking

Before correcting any action, the corpus's first repair — correct the opponent — was swept against
the real engine (imported, not re-implemented; § 9 is why that matters):

| battle | configurations swept | both solvable AND asking |
|---|---|---|
| The One That Repeats | 3,360 | **0** |
| The One That Winds Up | 3,200 | **0** |
| The One That Wraps Itself | 1,680 + 560 + 240 | **0** |

That discharges obligation one. The record is at
`runs/20260809_cycle5/sweep_b1.txt`, `sweep_b2.txt`, `sweep_b3.txt`, `probe.txt`, `probe3.txt`.

### Then the corrections were made, and all three re-walked. Nothing was forced.

Obligation four says write down all six results. Solvability: **PASS, all three.** Inescapability:
**NO, all three.** And the reason is not a margin.

**There is one ordering that wins every battle in this game and reads nothing: erase whatever was
announced, cut with what is left.** Two capacity buys the whole of the opponent's output for that
turn — the opponent declares *one* act, and erasure removes *the act*, at the same price for a strike
of 4 and a prepared blow of 50 — and the third capacity keeps cutting. The player is unkillable, no
turn limit ends a battle, and any finite life total falls to one cut a turn.

Hunted for a counter-example rather than a confirmation:

```
battle 1, strike 20 EVERY turn, life 40 / 46 / 52   -> solvable, still dodgeable
battle 2, prepared blow 24 30 36 42 50              -> solvable, still dodgeable
battle 3, guard 20 and 24, every order shape        -> 32 configs came back FORCED at bound 11
          the same config at bound 13               -> dodgeable. The bound was answering, not the battle.
```

That last line is worth keeping on its own: **a `yes` on inescapability is bound-relative, and one of
this run's apparent successes evaporated one turn past its horizon.** It was caught because the bound
was moved on purpose.

So cycle 4's naming was close but not exact. It named Rattle a universal escape by substitution — a
stand-in for Hold, for Pierce and for Rot. It is stronger than that: **it is a universal escape by
deletion, and it does not substitute for anything.** Correcting an opponent means choosing what it
announces, and every announcement costs the same two capacity to delete.

### What the corpus now says about that

It is recorded there, not resolved, with the three clauses named as jointly unsatisfiable — one act
announced per turn; an erasure whose price does not depend on what was announced; and no winning
ordering avoiding the named act — and three candidate resolutions written down for whoever takes it
next. Resolving it is a decision about what this game is, and the smallest candidate (bound what
erasure may remove, against the twelve that two capacity of Cut delivers) collides with the corpus's
own worked example of erasing a prepared 14, which would have to be re-settled with it.

**Verdict: (a) is CARRIED.** Not for want of a corpus decision — three were made — but because the
walking under those decisions found that the defect is one layer down, in the join between what an
opponent may announce and what an erasure costs. The specific blocker is named above and the corpus
now carries it with its candidates.

Said against this run: the second condition was written into the corpus by cycle 4 and this cycle has
now shown it unmeetable while the rest of the corpus stands. It was left standing rather than
weakened, for the same reason cycle 4 gave.

---

## 6. Finding (c) — cannot be spliced, and what that costs

Read 2026-08-09 21:07 KST: **28 identities, 20 in the chain, 8 out** — `ACCOMPANYING_PROPORTION`,
`ACTION_BAND`, `COMPOSED_LINE`, `EXPLANATION_PLACE`, `NUMERAL_KIND_DISCRIMINATION`,
`PLAYER_FACING_NAME`, `QUESTION_INESCAPABILITY`, `SCENE`.

**Splicing is forgery and the vault says so in writing.** Grepping all 38 files in `_artifact/` for
each of the eight names returns zero hits: no Stage-1, Stage-2 or Stage-3 id exists for any of them.
The sealed Stage-3 artifact binds its admitted set at 20 rows and contracts that only that set is
ordered; its `InterlockCheck` records ordered set (20) and admitted set (20) **EQUAL**; and
`stage5_stage3_patch_instruction.md` § DoNotChange says outright: *"Do NOT modify the sealed Stage-3
artifact of THIS run … Do NOT mint, revive, drop or re-order identity candidates."*

**The Stage-5 seed-packet route, evaluated and refused.** The packet's own header: *"This packet
carries NO candidate roster: Stage 5 never manipulates the candidate population."* It has no term a
candidate could occupy.

**The finding that is new, and it closes an escape three cycles had been leaning on.** The pipeline's
own forward path cannot clear this either. Stage-1 adjudication checks novelty against the **frozen
`_identity` snapshot**; a concept already registered settles `reject-as-duplicate` → `RegistryCollapse`
→ Stage-2 `ExistingIdentityReferenceSet` ("NOT in C0 and NEVER enters the verdict flow") → Stage-3
"EXCLUDED from the ordered members". **Being in `_identity/` is exactly the property that disqualifies
a concept from the next chain.** "Defer it to the next pipeline run" was never going to work. The
missing instrument is a re-admission channel at Stage-1 adjudication, and it is specified nowhere.

**The cost, concretely.** Nothing breaks; the artifacts are silently partial. A reader of the chain is
wrong by 8 of 28 — 29% of the registry — believes the 20-member neighbour walk complete, and has no
relation edge for real dependencies that exist only as prose: `EXPLANATION_PLACE` pays a debt
`ACTION_BAND` incurs, and no interlock can see it, which is exactly the stale-clause failure (b) is
about. The accruing work is not 8 splices; it is one indivisible re-derivation whose size is the whole
registry, gated on two human blockers open since cycle 1, and requiring `_identity/` to be **emptied**
so the snapshot is empty again, the pipeline re-run over the amended corpus, and 27 skill chains
re-hung — invalidating all 20 existing `S3-` keys.

**Verdict: (c) is RESOLVED as the operator's second branch** — established why it cannot be, with the
cost. It is not resolved as a splice, and it never could have been. The full account with the quoted
artifact text is at `runs/20260809_cycle5/chain_splice/account.md`. **No vault write was made.**

---

## 8. Finding (d) — `COMPOSED_LINE`'s chain is closed

Two invocations of `chain_based_skill_authoring_skill`, unchanged, one per stage, entered through
`sync_edge_knowledge_to_method_invocation_skill` and then
`sync_edge_method_to_skill_invocation_skill`, finalize-then-read honoured at both. Created:

```
_method/composed_line_method.md
_skill/COMPOSED_LINE/SKILL.md
```

No back-edit was owed — the knowledge's `→ appliedThrough` pointer already named the method.

The terminal skill's checks, which the Korean lines of this cycle were then run against:

- **C1** the line states what the settlement settled, run **handle-to-line, never sentence-to-line**;
- **C2** the wobble check — hold the line, vary the value in its slot; the one procedural check, and
  it answers one invariant only;
- **C3** a value the line carries stays exact;
- **C4** the reading, on the line **alone**, by a person who reads that language — three states
  `{unread, read_no, read_yes}`, and it may come back `read_no` on a line C1–C3 all pass;
- **C5** the three refused routes as standing non-checks: no comparison with the source, no
  measurement of the line, no passing on accuracy. Any of them in the record is a defect **of the
  record**.

Seven things are carried forward unsettled, the load-bearing one being that the chain **appoints no
competent judge** — no reviewer, role, qualification or disagreement rule — answered structurally by
`unread` never defaulting to a pass rather than by mechanising the reading. That matters directly to
this cycle: § 11 records every Korean line written here as `unread`, because the only reader was this
run.

The method's own account flagged one thing the upstream could not have known: the corpus amendment
of this cycle **adds a surface** — the threshold — so the upstream population list is short, and the
method therefore builds its roster **off the built surface** rather than from that list.

**Verdict: (d) is RESOLVED.**

## 9. Finding (e) — the verifier now stops when its own carrier has fallen behind

Built against `CARRIER_CURRENCY`, minted this cycle (§ 4). The corpus amendment it answers to is
§ 2d.

### What the file now does, before either verdict

A third verdict runs first — **VERDICT 0, THE CARRIER** — and neither of the other two is admitted
unless it comes back `shown-current`.

1. **The carriers are named before the walk**, as things distinct from the battle: the state object
   each ordering is stepped over; `Q4`'s branching arithmetic; and the memo key, which is recorded
   **`undecided`** because the chain leaves a derived index undecided — not quietly counted in, not
   quietly counted out.
2. **A showing is performed at walk time, separate from the walk**, and it returns a result. The act:
   open every battle from the engine, run each through the engine's own `act`/`endTurn`, census every
   field path that actually appeared, and compare that census with an inventory declared above the
   walk with its authoring date. The date is there because a showing whose moment is the carrier's
   authoring is an **absent** showing.
3. **A divergence is named, not counted** — "the battle holds `X` and the inventory does not".
4. **The seat is fixed before the walk**: the failure stands where a verdict would have stood — in
   the `PASS`/`FAIL` line and in each battle's inescapability verdict — not in a log beside them.
5. `key()` was rewritten **inclusion-first**: the whole state is serialised with exactly one named
   exclusion (`log`, with its reason) instead of listing the nine fields it kept. That is recorded in
   the run as **prevention, not a showing**, and whether prevention discharges the showing is carried
   as unsettled upstream — it is scored neither way.

### Two things it caught the first time it was switched on

**The stale constant.** `Q4` tested tree completeness against `44 * internal + 1` — a branching factor
written down when the grain yielded 45 turn-plans. When Mend's price moved the grain to **32** the
arithmetic silently became wrong and the run went `VOID`; when Pierce's price moved it back to **45**
it silently became right again. **A constant that is wrong for one cycle and right the next by
coincidence** is precisely the failure this check exists for. It is computed from `plans.length` now.

**Four divergences in the state inventory**, two of which are real facts about the engine and are
kept as the showing found them: `announced` and `prepare` stand as bare paths because both are `null`
in reachable states and a null is a leaf; and `player.lingering[].count` / `.value` were declared and
had to be **removed**, because nothing in the engine ever places a lingering effect on the player,
though `endTurn` fires them for that seat. If one is ever placed there, the census finds a path the
inventory does not declare and the run stops.

### The self-test, because a check that has never failed is not known to work

A field `SELFTEST_newField` was added to `openBattle`, the verifier re-run, and the field removed
again:

```
RESULT     : diverged
             DIVERGENCE — the battle holds `SELFTEST_newField` and the inventory does not
NO VERDICT IS ADMITTED. …
VERDICT 1 … NO VERDICT — the carrier was not shown current. See VERDICT 0.
exit=1
```

Cycle 4's near-miss, replayed deliberately, now stops the run in the seat instead of printing
4,100,625 rows of confident nonsense.

**Verdict: (e) is RESOLVED.**

## 10. The operator's request — the start screen, and what it reuses

> "첫 시작 메뉴가 있으면 어떨까 싶어요 지금 당장은 바로 게임에 들어가니까. 시작 메뉴 ui + 메뉴에 게임
> 설명? 도움말? 이런 것도 들어가면 좋을 것 같네요"

**It reuses `EXPLANATION_PLACE`, and the corpus made that decision rather than this run.** The
question the operator's request raises — is the help a new thing or the old place reached from a new
door — was put to the recognition, which was told to consider that the request might be answerable
with no new concept at all. What came back is that the **threshold** is a concept and the **help is
not a second thing**: the corpus, amended before the derivation ran, requires the explaining place to
be *reached from* the threshold, "the place itself unchanged — the same place, the same words, the
same going back to where you were". So `#toLearn` on the threshold opens the identical `#learn`
surface `#learnBtn` opens from the band. Nothing was duplicated, and a build that wrote a second
explanation into the threshold would have produced two explaining surfaces, which the derived goal
names as a different thing from satisfying this.

The derived goal was blunt about the request itself, and it is quoted rather than paraphrased:

> **a start menu** — the operator's requested UI is an **entity**, and wanting one is not a corpus
> fact. The corpus in fact contradicts the request on its central point, refusing to duplicate the
> help and requiring it to be *reached from* the state instead.

### What was built

`#threshold`, a section outside `#scene`. The four absences are **structural, not drawn**: `s` is
`null`, `#scene` carries `hidden` and is not rendered at all, no capacity exists to be spent, nothing
is at stake. An overlay laid over a running battle would have looked identical and failed all four.

One deliberate act leaves it — `#begin`. There is no timer, no auto-start and no splash that expires;
`beginPlaythrough` has exactly one caller and grepping for it is how that is checked.

**Both arrivals go through one function.** `enterThreshold()` is called at boot and again when the
third battle is won, so the two cannot drift apart. The end card for the last battle used to call
`newBattle(0)` — winning the third looped straight back into contest one, which is failure shape 4 of
the derived goal, and it had been there since cycle 1.

**And the boot sequence changed.** It was `newBattle(0); openLearning();` — arrival and beginning were
one event, the first announcement stood on screen before the player had looked at anything, and the
explaining place had to be thrown over a battle already running in order to be entered before the
first choice. `EXPLANATION_PLACE`'s requirement is still met and met the way the corpus now settles
it: the player is standing somewhere with nothing at stake and the place is plainly there and freely
reachable at the one moment they have nothing else to do. **Entering it is now never unavoidable.**

Screenshots, all four looked at: `shot_02_threshold.png`, `shot_03_learn_from_threshold.png`,
`shot_04_back_to_threshold.png`, `shot_05_battle1.png`.

## 4. Concepts offered, and what the recognition judged

Three raw candidates, one per call, each offered **unnamed** — the recognition named and judged each.
Each ran `concept_to_skill_skill` in its own agent context, its members invoked unchanged and once,
reading their inputs off disk.

| # | raw unit offered | name the recognition gave it | judgment |
|---|---|---|---|
| A | taking one clause of a standing assertion out of force while the assertion keeps standing and keeps everything else it says — recording what defeated that clause and when, leaving the rest of what was built on it in place, and re-deriving only what descended from the clause that fell | `CLAUSE_SUPERSESSION` | **`carries a structural role`** |
| B | the state a program is in before the thing it is for has begun … left only by a deliberate act of the person, and where anything they are owed before the first decision can be offered rather than pushed | `UNBEGUN_STATE` | **`carries a structural role`** |
| C | a check discharged by walking must be walked on something that carries the thing's whole state for it, and that carrier can fall behind what it stands for with no sign … so the carrier's still holding everything is itself a condition that has to be shown at the moment the walk is run | `CARRIER_CURRENCY` | **`carries a structural role`** |

**Three offered, three accepted, none refused. That is seven for seven across two cycles and it is
recorded as a worry, not a haul.** Cycle 4 flagged four-for-four as suspicious; this run was told to
offer only candidates it genuinely believed in, which it did, and the gate still refused nothing.
Each recognition was told before it judged that the gate had accepted four of four last cycle and was
asked to say plainly what would have made it refuse, and each was asked to check whether an existing
identity or a Stage-2 `ManualReview` row already claims the territory. B in particular was told that
its unit might be nothing but a new doorway onto `EXPLANATION_PLACE` and that `mere_word_terminal`
would be a perfectly good outcome. The adjudications are in each run folder's `recognition.md`.

**One thing the gate did do**, and it is the strongest evidence in either direction that the gate is
not a rubber stamp: B's chain **corrected the unit it was given**, twice, rather than adopting it.
It refused "no clock running" as having no corpus sentence behind it and flagged it for the task
step to ground or drop; and it recorded the offered phrase "**anything** they are owed" as an
**over-reach of the raw unit** against a corpus that names exactly one owed thing. A gate that
rewrites the offer against the source is doing something, even when it accepts.

## 5. Identities before and after

**28 → 31.** Three added, none removed, none edited.

```
_identity/CLAUSE_SUPERSESSION.md → _goal → _task → _knowledge → _method → _skill/CLAUSE_SUPERSESSION/SKILL.md
_identity/UNBEGUN_STATE.md       → _goal → _task → _knowledge → _method → _skill/UNBEGUN_STATE/SKILL.md
_identity/CARRIER_CURRENCY.md    → _goal → _task → _knowledge → _method → _skill/CARRIER_CURRENCY/SKILL.md
_method/composed_line_method.md, _skill/COMPOSED_LINE/SKILL.md   (cycle 4's unfinished chain, closed)
```

All three new identities declare no Stage 1/2/3 provenance and say so. So **eleven of thirty-one
identities now sit outside the sealed `OrderedIdentityChain`**, up from eight of twenty-eight. § 6
is why that is not a deferral this cycle but a settled impossibility — and why the growth is
structural rather than negligent.

`CLAUSE_SUPERSESSION` is the first identity in this vault whose subject is **the vault and not the
game**: its front matter records `derivedFromDocument: none — no _input/_document corpus document
grounds this identity`. That is a new kind of thing in the registry and it is recorded rather than
smoothed over.

## 11. What changed in the game, and what each change answers to

`art.js` is byte-identical to the cycle-4 commit. Changed: `rules.js`, `engine.js`, `index.html`,
`style.css`, `text.ko.js`, `ui.js`.

### Traced

| change | answers to |
|---|---|
| Mend costs 2 | corpus § 2b, the price law — an act that neither harms nor advances and bears no condition costs 2 |
| Pierce costs 1 | corpus § 2b — an act that reduces the opponent's life costs 1; and the rule that reach past a guard may not cost more than feeding it |
| `AIMED_AT_PLAYER` in `rules.js`; erasure in `engine.js` now reaches only `strike` and `prepare` | corpus § 2a, `CANCELLATION` |
| the player is told so, in the explaining place, rather than finding out by having paid | corpus § 2a, which says it in the same breath; `EXPLANATION_PLACE` E2 |
| `namedAct` on every opponent spec | cycle 4 § 12(j) — the question a battle asks is now supplied **by the game**, so the walker is no longer its own supplier. The verifier's `declaredQuestionInRules()` already preferred it and now finds it |
| `#threshold`, and `s === null` / `#scene` unrendered while it stands | `UNBEGUN_STATE` — the four absences, structural rather than drawn |
| `#begin`, the only caller of `beginPlaythrough`; no timer, no auto-start | `UNBEGUN_STATE` — one deliberate act of the player's, and nothing else |
| the last battle's end card returns to the threshold instead of `newBattle(0)` | `UNBEGUN_STATE` — both arrivals, through one function. This was failure shape 4 and had stood since cycle 1 |
| `openLearning()` removed from the boot sequence | `UNBEGUN_STATE` + corpus § 2e; `EXPLANATION_PLACE`'s "before the first choice" is now met from the threshold, and entry is never unavoidable |
| `#toLearn` opens the **same** `#learn` surface, not a copy | corpus § 2e — "the place itself unchanged"; the derived goal names a duplicate as a different thing from satisfying this |
| Rattle's saying in `text.ko.js` rewritten for the new reach | `COMPOSED_LINE` C1 — written from the settlement, not from the corpus's sentence |
| the threshold's title, lead and two control words | `COMPOSED_LINE`, `UNBEGUN_STATE` |

### Traced to looking, which is the second cycle running that this has paid

**The title's letter-spacing.** `.04em` tracking on `램프지기` was written and then seen in a PNG: Hangul
syllable blocks are already square and evenly set, so tracking them apart reads as four separate
characters rather than one word — the opposite of a name reached for whole. Removed. Not findable by
measurement; the CSS was correct by every rule anyone had written down.

### Untraced — this run's judgment, not a skill's

1. **Every Korean line written this cycle is `unread`.** `COMPOSED_LINE`'s C4 requires the reading to
   be taken on the line alone by a person who reads that language, and the chain **appoints no judge**.
   The only reader was this run. Per C4 and the chain's own rule, `unread` is not a soft pass, and
   these lines are recorded as `unread`: the threshold's title, lead and two controls, and Rattle's
   rewritten saying.
2. **The threshold's form, layout, extent and words.** The derived task records all of it as
   *described and not scored*: the corpus fixes no drawing, `SCENE`'s region set is closed over the
   play surface and excludes this, so **no standing identity governs the arrangement**, and no build
   may be failed on it. Centred, 480px, one primary control and one secondary — four choices.
3. **The one-line description on the threshold.** The derived goal carries an unresolved tension: the
   corpus's exclusion list is specific (score, record, settings, saved game) while its opening
   sentence is general ("nothing else may be added"). A sentence saying what the game is falls in that
   gap. It is recorded here as sitting in the carried tension rather than as licensed.
4. **The three action-band Korean names and the six sayings** — carried from cycle 4, still this run's
   words, still unread by an independent reader.
5. Everything cycles 2–4 listed as untraced and this cycle did not touch.

## 7. Finding (b) — the instrument was built AND used

### Built

`CLAUSE_SUPERSESSION`, derived the way this vault derives anything: `concept_to_skill_skill`, eight
invocations, unnamed candidate, recognition naming and judging it. The recognition rejected
`RETAIN_AND_SUPERSEDE`, `SUPERSEDED_CLAUSE`, `CLAUSE_DEFEAT` and `PARTIAL_RETRACTION` — the last
"because the name would encode the very claim it had to adjudicate", which is the right reason.

It reached its terminus carrying **ten deliberately unsettled matters**, and none was closed
downstream. The one that bites immediately: **where the superseded-clause record lands and what it is
called is settled nowhere.**

### Used, on `ACTION_BAND`, the same cycle

Seven vault files: six edited, one created.

```
_artifact/20260809_action_band_clause_2_supersession_record.md   (new — the record, sixteen steps)
_identity/ACTION_BAND.md      clause 2 rewritten; a `Superseded clause` section carrying the fallen
                              wording VERBATIM, the defeater quoted, the date, and a pointer
_goal/action_band_goal.md     second aim: the delivered quantity added to the marks that stay
_task/action_band_task.md     title, step 2, step 8's emitted inventory shape
_knowledge/action_band_knowledge.md   title, the "exactly one number survives" presupposition
_method/action_band_method.md step 1's row shape, check M1
_skill/ACTION_BAND/SKILL.md   the YAML description, the line-8 pre-amendment corpus quotation,
                              procedure step 1, M1
```

**Clauses 1 and 3 are byte-identical, and `EXPLANATION_PLACE`'s whole chain is untouched** — which was
the point. The identity that would have been destroyed by a retraction is intact, and the identity
derived from its third clause never moved.

**The stale sentence is gone. `ACTION_BAND` no longer asserts the defeated clause anywhere in its own
chain** — it quotes it, in the superseded section, without asserting it, which is the reciprocal the
instrument rests on and the reason the acceptance check could not be a string search. Two cycles of
knowingly holding one wrong sentence end here.

### What came back short, and it is not hidden

- **The acceptance check C1 FAILS**, at `_identity/EXPLANATION_PLACE.md`, which still asserts the
  fallen count as a consequence ("carrying shape and cost and nothing else satisfies `ACTION_BAND`
  entirely"). Two reasons it was unreached — this run's instruction to leave that chain alone, and
  the instrument's own step 11 placing it outside this instrument's authority — and **neither is
  offered as a discharge**. The check fails.
- **C1's first run caught a location the survey had missed** (`_task` step 8's inventory shape,
  wrongly classed as retained). Brought out, C1 re-run. That licenses no inference that no third
  exists, and `completeness_claimed: no`.
- **C3b is `unrun`** — no convention fixes the record's seat, so a yes could only come from the run
  that chose it. **C3a and C4 pass `degraded`.** D is not defeated.
- **The record's seat has no authority behind it.** `_artifact/` was chosen from three precedented
  places by the performing run; unsettled matter 4 forbids inventing a convention, so the honest
  answer is that no seat was handed over.
- **One consequence created and stated rather than repaired:** the exactness and legibility checks
  were not widened from the cost numeral to the delivered numeral, because they descend from a
  surviving part of the identity. **The delivered numeral now has no exactness check in this chain**,
  and whether it belongs to `ACTION_BAND` or to `NUMERAL_KIND_DISCRIMINATION` is open.

**Verdict: (b) is RESOLVED — instrument built and applied — with the acceptance check failing at one
named location outside the instrument's reach.** Calling it fully clean would be a lie about C1.

## 12. The verifier, before and after

`node _validation/verify_solvable.mjs`, from the vault root.

**Before (cycle 4's file, cycle 5's rules).** Solvability PASS; **Q4 DISAGREE** and the whole run
`VOID`, because the tree-completeness constant `44 × internal + 1` had gone stale under a grain that
was now 32 plans. Recorded at `runs/20260809_cycle5/verifier/before_corpus_only.txt`.

**After.** Exit 0.

```
VERDICT 0 — six walks, six substrate records, carrier shown-current on all six,
            C0-C8 all ok with 3 unrun on each, seats: 3 verdict, 3 verdict
VERDICT 1 — PASS. All three battles have a known winning line, walked and printed.
VERDICT 2 — NO on all three.
```

```
INTENDED QUESTION vs WHAT IS ACTUALLY FORCED
  The One That Repeats      intended: when Hold is a gain          forced: NO — dodgeable
  The One That Winds Up     intended: when Rattle is used          forced: NO — dodgeable
  The One That Wraps Itself intended: which of Pierce and Rot      forced: NO — dodgeable
     dodged by  T1: cut + cut + cut | T2: cut + cut + cut | T3: cut + cut
```

**Plainly, for each battle: no, it does not force its question.** The third still falls to two and a
half turns of one repeated action. Two of the six actions were corrected this cycle on grounds the
corpus now carries, and the verdicts did not move, because the defect is not in the six — § 3.

Written beside it, and not into it: `_validation/substrate_record.md`, six records, regenerated every
run.

## 13. The five, each resolved or carried

**(a) Rattle is a universal escape — CARRIED.** § 3. What was done: the corpus question was taken up
in all three of the shapes the operator named, six amendments landed, the first repair was shown
exhausted by walking 8,240 opponent configurations, the prohibition on correcting the six was
replaced with a route carrying four obligations, and two of the six were corrected under it — Mend's
price and Pierce's price, each derived from a law read back off the existing table. All three battles
were then re-walked and **none forces its question.**

**The specific blocker, sharper than cycle 4's:** the opponent declares **one** act per turn and
erasure removes **the act**, at two capacity whatever it was. So two capacity buys the opponent's
whole output for that turn, the third keeps cutting, and the player cannot be killed. Correcting an
opponent means choosing what it announces, and every announcement costs the same two capacity to
delete — so **no opponent that announces one act per turn can force any question at all.** Three
corpus clauses are jointly unsatisfiable and the corpus now says so with three candidate resolutions
written down. Giving up one of them is a decision about what this game is, and this run did not take
it unattended.

**(b) Retain-and-supersede — RESOLVED, with C1 failing at one named location.** § 7. Built as a
derived chain, then applied. `ACTION_BAND`'s stale clause is out of force after two cycles; the
acceptance check fails at `EXPLANATION_PLACE`, which is recorded and not discharged.

**(c) Identities outside the sealed chain — RESOLVED as the operator's second branch.** § 6. Cannot
be spliced, established from the artifacts' own bytes, with the cost stated and the false escape
route closed: being in `_identity/` is what disqualifies a concept from the next chain, so "defer it
to the next pipeline run" was never going to work.

**(d) `COMPOSED_LINE` owes three invocations — RESOLVED.** § 8. Two stages were owed, not three; both
were derived and the chain is closed.

**(e) The near-miss made structural — RESOLVED.** § 9. Six substrate records, a showing performed at
walk time and separate from the walk, divergences named as pieces of state, the seat fixed before the
walk, and a self-test that stopped the run.

**Three of five resolved, one resolved as a settled impossibility, one carried. Say it as four and
one only if the reader is told which four.**

## 14. What could not be done

1. **No battle forces its question.** § 3. Two corrections, six amendments, 8,240 configurations, and
   the answer did not move — the reason is now exact, which is the whole of the progress.
2. **C1 of the supersession fails at `EXPLANATION_PLACE`.** § 7. The graph still holds one assertion
   of the defeated count, outside the instrument's reach.
3. **The delivered numeral has no exactness check** after the supersession. § 7.
4. **The gate refused nothing again.** § 4. Three for three, seven for seven across two cycles.
5. **Every Korean line written this cycle is `unread`.** § 11. The skill that governs them appoints no
   judge, and this run is not one.
6. **The three unrun states on every substrate record.** § 9 — whether a derived index is a carrier,
   whether prevention discharges a showing, and both halves of C7, including that the seat was
   **chosen by convention and not found**.
7. **The playthrough was driven by a script again.** Battle 1 was played through the real controls
   and real handlers via a harness in the run folder — the threshold, the explaining place from the
   threshold, the return, the first battle, a turn of three cuts, and the win card. But nobody's hand
   has been on this, and the second arrival at the threshold (winning the third contest) was verified
   in code and **not seen**.
8. **One machine, one browser, one window size** — Windows 11, Chrome headless, 1180×860. The mobile
   media query is still untested by an eye.
9. **Nothing at ManualReview was resolved.**
10. **The five stray look-alike vault copies on the Desktop are still there.** Not touched, not
    listed, not entered. Carried from cycle 4's account, not from a fresh look.

## 15. Findings for cycle 6

**(a) One ordering wins every battle and reads nothing: erase, then cut.** § 3. This is the top item
and it is now a decision rather than a search. The corpus names three candidates and they are not
equal in size: **bound what erasure may remove** (smallest — but it collides with the corpus's own
worked example of erasing a prepared 14, which must be re-settled with it); **let the opponent
announce more than one act in a turn** (largest — it changes what an announcement is, and
`ANNOUNCEMENT` and `PREPARATION_MULTI_TURN_ACT` both move); **put a limit on how long a battle may
run** (contradicts "no turn limit ends it" directly). Pick one in the corpus and re-walk all three.

**(b) A `yes` on inescapability is bound-relative, and this cycle watched one evaporate.** 32
configurations came back FORCED at bound 11 and dodgeable at 13. The verifier's bound is 4. **Every
future `yes` must be re-run at bound+2 before it is believed**, and the checker should do that itself
rather than leaving it to whoever remembers.

**(c) C1 of the supersession fails at `EXPLANATION_PLACE`.** § 7. Either that chain is superseded in
its turn, or the instrument's step 11 is widened to reach inbound cross-identity citations — which is
one of `CLAUSE_SUPERSESSION`'s own ten unsettled matters.

**(d) Eleven of thirty-one identities are outside the sealed chain, and it cannot be fixed by
splicing.** § 6. What is owed is a **re-admission channel at Stage-1 adjudication**, which exists
nowhere. Until then every cycle's minting is correct and makes the registry less indexed.

**(e) The gate has refused nothing in seven offerings.** § 4. Cycle 6 should offer at least one
candidate it expects to be refused and see what happens — a gate whose refusals are only ever
hypothetical is a gate on paper.

**(f) `CLAUSE_SUPERSESSION`'s ten unsettled matters**, and the sharpest is that **the record's seat
has no authority** — this cycle chose `_artifact/` and said so. A second application will either
follow the precedent or contradict it, and nothing decides which.

**(g) The delivered numeral has no exactness or legibility check.** § 7. Owned by `ACTION_BAND` or by
`NUMERAL_KIND_DISCRIMINATION`, and nothing says which.

**(h) `CLAUSE_SUPERSESSION` is the first identity in this registry whose subject is the vault and not
the game.** Its own recognition called the seat objection real and unresolved. Whether `_identity/`
is the right registry for vault-about-vault concepts is now a live question, and `CARRIER_CURRENCY`
is a second instance of the same shape.

**(i) The threshold's second arrival is unverified by eye.** § 14.7.

**(j) Carried, untouched:** the aria-label saying the kinds in words; the received sprites drawn
front-on; the Korean unreviewed by an independent reader.

## 16. Boundaries

- **Exactly the two folders. No third was created, and nothing outside them was listed, searched or
  deleted.** All run scratch — five agent run folders, the sweeps, the probes, the screenshot harness
  and seven PNGs — landed under `demo_play_puzzle_battle_game_supporter\runs\20260809_cycle5\`. The
  skill library at `~/.claude/skills` was **read** — `concept_to_skill_skill`,
  `chain_based_skill_authoring_skill`, `artifact_retraction_skill` and the edge callers live there,
  not in the vault, and they cannot be invoked without reading them. Nothing was written there.
- `runs/game/` is the one game and grew in place. It was not versioned by date.
- **Dependency direction held one-way.** The verifier reads the game; the game imports nothing from
  the vault and names no path into it. The screenshot harness lives in the run folder, iframes the
  game and injects nothing into it.
- **`stage_1_to_5_identity_pipeline_skill` was not run** — § 6 says why, and says the pipeline could
  not have cleared the finding anyway.
- **`artifact_retraction_skill` was not run**, for its own boundary reason. **`additional_chain_authoring_skill`
  was not run** — it adds a branch and never restates a meaning.
- `concept_to_skill_skill` was run three times, its members invoked unchanged and exactly once per
  run, each in a fresh agent context reading its input off disk.
- **Two http-servers were started and both were killed before the run finished** — 8123 on
  `runs/game/` (found already listening from an earlier cycle, contrary to cycle 4's claim that it
  had been killed) and 8124 on `runs/` for the harness.
- Both repositories were committed at the end.
