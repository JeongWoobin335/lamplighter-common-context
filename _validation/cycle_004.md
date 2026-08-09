# Cycle 004 — reading the screen, and the question a battle does not ask

Run date: 2026-08-09. Unattended. This file is the run's own account; the operator reads it instead
of having watched.

Both repositories were clean at `bda6c05` / `1e61ffd` before anything was touched, so every "before"
below is a real diff.

**This is the first cycle that actually looked at the screen.** Cycles 2 and 3 both ended by
admitting they had measured and not seen. The browser pane still cannot composite frames — the same
limit, unfixed — but headless Chrome writes a PNG, and a PNG can be looked at. Five were taken and
five were looked at, and two of this cycle's changes exist only because of what looking found. They
are marked where they appear.

---

## 1. The goals, in the operator's words

> "저 행동 6가지의 번호 의미도 모르겠고 6 5 4 2 5??"
> "저 행동이 뭘 의미하는지도 모르겠고"
> "몬스터 이름도 되풀이하는 것? 묻는 것 - 버팀이 이득이 되는때? 한국어도 좀 엉망인 것 같습니다"

So: **(1)** a player must be able to tell what each of the six actions does and what each numeral on
it means; **(2)** the Korean must read as Korean. Plus the five findings carried from cycle 3.

---

## 2. The corpus diff, from git

```
_input/_document/how_harm_is_settled_and_what_resists_it_2026_08_07.md          | 12 ++++++
_input/_document/the_game_this_corpus_describes_2026_08_07.md                   | 46 ++++++++++++
_input/_document/what_decides_the_outcome_and_what_a_solvable_fight_means_...md | 32 ++++++++
_input/_document/what_the_screen_must_carry_for_a_decision_to_be_possible_...md |  9 +++++
4 files changed, 99 insertions(+)
```

Four amendments, no deletions. The corpus is the only home of the corpus and every edit was in place.

### 2a. The unpaid debt — where a player learns (goal 1)

`the_game_this_corpus_describes` § *What this game looks like* already claimed "The player learns
what an action does once and thereafter needs only to find it". It never said **where**. Four new
paragraphs say so, and they begin by naming the hole rather than filling it quietly:

> That leaves a debt, and it has been standing unpaid. An explanation that expires must first have
> been given, and the band gives none — six shapes and two bare numerals say nothing about what any
> of them does.
>
> **So the explaining happens in a place of its own, entered before the first choice of the game and
> reachable from the band at any time after it.** It is not on the band and not beside it: a control
> reached for cannot also be read…

and it settles the numeral question in the same breath — the place says "which place carries what
the act delivers and which carries what it costs, since a convention held by position and drawing is
one nobody is born knowing".

`what_the_screen_must_carry` gained the paragraph that keeps this from reading as hiding: the
must-be-visible list "is what a *count* needs, and it is not everything a player needs".

### 2b. Names, and the language crossing (goal 2)

Two paragraphs. The first says the corpus's own three phrases are **not names**:

> **A description carried across unchanged arrives as a description**, and the player then meets a
> label where a name should be: a sentence about a thing, standing in the place a thing is called by.

The second generalises it past names:

> **Everything the player reads is composed in the language it is read in**, from what the corpus
> settled rather than from the corpus's words. A heading in English — a label, a colon, a fragment
> after it — is not a sentence in Korean…

### 2c. The condition a battle must meet to have asked its question (finding 2)

A new section in `what_decides_the_outcome_and_what_a_solvable_fight_means`:

> **Solvable is the floor and not the whole of it.** … **a battle asks its question when no winning
> ordering avoids the action the question is about.** Where the question is which of two actions is
> right, the pair is taken together…
>
> The two conditions pull in opposite directions and that is why both are kept. … Where the pair
> cannot both be met, what is corrected is the opponent — its order, the values it walks, or how
> much it can take. The six actions are not corrected, because all three battles are answered with
> the same six and changing one to fix one battle changes the other two.

That last sentence turned out to be the wall this cycle hit. § 6.

### 2d. Whose turn a guard is counted from

`how_harm_is_settled` § *What guard is and when it goes* gained a paragraph, because the rule as it
stood made an opponent's self-guard **impossible to matter** and the game document says the third
opponent "places guard on itself as it fights, so Cut lands poorly". The two documents contradicted
each other and the build followed the harm document:

> **This turn is counted from the seat of whoever raised the guard.** … A guard the player raises
> therefore stands against a blow arriving later in the same turn, while a guard the opponent raises
> on itself has nothing left to meet in the turn it went up and stands against the player's acts on
> the next one. … Read the other way … an opponent described as hard to cut is cut exactly as easily
> as one that never guards.

`GUARD`'s identity file says "this **span**", deliberately abstract, and its entities already carry
"the span it belongs to". So the amendment refines which interval a span names per seat and
**falsifies nothing in `GUARD`**. That was checked before the corpus was written, not after.

---

## 3. Concepts offered, and what the recognition judged

Four raw candidates, one per call, each offered **unnamed** — the recognition named and judged each.
Every one of the eight invocations per run was performed exactly once, each in a fresh agent context
reading its input off disk, as the composite's `## Binding` requires.

| # | raw unit offered | name the recognition gave it | judgment | outcome |
|---|---|---|---|---|
| A | a place apart from the surface a choice is made on, where a player is told in words what each control does and what a convention on its face means | `EXPLANATION_PLACE` | **`carries a structural role`** | full chain → `_skill/EXPLANATION_PLACE/SKILL.md` |
| B | the property a contest has when it cannot be won by any ordering that avoids the act it was built to be about | `QUESTION_INESCAPABILITY` | **`carries a structural role`** | full chain → `_skill/QUESTION_INESCAPABILITY/SKILL.md` |
| C | the difference between what a thing is called and a statement of how it behaves, when the second stands in the first's place | `PLAYER_FACING_NAME` | **`carries a structural role`** | full chain → `_skill/PLAYER_FACING_NAME/SKILL.md` |
| D | every line a reader meets is written in the language it is read in, from what a source settled rather than from the source's words | `COMPOSED_LINE` | **`carries a structural role`** | chain reached `_knowledge` and **stops there** — § 5 |

**Four offered, four accepted, none refused. That is worth saying plainly rather than counting as a
good haul.** Cycle 3 observed the gate reject `GLYPH_COVERAGE` and called that the more valuable of
its two results. This run observed no rejection. Two things were done about it rather than nothing:
candidate C was told, before it judged, that D was queued behind it and asked to say if D was the
real concept and C only its consequence; and candidate D was told that the gate had not yet been
seen to refuse anything in this run. C answered with three grounds for their independence, the
load-bearing one being that C refuses a designation that is *maximally faithful to what the corpus
settled*, which is precisely D's criterion of success — so C cannot be a consequence of D. D read
those three grounds, accepted them, and recorded one disagreement with C's gloss. The two
adjudications are in `concept_c/recognition.md` and `concept_d/recognition.md`. Nothing here proves
the gate is working; it shows that the collision was looked for.

C's recognition also checked whether the Stage-2 `S2-opponent` ManualReview row claims this
territory: it does not. That row was drawn over `SD-01:65–83` when the file was 119 lines; the file
now stands at 207 and the naming paragraph was written today. **A deferral claims the territory it
was written over, not territory that appeared afterwards.**

---

## 4. Identities before and after

**24 → 28.** Four added, none removed, none edited.

```
_identity/EXPLANATION_PLACE.md        → _goal → _task → _knowledge → _method → _skill/EXPLANATION_PLACE/SKILL.md
_identity/QUESTION_INESCAPABILITY.md  → _goal → _task → _knowledge → _method → _skill/QUESTION_INESCAPABILITY/SKILL.md
_identity/PLAYER_FACING_NAME.md       → _goal → _task → _knowledge → _method → _skill/PLAYER_FACING_NAME/SKILL.md
_identity/COMPOSED_LINE.md            → _goal → _task → _knowledge          (no method, no skill)
```

All four carry **no Stage 1/2/3 links and say so**. So **eight of twenty-eight identities now sit
outside the sealed OrderedIdentityChain**, up from four of twenty-four. Cycle 2 recorded three of
twenty-three, cycle 3 four of twenty-four, and each cycle has made it worse by exactly the number of
concepts it minted. Carried again as finding (b), now with the growth rate visible: it is not
drifting, it is doubling.

---

## 5. `COMPOSED_LINE` stops at knowledge, and that is a real gap

Its chain has an identity, a goal, a task and a knowledge file, and **no method and no terminal
skill**. It was the fourth candidate and the cycle ran out of room. The consequence is honest and
concrete: **the Korean rewrite of every line that is not a name has no terminal skill to answer to.**
The lines in § 7 were written against the identity's own three invariants applied by hand, which is
weaker than a derived procedure and is listed there as partly untraced. Cycle 5 owes three
invocations.

---

## 6. The rules, and the wall

### What was changed

**One rule: the seat a guard's span is counted from** (§ 2d), in `engine.js`. The opponent now
carries `guardPending` — guard raised at step 2 does not stand until step 4 makes it the standing
guard, and it expires at the *next* boundary. Verified in play:

```
T1 announced: raise 6 guard | foe guard standing: 0     ← as before
T2 announced: strike for 5  | foe guard standing: 6     ← new; it never stood before
  cut into guard  -> foe life 34 (unchanged), guard left 0
  pierce (bypass) -> foe life 30
```

Before this, the wrapping opponent's guard was **completely inert**: raised at step 2 and wiped at
step 4 of the same boundary, having met nothing. Cut landed on it exactly as on an opponent that
never guards. That was a defect against the game document, standing since cycle 1 and unnoticed by
three cycles of checks.

### What was NOT changed, and why

**No opponent value changed.** `rules.js` is byte-identical to the cycle-3 commit. This is a
decision, not an omission, and the evidence for it is the point of this section.

`QUESTION_INESCAPABILITY` was derived, then a search was run over opponent configurations asking the
corpus's own new question: is there a configuration that is both **solvable** and **asking**? The
sweeps ran in the scratchpad against a re-implementation of the engine with the amended guard rule,
over life totals, order shapes and values well past anything the corpus would tolerate.

| opponent | question | configurations swept | satisfying BOTH |
|---|---|---|---|
| the one that repeats | Hold | 252 + 864 | **0** |
| the one that winds up | Rattle | 144 + 504 | 24 — all requiring life ≥ 58 and a prepared blow of 36–40 |
| the one that wraps itself | Pierce or Rot | 240 + 1344 | **0** |

Not one configuration anywhere came back *asking-but-unsolvable*. There is no band to be on the
wrong side of; for two of the three there is no band.

**Why, proven rather than argued.** Probing the extremes found the reason:

```
wraps, guard 18 raised EVERY turn, life 46 — Cut x3 is exactly absorbed, nothing through
   AVOIDING (no pierce, no rot):  T1..T6 cut+cut+cut  T7 cut+rattle  T8 cut+cut+cut  T9 cut+rattle …
   AVOIDING also without rattle:  NONE
```

```
repeats 3/3/14, life 70
   AVOIDING (no hold):                     rot/mend line, wins
   AVOIDING without hold and rattle:       rot/mend line, wins
   AVOIDING without hold, rattle and mend: NONE
```

**Rattle is a universal escape.** It erases *any* announced act, so it substitutes for Hold (erase
the blow) and for Pierce and Rot (erase the guard, and the opponent never gets one). Mend is a second
substitute for Hold: five life restored for one capacity against five harm absorbed for one. So the
only battle whose question can be forced is **the battle whose question is Rattle**.

The corpus's own repair route says to correct the opponent and never the six actions, "because all
three battles are answered with the same six and changing one to fix one battle changes the other
two." That route is now **exhausted, by search**: the opponent cannot be corrected into asking, and
the thing that would have to change is the action set the corpus forbids changing.

**So the decision was to change nothing and report it.** Pushing battle 2 alone to life 58 with a
prepared blow of 36 — beside strikes of 3 and 4 — would break the corpus's standing clause that the
three "are not distinguished by holding more life or striking harder" while leaving the other two
battles exactly as they are. One battle made a puzzle at the price of a corpus clause, with two still
falling to a repeated action, is worse than an honest no.

**This is not a fix. Finding 2 is not resolved.** It is now measured, named, and handed on with the
reason it resists. § 10 (a).

One thing said against myself: the corpus clause in § 2c was written by this run, and this run then
found it unsatisfiable. Rewriting it now to something the game can meet would be fitting the
criterion to the artifact, which is the move the corpus forbids in its neighbouring sentence. It
stands as written.

---

## 7. What changed in the game, and what each change answers to

`rules.js` and `art.js` are byte-identical to the cycle-3 commit. Changed: `engine.js`,
`index.html`, `style.css`, `text.ko.js`, `ui.js` — 299 insertions, 45 deletions.

### Traced

| change | answers to |
|---|---|
| the explaining place: a surface outside `#scene`, six acts named **and** said, the numeral convention stated in words | `EXPLANATION_PLACE`, corpus § 2a |
| it opens before the first choice, is reachable from the band after, spends nothing, returns to the same position, never opens itself over a battle | `EXPLANATION_PLACE` step 5 — scored as one line, not five |
| **no digit anywhere in it** — the place says kinds, the band says quantities | `EXPLANATION_PLACE` E5 |
| the way in is a worded button in the band region, outside `#acts` | `EXPLANATION_PLACE`, which requires reach and deliberately does not settle the affordance |
| 되풀이하는 것 → **맴돌이**, 힘을 모으는 것 → **너울**, 스스로를 감는 것 → **고치** | `PLAYER_FACING_NAME` — repair by writing a different word into the same slot |
| `rules.js`'s English `name` fields untouched; the corpus's three clauses untouched | `PLAYER_FACING_NAME` clause 2 — the description stays where it is doing its work |
| the asks line **removed** from the screen | `QUESTION_INESCAPABILITY` (it announced a property the build does not have) + `COMPOSED_LINE` (it was the label-dash-fragment shape) |
| 스스로 방어를 세운다 → 스스로 몸을 감싼다; 남은 것 없음 → 걸린 것 없음; 아무 일도 일어나지 않는다 → 이번 턴에 상대는 아무것도 하지 않는다; `이(가)` removed from the win card | `COMPOSED_LINE` — partly untraced, see § 5 |
| the announcement keeps its number-last shape | `COMPOSED_LINE` invariant 2 — a particle after a changing numeral would change as the numeral changed |
| opponent guard now stands during the player's turn | `GUARD`, `RESOLUTION_ORDER`, corpus § 2d |

### Traced to looking, which is a first

Two changes exist because a PNG was looked at, and neither could have come from measurement.

1. **The band entries were narrowed from ~169px to 78px and centred.** Measurement had reported
   every check passing: two addresses, two renderings, constant across six entries. Looking showed
   the operator's complaint exactly — across a 169px box the two corners of one entry are further
   apart than neighbouring entries are, so the row read as *a line of loose numbers with shapes
   standing between them*. `6 5 4 2 5??` is what that looks like. Nothing about the convention
   changed; the box did. Measured after: entry 78×62, icon 38px, inner spread 70px, 32px between
   entries — the inner spread is **still the larger distance**, so proximity is not what groups an
   entry; the shape between the two numerals is. The first comment written into `style.css` claimed
   the gap had become the larger distance; the measurement said otherwise and the comment was
   corrected rather than the claim kept.
2. **`word-break: keep-all` on the Korean prose.** Korean breaks between syllable blocks by default,
   so the first render split `않는다` across lines as `않는` / `다`. Legal, and it reads badly.

### Untraced — this run's judgment, not a skill's

1. **Every Korean string, again.** `맴돌이`, `너울`, `고치` and the six sayings are this run's words.
   `PLAYER_FACING_NAME`'s R2 reading was taken **by this run**, which reads Korean. The skill
   appoints nobody and forbids reading an authority into it, so that is a reader and not a native
   reader consulted independently. Every `read_yes` in `build_record.md` should be re-read by one.
2. **The place's location, form and way-in.** The skill records all three as described-and-not-scored
   and says no build may be failed on them. A full-surface sheet, centred, prose at reading measure,
   opened by a worded button — all four are choices.
3. **Entry before the first choice is offered, not unavoidable** — it opens itself and one click
   dismisses it. The skill does not say which.
4. **78px, 18px, 38px.** The narrowing is traced to looking; the exact numbers are not traced to
   anything.
5. Everything cycles 2 and 3 listed as untraced and this cycle did not touch.

---

## 8. The verifier

`node _validation/verify_solvable.mjs`, from the vault root.

### Before

**PASS** — three battles, three walked winning lines. One verdict only: can it be won at all.

### After

**PASS**, and the script now prints **two verdicts, kept separate**. The second was built against
`_skill/QUESTION_INESCAPABILITY/SKILL.md` — the checker follows the skill's own procedure: a head
block closed before the first row, a four-column ledger, `no` as one witness carrying no bound, `yes`
as a bounded emptiness printing its bound and grain, vacuity marked by scanning the `won` column
alone.

**Verdict 1 — solvability: PASS, all three, unchanged in shape.** The lines are different from cycle
3's, because the guard rule changed under them:

```
[1] The One That Repeats     — SOLVABLE in 8 turns
[2] The One That Winds Up    — SOLVABLE in 8 turns
[3] The One That Wraps Itself — SOLVABLE in 8 turns
   T1 guard 6   rot+rot+rot -> you 20 / foe 38      T5 guard 6  rot+rot+rot -> you 10 / foe 30
   T2 strike 5  rot+rot+rot -> you 15 / foe 36      T6 strike 5 rot+rot+rot -> you  5 / foe 28
   T3 guard 6   rot+rot+rot -> you 15 / foe 34      T7 guard 6  cut+cut+cut -> you  5 / foe  8
   T4 strike 5  rot+rot+rot -> you 10 / foe 32      T8 strike 5 cut+cut+cut -> you  5 / foe  0
```

**Verdict 2 — inescapability: NO on all three.** Bound 4 turns, grain: one ordering per sequence of
turn-plans. Exhaustive, not sampled — 45 turn-plans counted twice by two methods that agree, and
4,097,809 ledger rows against 4,097,809 tree leaves, with **0 orderings absent with a reason
attached**. Gate H was self-tested first and stopped on all four of its own failure shapes.

```
INTENDED QUESTION vs WHAT IS ACTUALLY FORCED
  The One That Repeats     intended: when Hold is a gain           forced: NO — dodgeable
     dodged by  T1 rot+rot+rot | T2 cut+rot+rot | T3 cut+cut+cut | T4 cut+cut+cut
  The One That Winds Up    intended: when Rattle is used           forced: NO — dodgeable
     dodged by  T1 rot+rot+rot | T2 cut+rot+rot | T3 cut+cut+cut | T4 cut+cut+cut
  The One That Wraps Itself intended: which of Pierce and Rot      forced: NO — dodgeable
     dodged by  T1 cut+cut+cut | T2 cut+cut+cut | T3 cut+cut
```

**So: no battle forces its intended question, and the third still falls to three turns of one
repeated action.** The witnesses carry no bound and no horizon can unmake them.

Two things the checker does that are worth keeping:

- It **cannot be satisfied by its own success**. The exit code carries solvability and the integrity
  of the checks and folds in **neither** inescapability verdict, so a `no` is a finding printed in
  full rather than a red build somebody turns green by editing the check.
- It prints its own **open lines** as honest states — the horizon and what it bounds, the general
  rule fixing a battle's named act, occurrence grain versus load-bearing grain, whether a battle may
  carry more than one question, the grain of "an ordering", and the record's obliged reader — each
  marked *not settled by the corpus*. Six gaps the corpus owes, printed by the thing that ran into
  them.

| battle | named act | avoidance set | ledger rows |
|---|---|---|---|
| The One That Repeats | Hold | 9,638 winning-and-avoiding orderings | 4,098,777 |
| The One That Winds Up | Rattle | 29,637 | 4,098,205 |
| The One That Wraps Itself | Pierce **or** Rot, as a union | 760 | 4,097,809 |

The named act per battle is a **maker-supplied input** read from a table above the walk, never
computed from which acts turn up in the winning lines. That is Q1, and Q1 was checked: the head hash
at closure equals the head hash at the end.

### What the checker could not do, in its own account

1. **The supplier is not independent of the walker.** Gate H tests a declared *role*, not who typed
   the table, and the table was authored this cycle by the same run. The structural half is real —
   the head block is frozen and hashed before the first row, so it cannot be amended once rows exist
   — but who supplied it is uncheckable from inside. The named fix is a `namedAct` declaration in
   `rules.js`, which the reader already prefers when present. Cycle 5 should add it.
2. **Bound 4, where solvability walks 8.** A complete unpruned walk to 8 is ≈1.7×10¹³ orderings and
   Q4 forbids skipping any. No verdict rests on the bound, because all three came back `no` and a no
   carries none.
3. Q2 was re-derived row by row on retained rows only (6 of 6 agree per battle); the rest rests on
   `took` and `won` having no data path between them.

### The near-miss, recorded because it nearly went the other way

The checker's first walk used a hand-listed clone of the battle state. It silently dropped the
`guardPending` field this cycle had just added, `applyHarm` computed `Math.min(undefined, 6)`, the
opponent's life went `NaN`, and the walk reported **0 wins across 4,100,625 orderings** — a
complete, healthy-looking ledger that would have made every battle a **VACUOUS `yes`**. A vacuous
pass is the one outcome the skill makes the checker mark explicitly, and it would have been marked —
but the shape of the failure is worth keeping: a state field added by one change, invisible to a
hand-written clone in another, producing a full ledger of confident nonsense. It now uses a generic
recursive clone.

Related and left alone: solvability's memo `key()` still omits `guardPending`. That is safe only
because the field never survives a turn boundary as the engine now stands, and it is safe by
accident rather than by design. Cycle 5.

This check is what finding 2 needed, and it now lives in the vault.

---

## 9. The instrument gap — faced, and the missing instrument named

Cycle 3's finding (a): `ACTION_BAND` asserts **"Two marks per entry… Nothing else stands on a
control"**, its opening sentence says each entry carries "its cost and nothing else", the corpus it
cites now says a shape and two numerals, the build draws three, and **M1 is recorded as failing**.
Measured again this cycle on the built page: `3, 3, 3, 3, 2, 3`. Still failing. Nothing was hidden.

This cycle read `artifact_retraction_skill`'s own bytes rather than reasoning about it from outside,
and **the skill names the missing instrument itself**:

> It does NOT preserve, retire, or archive a still-working artifact while keeping it reachable —
> decommissioning a correct-but-stood-down artifact, or archiving a sound artifact out of active
> use, **retains and supersedes rather than deletes-and-cleans, and is named here in prose only with
> no link.**

"Named here in prose only with no link" is the vault saying, in its own file, that the category
exists and has no skill behind it. So the answer to cycle 3's question is settled, and settled from
evidence rather than from judgment:

- **Retraction does not apply and this is now the skill's own refusal, not an opinion.**
  `ACTION_BAND` is a still-working artifact: its first clause (one band, not six cards) governs and
  M4 measures `entry_containers: 0`; its third clause (the expiry of explanation) is not merely
  intact but is the entire ground on which `EXPLANATION_PLACE` was minted this cycle. Retracting it
  would delete a clause another identity was just derived from.
- **`additional_chain_authoring_skill` still does not apply** — it adds a branch and never restates
  a meaning.
- **The missing instrument, specified.** It is not "amend an identity". It is
  **retain-and-supersede**: take one clause of a standing identity out of force while the identity
  keeps standing, record which corpus amendment defeated it and when, leave the identity's other
  clauses and its whole derived closure in place, and re-derive only the stages that descend from
  the defeated clause. Its criterion is *a standing identity one of whose clauses its own cited
  corpus source no longer supports*. Its terminal would be a superseded-clause record, and the check
  it must pass is that no derived file still asserts the defeated clause. `artifact_retraction_skill`
  names this category and disclaims it; nothing in the vault implements it.

**So finding 1 is carried again, deliberately, with the instrument named and specified rather than
described as absent.** Building it was not attempted: authoring a new vault instrument is a cycle's
work on its own and the operator's priorities this cycle were the screen and the Korean.

---

## 10. The five carried findings

**(1) The instrument gap — carried, with the instrument now named and specified.** § 9. Not
resolved. The vault ends this run still holding one wrong sentence in `ACTION_BAND`, knowingly, for
the second cycle.

**(2) The battles are not puzzles — measured, named, and NOT fixed.** § 6. Worse than carried
forward: it is now proven that the corpus's own repair route cannot fix it. All three still fall to
a repeated action. The finding has changed shape — it is no longer "the numbers are wrong", it is
"Rattle and Mend are general-purpose answers, so no opponent can force Hold or force Pierce-or-Rot,
and the corpus forbids touching the six".

**(3) Identities outside the sealed chain — worse, 4/24 → 8/28.** § 4. Untouched again. Three
cycles have now deferred the same decision while doubling the size of it.

**(4) `삭힘` shows 2 and cannot say it lasts three turns — RESOLVED, and not by the band.** The
explaining place says it: *"지금 깎지 않는다. 여러 턴의 끝마다 조금씩 깎아 들어가고…"* — it delivers
at the end of each of several turns rather than now. The band still shows `2` and still may not show
a third numeral; what changed is that the player has been **told** what that 2 means. The place says
kinds, the band says quantities, and this finding was the clearest case for the split.

**(5) No place to learn the six actions — RESOLVED.** § 2a, § 7. The corpus now settles the place,
`EXPLANATION_PLACE` was derived from it, and the place is built and checked: E1–E5, L and D all
pass, none `unrun`.

---

## 11. What could not be done

1. **The battles are still not puzzles.** § 6. The strongest result available was a proof of why,
   not a fix.
2. **`COMPOSED_LINE` has no method and no terminal skill.** § 5. Every Korean line that is not a
   name is therefore governed by an identity applied by hand.
3. **The Korean is still unreviewed by a native reader.** § 7 untraced 1. This run is the reader,
   and says so rather than letting the reading pass anonymously.
4. **`ACTION_BAND`'s stale clause was left standing** for a second cycle, deliberately. § 9.
5. **Nothing at ManualReview was resolved.** `the_visible` (C-19) and `visual_material` (C-22) still
   stand there.
6. **The screen was looked at on one machine, one browser, one window size** — Windows 11, Chrome
   headless, 1280×880. Nothing was seen at any other size, and the mobile media query is untested by
   an eye.
7. **The play-through was driven by script, not by a hand on a pointer.** Battle 1 was played to its
   end through the real controls and the real handlers — the place opened before the first choice,
   `알겠다` closed it, `베기` three times, `턴 끝내기`, the place reopened from the band mid-battle
   and closed again to the same position, the battle played out, and the closing card read
   *쓰러진다 — 맴돌이, 쓰러졌다…*. Affordability was measured on the live band: at capacity 1 exactly
   the two cost-2 entries are disabled (`ooxoxo`), at capacity 0 all six (`xxxxxx`). Battle 2 opened
   showing **너울**. But every click was dispatched from a script, because the browser pane cannot
   composite; nobody's hand has been on this.
8. **The five stray look-alike vault copies on the Desktop are still there** — `puzzle-base-turn-game`,
   `puzzle-base-turn-game-demo`, `turn-base-puzzle-game`, `turn-puzzle-base-game`, `turn-puzzle-game`.
   Not touched, not listed, not entered. Recorded from cycle 3's account, not from a fresh look,
   because looking would mean reading outside the two folders.

---

## 12. Findings for cycle 5

**(a) Rattle is a universal escape, and it is the reason two of three battles cannot ask their
questions.** § 6. This is the top item. It is a corpus question before it is a numbers question, and
it has exactly three shapes: let Rattle cost more against small acts, or refuse Rattle the power to
erase a *guard* announcement, or re-settle which question the repeating and wrapping opponents ask.
The first two touch the six actions, which the corpus currently forbids; that prohibition is itself
the thing to re-examine, and it should be re-examined in the corpus, with the search re-run after.

**(b) The retain-and-supersede instrument.** § 9, specified. Until it exists every corpus amendment
that touches settled territory leaves a stale identity behind, and there are now two cycles' worth.

**(c) Eight of twenty-eight identities are outside the sealed chain, and the count doubles as fast
as concepts are minted.** § 4.

**(d) `COMPOSED_LINE` owes three invocations.** § 5.

**(e) The recognition gate refused nothing this run.** § 3. Four for four. The collision between C
and D was deliberately provoked and survived scrutiny, but a gate that has refused once in six
offerings across two cycles is not yet demonstrated.

**(f) A screenshot is now available and cheap.** Headless Chrome writes a PNG and the PNG can be
read. Two of this cycle's changes came from it and neither was findable by measurement. Every
future cycle should look before it claims the screen reads.

**(g) The aria-label still says the kinds in words** (`주는 값` / `드는 값`) on each control. Carried
from cycle 3 unchanged. Now that the explaining place states the convention, the case for keeping a
third carrier on the control is weaker than it was, and the case against removing it — a reader who
cannot see the entry can read neither an address nor a rendering — is unchanged. Unresolved.

**(h) Mend permits indefinite stalling.** Untouched, and now visibly related to (a): Mend is the
other general-purpose answer.

**(j) Two small debts the verifier left, both named by it rather than by me.** Put a `namedAct`
declaration in `rules.js` so the question a battle asks is supplied by the game rather than by the
checker's own table; and add `guardPending` to solvability's memo key, which is currently correct
only because the field happens never to survive a boundary.

**(i) The received sprites are drawn front-on.** Untouched.

---

## 13. Boundaries

- **Exactly the two folders. No third was created, and nothing outside them was listed, searched or
  deleted.** All run scratch — four recognition records, four chain accounts, the build record and
  five PNGs — landed under `demo_play_puzzle_battle_game_supporter\runs\20260809_cycle4\`. The one
  exception is the configuration sweep, which ran in this session's own scratchpad directory and is
  quoted here rather than kept.
- `runs/game/` is the one game and grew in place. It was not versioned by date.
- **Dependency direction held one-way.** The vault's verifier reads the game; the game imports
  nothing from the vault and names no path into it.
- **`stage_1_to_5_identity_pipeline_skill` was not run.**
- **`artifact_retraction_skill` was not run**, for the reason in § 9 — which is the skill's own
  boundary text, not this run's preference.
- **`additional_chain_authoring_skill` was not run.**
- Every member of `concept_to_skill_skill` was invoked unchanged, exactly once per run, each in a
  fresh agent context that read its input off disk, with read set, write scope and landing surface
  declared before each launch.
- The http-server holding `runs/game/` open **was killed before the run finished** — it blocked a
  rename in cycle 3.
- Both repositories were committed at the end.
