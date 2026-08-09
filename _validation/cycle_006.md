# Cycle 006 — Rattle deleted, the first repair re-run, and three battles that finally ask

Run date: 2026-08-10. Unattended. This file is the run's own account; the operator reads it instead
of having watched.

Both repositories were clean at cycle 5 (`demo_play_puzzle_battle_game` at `c2a6b37`,
`demo_play_puzzle_battle_game_supporter` at `fe2d1e0`) before anything was touched, apart from
`_validation/substrate_record.md`, which the verifier regenerates on every run. Every "before" below
is a real diff.

**Headline, so it is not buried: all three battles are now solvable AND forced.** That is the first
time both conditions have held on any battle in this project, let alone all three. It took deleting
Rattle *and* re-running the first repair, and the record below is exact about which of those did
what — because deleting Rattle on its own left every battle dodgeable.

---

## 1. Where each goal came from

| | goal | source |
|---|---|---|
| 1 | Delete Rattle. Five actions, not six. | the operator, this cycle: *"흔들기가 문제면 흔들기를 지우면 되잖아요"* |
| 2 | The battle screen must explain itself | the operator: *"저 내리친다 - 4는 뭘 의미하고, 아래 행동에 6 5 4 2 0 5 는 도대체 뭘 의미하고, 몬스터에 삭힘은 뭘 의미하고"* |
| 3 | `삭힘` shows `2` and cannot say it lasts three turns | cycle 4 § 10(4), carried; the operator says it is still true |
| 4 | The concept gate has never refused | cycle 5 § 15(e) |
| 5 | The start screen is empty | the operator: *"메인 메뉴 UI가 존나 허전한데요. 이게 최선인가요?"* |

Goals 2 and 3 turned out to be one goal and are answered by one instrument. They are still scored
separately below.

---

## 2. The corpus diff, from git

```
 .../the_game_this_corpus_describes_2026_08_07.md   | 118 +++++++++++----
 ...e_and_what_a_solvable_fight_means_2026_08_07.md | 162 ++++++++++++++-------
 ...at_one_battle_is_and_when_it_ends_2026_08_07.md |   7 +-
 ...onent_announces_and_what_binds_it_2026_08_07.md | 108 +++++++-------
 ...rry_for_a_decision_to_be_possible_2026_08_07.md |  57 ++++++++
 5 files changed, 314 insertions(+), 138 deletions(-)
```

Five of the seven documents, edited in place in the corpus's only home. The deletions are not
tidyings: the whole § *When an announced act is not performed* is gone, replaced by a section that
says what took it out.

**2a — the count and the membership, retired with the instrument and not by hand** (§ 3).

**2b — there is no longer any way to stop an announcement** (`what_the_opponent_announces`). The
section that priced erasure, worked its judgement through and narrowed its reach is replaced by:

> **What is announced is performed. There is no exception, and there is no action that erases one.**

with the three jointly-unsatisfiable clauses named and the second of them given up, and with what
that costs written where it falls: the wind-up opponent loses the question it was built to ask; one
turn-order justification gets shorter; and a declared identity is left with nothing to instantiate it.

**2c — a wind-up may be two turns** (same document). "How long the wind-up runs is not fixed here
beyond its being more than one turn… one was corrected on 2026-08-10 from three turns to two." That
is the first repair, and the document says so rather than presenting the number as always having
been there. The same section now also carries the clause that makes the wind-up a question at all:

> guard raised on a turn nothing arrives on has met nothing by the boundary and is gone. **The only
> turn on which the blow can be guarded against is the turn it lands**

**2d — Mend answers no question, and this document has to say so** (`the_game_this_corpus_describes`).
504 configurations walked with Mend as the named act, 0 asking. § 5.

**2e — a bounded emptiness is not an emptiness** (`what_decides_the_outcome`), for the bound finding.
§ 8.

**2f — a mark must be able to say what it is, where it stands**
(`what_the_screen_must_carry`), for goals 2 and 3. § 6.

**2g — the two questions the opponents now ask** (`the_game_this_corpus_describes` § *What the
opponents are*), including the sentence this run least wanted to write:

> That the same act carries two of the three questions is a cost of removing the erasing action and
> it is written down rather than hidden.

---

## 3. Goal 1 — Rattle deleted. The instrument, then the walking.

### The clause was retired with `CLAUSE_SUPERSESSION`, not edited away

One run of the instrument, sixteen steps, in its own agent context. Subject: the corpus document's
own opening sentence.

- **Fallen**: the count and the membership — "Six" and "all six must exist for each opponent to be a
  different problem", the six being the set including Rattle.
- **Standing**: "each answering a different question", and everything the document says about the
  other five.
- **`division_basis`, off the defeater's bytes**: the decision is one sentence naming one member and
  one verb. Deleting one member of an enumerated six is arithmetic; nothing in the sentence reaches
  the other five or the relation among the entries. Not `division_by_taste`.
- **`date_kind: date_of_the_defeating_event`** — so C3a is **not** degraded, unlike the 2026-08-09
  precedent.

**23 files edited, 1 created.** The record is at
`_artifact/20260810_action_set_count_supersession_record.md` (697 lines, two field groups, never
mixed). Whole chains brought out: `ACTION_BAND` (6 files), `EXPLANATION_PLACE` (6),
`PLAYER_FACING_NAME` (6), plus `_identity/NUMERAL_KIND_DISCRIMINATION.md`, `_task/scene_task.md`,
`_identity/UNBEGUN_STATE.md`, `_task/unbegun_state_task.md`.

**The checks, and C1 fails.**

| check | outcome |
|---|---|
| C1 — no location still asserts the clause | **`fails` — at seven locations.** Bounded; `passes — complete` does not exist |
| C2 — the assertion still stands | passes |
| C3a — the record exists and carries its date | passes, **not degraded** |
| C3b — findable by a reader who did not write it | **`unrun`** — a followed precedent of one is not a convention |
| C4 — retained locations unchanged | passes, **degraded** (content comparison; and the vault was **not quiescent**) |
| D — the defeater | not defeated, `separates_by: none` |
| step 15 calibration | **four of six shapes fire**; threshold met, so the passes are admissible |

The seven C1 failures: four in other sections of the assertion's own file, which **this run then
amended by hand** as ordinary fresh authoring (§ 2), and three that stand: `QUESTION_INESCAPABILITY`
and its `_goal`/`_knowledge`/`_method`; `CARRIER_CURRENCY`; and
`NUMERAL_KIND_DISCRIMINATION`'s *Provenance*. **Those three are still live and are not discharged.**
Bringing them out is another supersession-scale job and doing it by hand is exactly what the operator
forbade. Two quotations whose *framing* had become false — "which now reads:" about a paragraph that
no longer reads that way — were dated in place and are named here as hand edits, not as supersession.

### Deleting Rattle was NOT sufficient, and this is the part most likely to be misread

Walked immediately after the deletion and before any opponent was touched: **all three battles still
dodgeable**, by three Cuts a turn. Deleting the action removed the universal answer; it did not
supply the pressure that makes any particular act necessary. The opponents' life totals and blows had
been set against a player who could delete an announcement.

### So the first repair was owed again, and was performed

The corpus makes the opponent the first repair and requires it tried first. Rattle's removal made it
available again. **2,133 configurations swept against the five actions**, out of the vault at
`runs/20260810_cycle6/probe/`:

| battle | configurations | asking at 4 | asking at 4 but dodgeable at 10 |
|---|---|---|---|
| the one that repeats | 750 | 77 | 29 |
| the one that winds up | 594 (both wind-up lengths) | 11 | 0 |
| the one that wraps itself | 585 | 20 | 220 |
| — the same, with **Mend** named | 504 | **0** | 0 |

Every candidate taken was re-searched past the enumeration's bound before it was believed. What was
installed, whole, from configurations that came back both solvable and asking:

```
repeats   life 58   strike 4 / strike 10 / strike 14           named: hold
winds_up  life 58   strike 5 / prepare 20 over 2 / strike 5    named: hold
wraps     life 56   guard 18 / strike 24 / guard 18 / strike 24 named: pierce + rot
```

**No action's price, reach or magnitude was touched.** Nothing was nudged until a battle came out
right: each configuration was taken whole from a sweep hit.

### The verdicts, plainly, for each battle

**All three are forced.** Not "closer", not "forced by a margin" — the verifier's exhaustive ledger
finds the avoidance set empty at four turns on each, and the deeper search finds no winning line
avoiding the named act within **fourteen** turns on any of them. § 8 is why the second number is the
one that matters.

**Verdict: (1) RESOLVED.**

---

## 4. What deleting Rattle cost, stated rather than absorbed

**`CANCELLATION` and its whole chain now stand with no referent in the game at all.** Six files —
`_identity/CANCELLATION.md`, its goal, task, knowledge, method and `_skill/CANCELLATION/SKILL.md` —
declare a meaning nothing instantiates. They are **byte-identical** and were deliberately not touched.

Neither instrument fits, and both say so in their own words:

- `CLAUSE_SUPERSESSION` requires the assertion to go on standing, and its Boundary excludes
  *"standing a whole artifact down and keeping it reachable — nothing would survive inside it to go
  on governing, so steps 8 and 10 would have nothing to partition."* Every clause of CANCELLATION
  loses its subject; there is nothing to partition.
- `artifact_retraction_skill` ends in the artifact's absence and answers to *"a mistaken assertion
  that should never have been made"*. CANCELLATION was not mistaken. It was right, and the design
  moved.

**The vault has no instrument for retiring an identity whose referent the design removed.** That is
the sharpest finding of this cycle after the verdicts, and it is § 12(a).

---

## 5. Mend answers no question and cannot be made to

504 configurations of the winding-up opponent, Mend named, **0 both solvable and asking**. The reason
is structural and is now in the corpus: harm arrives only on announced turns, Hold is available on
exactly those turns and absorbs the same 5 for half the price and may be taken three times in one
turn, and Mend cannot carry a life total above where the battle began. **There is no situation in
which restoring is the answer and guarding is not** — which is the sentence cycle 5 wrote about
Mend-and-Hold before Mend's price was corrected, now holding in the other direction.

So the set is five actions and **three** questions: Cut is the baseline and answers none, and Mend
answers none. **Mend was not deleted.** The operator asked for one deletion and this run did not take
a second unasked. Recorded as a defect of the set, open.

---

## 6. Goals 2 and 3 — the play surface answers now

### The corpus first

`what_the_screen_must_carry` gains § *What a mark must be able to say about itself, where it stands*,
which opens by convicting its own earlier section:

> The section above sends the meaning of a convention somewhere else, and it was right about where an
> explanation lives and wrong about what a mark on the play surface owes.

and settles: every mark the player chooses against must be able to say what it is, on the surface it
stands on, at the moment the player asks it, at no cost and changing nothing — and **absent until it
is asked for**, because the cost the band exists to avoid is a *permanent* one. Three things it
explicitly does not do: move a value behind an asking; replace the explaining place; settle the
gesture. It does settle that the asking may not be reachable by only one kind of hand.

### Then the concept, then the skill

`SUMMONED_SELF_SAYING`, derived by `concept_to_skill_skill` (§ 7). Its eight checks and what the
build does about each:

| check | what it looks for | the build |
|---|---|---|
| A1 | nothing answers | the announcement, all five entries and all combatant marks answer |
| A2 | population partly discharged | all three named kinds carry an answer |
| A3 | the surface had to be left | the saying appears inside the scene; nothing is departed |
| A4 | a reading moved behind the asking | **not one line recites a counted value** — every saying points at a numeral already drawn ("the number at the upper left", "the count after it"). Every counted value still stands unasked |
| A5 | the asking cost something | no capacity, no turn, no position, and `say()` does not touch `s` at all — the battle after the question is the battle before it |
| A6 | the saying stood | `hidden`, not faint and not empty; gone on release and on every redraw |
| P | roster complete | every named-three mark on the surface has a binding |
| R | reach = 1 kind of hand | **three**: pointing, the keyboard (which is why the marks are buttons and the announcement takes a tabindex), and a press |

**Goal 3, specifically.** `삭힘 2 × 2` now answers: *"삭힘. 앞의 수만큼, 뒤에 적힌 횟수만큼, 턴이 끝날
때마다 생명이 깎인다. 방어로는 막지 못한다."* It says what the count is counting without reciting
either number, which is what keeps it a meaning and not a reading. Seen in
`shots/after_04_ask_rotmark.png`. The entry's own saying says the three turn-ends in words.

**Cycle 4's answer is superseded in practice.** Cycle 4 marked goal 3 resolved because the explaining
place says it. It does — and a player who did not enter that place, or entered it and did not retain
it, still had a screen of correct numbers and no way in. That is the corpus's own new sentence.

**Verdict: (2) RESOLVED and (3) RESOLVED**, both on the play surface, with the explaining place
untouched and still entered before the first choice.

---

## 7. Concepts offered, and what the gate did

Two raw candidates, each offered **unnamed**, one per call, each in its own agent context running
`concept_to_skill_skill` unchanged.

| # | raw unit | name given | judgment |
|---|---|---|---|
| A | the failing lamp the person carries through the dark — dimming as the turn is spent and burning again at the same brightness when the next turn begins, the pool of warm light shrinking and returning with it… the thing the whole story is about a person carrying | `Lamp` | **`only a word in prose`** |
| B | a mark standing on the surface a decision is actually made on can be asked, right where it stands, what it is — and answers in as few words as that takes, costs nothing, changes nothing, and is silent again the moment it is let go | `SUMMONED_SELF_SAYING` | **`carries a structural role`** |

### Goal 4 — the gate refused, for the first time in eight offerings

**A was offered deliberately, as the operator asked, as something this run genuinely believed was not
a concept**, and it was offered with exactly the briefing every prior candidate got — including the
acceptance streak and the instruction to write down the refusal shape before judging. It came back
`only a word in prose`, took `mere_word_terminal`, and **wrote nothing**: no identity, no goal, no
task, no knowledge, no method, no skill. Every tool call in that run was a read.

The refusal is worth more than the outcome, because it did not rest on this run's opinion. Quoting
the recognition:

> "if the corpus itself says in its own bytes that the thing's removal changes nothing, that is the
> corpus refusing it, and this gate has no standing to overturn its own source"

and it found that sentence: *"Removing the image would leave the rule unchanged."* It then
decomposed the unit without remainder into `CAPACITY`, `TURN_BOUNDARY`, `ACCOMPANYING_PROPORTION` and
`SCENE`, tested the two arguments that could have saved it (the corpus's action table is headed
*brightness*, not capacity; and whether a synchrony obligation is unowned) and rejected both against
bytes. And it recorded, unprompted:

> "I asked whether I would accept this unit if the gate had refused all seven prior offerings, and the
> answer is no… The refusal does not rest on the streak, and I record that so that nobody reads it as
> a quota being filled."

**So: nine offerings, one refusal.** The gate discriminates. What is *not* established is that it
would refuse a unit the corpus does not explicitly disown — this refusal was handed a sentence that
did the work. A harder test is still owed, and it is § 12(f).

**Verdict: (4) RESOLVED** — the gate refused, the refusal is evidenced rather than hypothetical, and
its limit is named.

---

## 8. The bound, and the 249 configurations that would have lied

Cycle 5 watched 32 apparent successes evaporate between bound 11 and 13. This cycle watched it at
scale: **249 configurations across this cycle's sweeps came back forced at the bound the exhaustive
enumeration could reach and dodgeable when searched further** — 29 of the repeating opponent, 220 of
the wrapping one. Every one of them would have been a `yes` from the verifier as cycle 5 left it.

So the corpus now carries § *A bounded emptiness is not an emptiness*: a `yes` is not written down
until the avoidance set has been looked for again past the enumeration's bound, the second search is
written beside the verdict with its own bound, and **where they disagree the deeper one stands**,
because what it returns is a witness and a witness carries no bound. `QUESTION_INESCAPABILITY` says
the same from its own side — a `no` "rests on one reached, self-contained, positive event… enlarging
the horizon cannot unmake it".

The verifier now does it itself, as **PAST THE BOUND**, printed after each verdict and never folded
into the ledger: the ledger is an exhaustive enumeration whose completeness Q4 tests; this is a
memoised existence search that enumerates nothing. Two records, said in the code and on the page. It
searches to 14 turns, and on a hit it flips the verdict to `no` and prints the line.

This is *not* the stop rule's "enlarging the bound after a no", which enlarges a horizon hoping to
**lose** a witness. This looks further hoping to **find** one, and adopts whatever it finds.

---

## 9. Goal 5 — the start screen is the same place now

The corpus fixes no drawing for that state, and `_task/unbegun_state_task.md` recorded the
arrangement as *described and not scored* because **no standing identity governed it**. That is what
changed: `SCENE` gained a second chain by `additional_chain_authoring_skill`, facet
`place_without_contest` — *the same place, standing with no contest in it*. One line was appended to
`_identity/SCENE.md` beside the existing pointer; the append was proven byte-preserving (`diff` is
exactly `81a82`).

Distinctness was proven both ways rather than asserted: the sibling facet writes one placement line
*per displayed value*, so on a screen with zero values its three verdicts range over an empty set —
a skill yielding zero rejections on an empty input is not the skill that scores that input.

What the derived skill licenses, and what the build did:

- **required, place-borne**: the ground, the dark the lamp does not reach, and the relation between
  them (lit before dark, left before right). All three drawn, with the scene's **own** classes and
  the same tiles, so they are the same ground and the same dark rather than a resemblance.
- **place-borne, not required**: the lamplighter. Drawn. A build omitting it scores identically; what
  the sameness pass would catch is a *different* figure standing there, so it is the same image.
- **contest-borne, and absent**: the opponent, every value, the announcement, the action band.
- **the map pass**: *any* region map or placement line written for a no-contest showing is
  `map_extended`. So there is **no `data-region` anywhere in that section** — the place is there and
  the map is not. The eight-region map stays a map of eight and is not doubled.
- **proportion**: the one thing allowed to differ, and allowed by name — the skill refuses to settle
  extent, scale, framing and proportion. The ground line and the footing are set to the fractions a
  contest has them at, because at the raw percentages the place read as a different, closer view.

Screenshots looked at: `shots/before_01_threshold.png` (a title, three lines and two buttons on
black) against `shots/after_01_threshold.png`.

**Verdict: (5) RESOLVED.** With one thing said against it: the skill does **not** mandate a look and
would not have failed the bare menu — `no_place_shown` is a legitimate exit and not a defect. What
the chain supplied was a licensed set with hard edges, and the decision to draw inside it rather than
to leave it empty is this run's, not the chain's. It is recorded as such in § 11.

---

## 10. Identities before and after

**31 → 33.** Two added, none removed. One existing identity gained a second chain.

```
_identity/SUMMONED_SELF_SAYING.md → _goal → _task → _knowledge → _method → _skill/SUMMONED_SELF_SAYING/SKILL.md
_identity/SCENE.md  (+1 line)     → _goal/place_without_contest_goal.md → … → _skill/PLACE_WITHOUT_CONTEST/SKILL.md
```

`_identity/LAMP.md` does **not** exist, and that is the cycle's other result.

Thirteen of thirty-three identities now sit outside the sealed `OrderedIdentityChain`, up from eleven
of thirty-one. Cycle 5 § 6 established that this cannot be fixed by splicing and why; nothing this
cycle changes it.

---

## 11. What changed in the game, and what each change answers to

`assets/` is untouched — no file added, none removed. Changed: `rules.js`, `engine.js`, `art.js`,
`index.html`, `style.css`, `text.ko.js`, `ui.js`, `ASSETS.md`.

### Traced

| change | answers to |
|---|---|
| Rattle removed from `ACTIONS` | corpus § *What actions the player has*, count and membership superseded 2026-08-10 |
| `AIMED_AT_PLAYER` removed from `rules.js` | corpus § *An announced act is always performed* — there is nothing left for a reach table to bound |
| the `cancel` branch removed from `engine.js` | the same clause; the branch is gone rather than left unreachable |
| the erasing icon removed from `art.js`; `흔들기` and its saying from `text.ko.js` | the same |
| `ANNOUNCE.erased`, the `.erased` style and the null-announcement branch in `draw()` removed | the same — an unreachable branch saying the opponent may do nothing is a lie about the rules that happens never to be told |
| every opponent's life, order and wind-up length | corpus § *Where the pair cannot both be met, the first repair is the opponent*, re-performed 2026-08-10 over 2,133 configurations |
| `winds_up.asks` and `namedAct` changed from Rattle to Hold | corpus § *What the opponents are* — the wind-up's question went with the action, and its replacement is Hold at the other grain |
| the `#saying` carrier, and `say()` / `hush()` / `askable()` | `SUMMONED_SELF_SAYING` — A3, A5, A6 |
| the guard and lingering marks becoming buttons; `tabindex` on the announcement; three gestures bound | `SUMMONED_SELF_SAYING` R — `hand_kinds_reaching = 1` is a failure |
| every line of `SAY`, naming numerals by address and never by value | `SUMMONED_SELF_SAYING` A4; `COMPOSED_LINE` |
| `hush()` at the head of `draw()` and in `enterThreshold()` | A6 — nothing the asking put on screen survives into a state nobody asked for |
| `.gate-place` with the scene's own `.dark`, `.ground`, `.stand.left`, and no `data-region` | `PLACE_WITHOUT_CONTEST` — the constituent table and the map pass |
| the lamplighter drawn at the threshold, the same image as the left stand | `PLACE_WITHOUT_CONTEST` — place-borne, not required, and a *different* figure is what the sameness pass catches |
| the threshold's ground line and footing set to a contest's fractions | `PLACE_WITHOUT_CONTEST`, which refuses to settle extent, scale, framing and proportion |
| the numeral-convention sentence made conditional | corpus § *What this game looks like*, as amended: the set no longer holds an act that delivers nothing |
| **the verifier**: the maker table's named act; the census walk path; PAST THE BOUND | corpus § *A bounded emptiness is not an emptiness*; `QUESTION_INESCAPABILITY` |
| **the verifier**: `announced` removed from the carrier inventory | `CARRIER_CURRENCY` — § 13 |
| **the verifier**: the substrate record printed after its close, not before | `CARRIER_CURRENCY` — a record that does not say its own disposition |

### Traced to looking

**The threshold's proportions.** Written at the scene's own percentages, screenshotted, and seen to
be wrong: with the whole card instead of the arena, the ground came out half again as deep and the
composition read as a different, closer view of somewhere else. Two numbers changed. Not findable by
any rule anyone had written down, and the skill explicitly declines to score it.

### Untraced — this run's judgment, not a skill's

1. **Every Korean line written this cycle is `unread`.** `COMPOSED_LINE`'s C4 requires the reading to
   be taken on the line alone by a person who reads that language, and the chain appoints no judge.
   The only reader was this run. That covers all eleven `SAY` lines and the amended convention
   sentence.
2. **The decision to draw the place at the threshold rather than leave it bare.** § 9. The chain
   licensed a set; it did not require a look. Choosing to fill it is this run's.
3. **The saying's wording, length and register.** The skill refuses to settle how few words "a few
   words" is, and records lengths without scoring them.
4. **Which gesture carries the asking.** Refused by the skill; three were chosen here, and only the
   *count* of hand-kinds is scored.
5. **Two hand edits inside superseded-clause sections** — dating the stale corpus quotations in
   `ACTION_BAND` and `NUMERAL_KIND_DISCRIMINATION`. Prose edits, not supersession, and named as such.
6. Everything cycles 2–5 listed as untraced and this cycle did not touch.

---

## 12. Findings for cycle 7

**(a) The vault cannot retire an identity whose referent the design removed.** § 4. `CANCELLATION`'s
whole chain stands with nothing to instantiate it, and both candidate instruments exclude the case in
their own words. This is the top item: the next design decision that removes a thing will hit it
again.

**(b) C1 of this cycle's supersession fails at three live locations** — `QUESTION_INESCAPABILITY` and
its goal/knowledge/method, `CARRIER_CURRENCY`, and `NUMERAL_KIND_DISCRIMINATION`'s *Provenance*.
Named, undischarged. And **cycle 5's C1 failure at `EXPLANATION_PLACE` is still live**: that file
still reads "carrying shape and cost and nothing else satisfies `ACTION_BAND` entirely".

**(c) Mend answers no question and is structurally unforceable.** § 5. Deleting it would leave four
actions and three questions with Cut as the baseline, which is a cleaner set. It was not deleted
because it was not asked for.

**(d) Two of the three questions name the same act.** § 3. The condition as the corpus states it is
met; the claim that each opponent is a *different problem* is carried by the problems and not by the
acts, and that is weaker than it was.

**(e) The typeface set is stale.** `TYPEFACE`'s third trigger fired when the sayings were written and
the skill was not re-run. Recorded in `ASSETS.md`. Owed.

**(f) The gate's refusal was handed its reason.** § 7. The corpus disowned the unit in its own bytes.
A candidate the corpus neither endorses nor disowns is the test still owed.

**(g) The two questions `SUMMONED_SELF_SAYING` refuses to settle bear on the build directly**:
whether a summoned-and-released saying is *standing inside* a play-surface region for
`EXPLANATION_PLACE`'s E4 walk, and whether the saying's carrier is a ninth region of the scene. Both
are recorded honest states; the build proceeded and named them.

**(h) `UNBEGUN_STATE`'s unsettled matter #2 is now arguably stale** — it says the threshold's drawing
is governed by no standing identity, and `PLACE_WITHOUT_CONTEST` now governs its constituents. The
additional-chain run flagged it and correctly did not edit a chain it did not own.

**(i) `CLAUSE_SUPERSESSION`'s record seat still has no authority.** Two applications, both chose
`_artifact/`, and the second recorded in its own bytes that a followed precedent of one is not a
convention. C3b `unrun` twice.

**(j) The vault was not quiescent during the supersession**, and its C4 says so: two files carried
uncommitted changes that run neither made nor read. Cycle 6 ran three vault agents concurrently to
save wall clock, and the cost landed in a check.

**(k) Carried, untouched:** the delivered numeral still has no exactness check; the aria-label saying
the kinds in words; the received sprites drawn front-on; the Korean unreviewed by an independent
reader; nothing at ManualReview resolved.

---

## 13. The verifier, before and after

`node _validation/verify_solvable.mjs`, from the vault root.

**Before** (cycle 5's file and rules). Exit 0. Solvability PASS. Inescapability **NO on all three** —
the wrapping opponent dodged by `T1 cut+cut+cut | T2 cut+cut+cut | T3 cut+cut`. At
`runs/20260810_cycle6/verifier/before.txt`.

**The run in between, which is the one worth reading.** With the engine changed and the inventory not,
VERDICT 0 came back **`diverged` on all six walks** and no verdict was admitted:

```
DIVERGENCE — the inventory declares `announced` and the battle does not hold it
NO VERDICT IS ADMITTED.
exit=1
```

`announced` stood in the inventory as a bare path because the erasing action set it to `null` and a
null is a leaf. The action went; nothing else ever nulls the field; the census stopped finding the
path. **Cycle 5's instrument caught cycle 6's change, in the seat, before any verdict.** The
inventory was corrected as the showing found it — not as anyone guessed — and the reason is written
into the file rather than tidied away.

**After.** Exit 0.

```
VERDICT 1 — PASS. All 3 battles have a known winning line.
VERDICT 2 — YES on all three.
PAST THE BOUND — searched to 14 turns, no dodge found, on all three.
```

```
INTENDED QUESTION vs WHAT IS ACTUALLY FORCED
  The One That Repeats       when Hold is a gain                     YES — forced
  The One That Winds Up      how a prepared blow is survived         YES — forced
  The One That Wraps Itself  which of Pierce and Rot is right        YES — forced
```

At `runs/20260810_cycle6/verifier/after.txt`. `_validation/substrate_record.md` regenerated beside it.

---

## 14. The five, each resolved or carried

**(1) Delete Rattle — RESOLVED.** § 3. The clause was retired with the instrument (C1 fails at three
live locations, recorded); the action is gone from the corpus, the rules, the engine, the art and the
text; the first repair was re-run over 2,133 configurations; and **all three battles are solvable and
all three force their question**, at four turns exhaustively and with no dodge found at fourteen.
Deleting Rattle alone was **not** sufficient and the record says so.

**(2) The battle screen must explain itself — RESOLVED.** § 6. A corpus amendment, a derived
identity and its terminal skill, and a play surface on which the announcement, both numerals on every
entry, and every mark on a combatant answer where they stand, by three kinds of hand, for free, and
vanish when released.

**(3) `삭힘` shows `2` and cannot say it lasts three turns — RESOLVED.** § 6. It says it now, on the
play surface, without reciting a number.

**(4) The concept gate has never refused — RESOLVED.** § 7. Offered a unit this run believed was not
a concept; refused, on the corpus's own bytes, writing nothing. Nine offerings, one refusal, and the
limit of what that establishes is named.

**(5) The start screen is empty — RESOLVED.** § 9. `SCENE` gained a second chain and the threshold is
the same place: the same ground, the same dark, the lamplighter standing in it, no contest in it, and
no region map on it.

**Five of five. And the honest qualifier: (1) is resolved as "the battles now ask their questions",
not as "the vault is clean afterwards" — § 4 and § 12(b) are what it cost.**

---

## 15. What could not be done

1. **`CANCELLATION` is stranded.** § 4. No instrument fits and none was forced onto it.
2. **C1 fails at three live locations**, plus cycle 5's still-live failure at `EXPLANATION_PLACE`.
3. **Mend answers no question** and was left in the set.
4. **Two battles name the same act.**
5. **Every Korean line written this cycle is `unread`.** The chain appoints no judge and this run is
   not one.
6. **The typeface set was not re-run** although its own trigger fired.
7. **The playthrough was driven by a script again.** The WHOLE playthrough was played this time —
   all three contests, end to end, through the real controls and the real handlers, on the walked
   lines the verifier printed: battle 1 with the Hold turn the battle is about, battle 2 with three
   Holds against the prepared blow, battle 3 with the Rot opening and the Pierce finish, then the
   last card and back to the threshold. Sixty-one clicks. But every one of them was dispatched from a
   harness in the run folder, because the browser pane cannot composite. Nobody's hand has been on
   this, and that is now the only thing left in this item.
8. ~~The second arrival at the threshold was verified in code and not seen.~~ **Closed.** It was
   seen, at `shots/after_09_threshold_second_arrival.png`, after winning the third contest — the
   first time in three cycles. It is the same place the first arrival shows.
9. **One machine, one browser, one window size.** Windows 11, Chrome headless, 1180×880. The mobile
   media query is still untested by an eye, and the asking's third gesture (a press) was written for
   a hand this run does not have.
10. **Nothing at ManualReview was resolved.**
11. **The stray look-alike vault copies on the Desktop.** Not touched, not listed, not entered.
    Carried from cycle 5's account, not from a fresh look.

---

## 16. Boundaries

- **Exactly the two folders.** Nothing outside them was created, listed, searched or deleted. All run
  scratch — the sweeps, the probes, the screenshot harness, the scene chain's runRoot and nine PNGs —
  landed under `demo_play_puzzle_battle_game_supporter\runs\20260810_cycle6\`. The skill library at
  `~/.claude/skills` was **read** and never written.
- `runs/game/` is the one game and grew in place.
- **Dependency direction held one-way.** The verifier reads the game; the game imports nothing from
  the vault and names no path into it. The harness lives in the run folder, iframes the game through
  its own address, drives it through the real controls and the real handlers, and injects nothing.
- **`stage_1_to_5_identity_pipeline_skill` was not run.** **`artifact_retraction_skill` was not run**
  — § 4 is why.
- `CLAUSE_SUPERSESSION` was run **once**; `concept_to_skill_skill` **twice**, one candidate per call,
  unnamed; `additional_chain_authoring_skill` **once**. Each in its own agent context, members
  invoked unchanged, reading inputs off disk.
- **Three of those ran concurrently**, which is why the supersession's C4 records a non-quiescent
  vault. Named, not excused.
- **Two http-servers were started and both were killed before the run finished** — 8123 on
  `runs/game/` and 8124 on `runs/` for the harness.
- Both repositories were committed at the end.
