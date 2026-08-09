# Cycle 003 — the two numerals, and Korean

Run date: 2026-08-09. Unattended. This file is the run's own account; the operator reads it instead
of having watched.

Unlike cycle 2, **this cycle had git**. Both folders were committed at `cycle 2 state — before cycle 3`
before anything was touched, so every "before" below is a real diff and not a summary of a summary.

---

## 1. The two goals, and where they came from

Both were set by the operator, and both came out of cycle 2's own account rather than out of taste.

**Goal 1 — resolve the contradiction cycle 2 exposed.** Cycle 2's finding (c) recorded that the
amended corpus had come to contradict itself: the screen document required each available action's
*value* on screen as an exact number, while the game document said the band carried *"cost… and
nothing else"*. Cycle 2 followed `ACTION_BAND` and therefore broke the screen clause — cycle 1 showed
`6 harm`, cycle 2 showed only the cost. The operator's decision: **the icon carries BOTH, as numerals
and not as words**, with the two distinguishable because a value and a cost are different kinds of
quantity and must not be confusable.

**Goal 2 — the game screen in Korean.** Every word the player sees. Code comments, identifiers and
the corpus stay English. The operator named `TYPEFACE` as the identity this lands on.

---

## 2. The corpus diff — real, from git

Two documents changed; the other five are byte-identical to the cycle-2 commit.

```
_input/_document/the_game_this_corpus_describes_2026_08_07.md            | 27 +++++++++++++++++----
_input/_document/what_the_screen..._to_be_possible_2026_08_07.md         | 13 ++++++++++-
2 files changed, 35 insertions(+), 5 deletions(-)
```

### 2a. The action-band clause — SD-01

**Before** (the exact bytes, from `git show HEAD:...`):

> The six actions stand as **one band of icons** along the bottom, each with its cost on it and nothing
> else — not six labelled cards. A card explains; a band is reached for. The player learns what an
> action does once and thereafter needs only to find it, so after the first battle the words are cost
> without benefit, while the row of shapes stays fast to read for as long as the game is played.

**After** — the first paragraph keeps its claim and gains one sentence; a second paragraph is new:

> …stays fast to read for as long as the game is played. What expires is the **explanation**, not the
> quantities: a word is needed once, but a number that must be counted afresh every turn is needed
> every turn.
>
> So each entry carries a shape and **two numerals, and no word** — what the act delivers, and what it
> costs. Cut shows 6 and 1; Hold shows 5 and 1; Rattle delivers no quantity of its own and shows only
> its cost. The two numerals are of **different kinds**: one is counted against a life total, the other
> against the capacity left this turn, and a player who takes one for the other has been handed the
> wrong arithmetic. They are therefore told apart on the control itself — by where each sits and by how
> each is drawn — and never by a word saying which is which.

### 2b. The screen document — SD-06

The may-not-be-missing list item changed from
*"the available actions, each with its value and its cost"* to
*"…, both standing on the control itself"*, and a new paragraph was added stating that where two
numbers share a control, what kind each is must be readable without a word; that both stand on the
control because *"a value that has to be hovered for or opened is a value the count is interrupted to
get"*; and that an action delivering no quantity **shows only its cost** — *"that is the absence of a
value, not a value of zero"*.

**The contradiction is gone.** SD-06 now says value and cost both stand on the control; SD-01 says the
entry carries two numerals and no word. Neither forbids what the other requires.

### 2c. The Korean clause — SD-01

New, two paragraphs: *"**Every word the player reads is Korean.**"* — naming the opponents' names, the
announcement, the guard and lingering marks, the end-turn control and the closing cards — followed by
*"Only what is *played* is Korean; what is *built* is not."* It deliberately settles nothing about the
face, and instead hands the question on: *"the letters it will now be asked to draw are Hangul
syllables rather than Latin ones. What that requires is treated where drawing letters is treated."*
That is a pointer at SD-07's standing § *What drawing letters requires*, which already names Hangul.
**No new corpus text was written about typefaces**, because the corpus already had it.

---

## 3. Concepts offered, and what the recognition judged

Two raw candidates, one per call, each offered **unnamed** — the recognition named and judged them.
Both were the operator's suggestions. No third was manufactured to raise the count.

| # | raw unit offered | name the recognition gave it | judgment | outcome |
|---|---|---|---|---|
| A | two exact numerals on one control, one stating what the act delivers and one what it costs, told apart by place and drawing rather than by a word | `NUMERAL_KIND_DISCRIMINATION` | **`carries a structural role`** | full chain derived |
| B | text about to be drawn in a writing system the chosen face may not hold | `GLYPH_COVERAGE` | **`only a word in prose`** | `mere_word_terminal` — nothing declared |

### The rejection, which is the more valuable of the two results

Cycle 2 closed by admitting *"the recognition gate was never observed rejecting anything"*. It has now
been observed rejecting something, and the reasoning is worth keeping:

- `TYPEFACE` does not merely mention coverage — coverage is **one of its two defining clauses**, its
  entity boundary indexes *"its coverage against the character set actually required"* as a field, and
  its skill carries a section headed *"Why coverage is a relation"*, which is precisely the
  component-versus-relation distinction the case for declaring rested on.
- `TYPEFACE`'s own *"held at MANUAL upstream and is not settled here"* is a deferral of the
  **declaration**, not a vacancy in the **meaning** — which `TYPEFACE` goes on carrying meanwhile.
- The corpus itself routes the question back: the new Korean clause ends *"What that requires is
  treated where drawing letters is treated"*, naming the very section `TYPEFACE` was harvested from.
- Asked directly what `TYPEFACE`'s existing procedure leaves undone, the recognition answered
  **nothing** — every operative clause of the candidate lands on an existing step of the standing
  skill, and the standing skill is in fact *stronger*: the candidate said settle it "by putting the
  actual letters in and looking", while its own middle sentence explains why looking can be deceived
  by a silent substitution. Enumerate-and-test-per-glyph survives that objection and was already
  written.

The rejection came with a direction, and it was followed: *the correct response is to run the standing
`TYPEFACE` skill at a new set version.* That is § 6 below. **A rejection that tells you what to do
instead is not a dead end**, and this run would have been worse off had the gate accepted.

### What candidate A's recognition reported about coverage

Checked against all 23 standing identities. It adjudicated `ACTION_BAND` explicitly and took the
independence reading, showing the case runs both ways: a band satisfying `ACTION_BAND` in full can
still print `6` and `1` identically with no positional convention (ACTION_BAND passes, this fails),
while six labelled cards with delivered top-left and cost bottom-right fail `ACTION_BAND`'s first
clause and satisfy this one entirely. So the candidate's question would still arise on a surface that
was not a band at all.

It also reported, unprompted, the finding in § 4 below.

Nothing at ManualReview was resolved, disowned or touched. `the_visible` (C-19) and `visual_material`
(C-22) still stand there.

---

## 4. The conflict, stated plainly

**The operator asked for something a standing identity forbids, and this is that said out loud rather
than smoothed over.**

`_identity/ACTION_BAND.md` asserts:

> **Two marks per entry.** An identifying shape and a cost numeral. Nothing else stands on a control.

and its skill's **M1** makes it mechanical: *"Exactly two per entry: the shape and the cost numeral.
Any third mark is a defect against that entry."*

The build now draws **three** marks on five of six entries. **M1 fails, by design, and is recorded as
failing.** The measurement is in § 7.

### What is actually wrong, and what is not

That sentence in `ACTION_BAND` was derived from the pre-amendment corpus clause *"each with its cost on
it and nothing else"* — text that **no longer exists**. So the identity now carries a sentence its own
cited source contradicts. Both this cycle's recognition run and its identity-authoring run flagged it
independently, without being asked to.

But `ACTION_BAND` is **not structurally wrong**, and that matters for which instrument applies:

- Its first clause (one band, not six cards) is untouched and still governs — and the build still obeys
  it: M4 measured `entry_containers: 0`.
- Its third clause (the expiry of explanation) is untouched, still true, and was *strengthened* by the
  amendment, which now distinguishes the explanation that expires from the quantities that do not.
- Only the mark-**count** is falsified.

`artifact_retraction_skill` was therefore **not** run. Its own stated criterion is an artifact that is
*"a mistaken assertion that should never have been made"* — and `ACTION_BAND` should have been made; it
was correct against the corpus of the day it was written. The ground moved under it. Retracting it
would also destroy two clauses that are still right and are still load-bearing for this build.

`additional_chain_authoring_skill` was **not** run either: it adds a *branch* to an identity and
explicitly never restates an identity's meaning, so it cannot correct a clause.

### The instrument gap — the real finding

**The vault has no instrument for amending a standing identity in place when the corpus it was derived
from is amended under it.** The three available moves are: declare a new concept
(`concept_to_skill_skill`), add a branch (`additional_chain_authoring_skill`), or withdraw entirely
(`artifact_retraction_skill`). None of them is "this identity is still right about two things and now
wrong about one".

So this cycle did what it was told to do and no more: it **said so** rather than quietly bending either
side. The corpus is the ground and the build follows the corpus; `ACTION_BAND`'s stale sentence is left
exactly as it stands, un-edited, and is carried to cycle 4 as finding (a).

The new identity does **not** quietly annex the territory. `NUMERAL_KIND_DISCRIMINATION`'s Boundary says
in its own bytes: *"Not the count of marks an entry may carry"*. It refuses the question. The conflict
is `ACTION_BAND`'s alone and stays there.

---

## 5. The identities the vault now holds

**24**, up from 23. One added, none removed, none edited.

**New this cycle (1): `NUMERAL_KIND_DISCRIMINATION`** — with its full chain, each stage derived in a
fresh context that read the previous stage's file off disk and ran the five-check gate before writing:

```
_identity/NUMERAL_KIND_DISCRIMINATION.md
  → _goal/numeral_kind_discrimination_goal.md
  → _task/numeral_kind_discrimination_task.md
  → _knowledge/numeral_kind_discrimination_knowledge.md
  → _method/numeral_kind_discrimination_method.md
  → _skill/NUMERAL_KIND_DISCRIMINATION/SKILL.md
```

Its content in one line: *where two exact numerals stand together on one control, which kind each is
must be recoverable from that numeral's placement and rendering alone* — carried **twice**, because a
delivered `3` and a charged `3` are the same mark and nothing in the numeral itself says which.

It carries no Stage 1/2/3 links and says so, like the three cycle-2 identities. **The two-class problem
from cycle 2 § 4 is therefore not fixed and is now larger: four of twenty-four identities sit outside
the sealed OrderedIdentityChain.** Carried as finding (b).

`GLYPH_COVERAGE` was **not** declared — see § 3.

---

## 6. The TYPEFACE decision

The standing `TYPEFACE` skill was run unchanged, at a new set version, as the rejection of candidate B
directed. It is the only skill this cycle that already existed and simply had its trigger fire.

**Set `LAMPLIGHTER_DISPLAY_SET v2.1`, 122 characters**, split by stack, because coverage is a relation
between one face and one set and never a property of a face alone:

| stack | draws | set |
|---|---|---|
| `--sans` | every word the player reads | 110 — 106 Hangul, space, `,` `.` `—` |
| `--mono` | every counted numeral **and** the guard / lingering marks | 22 — 10 digits, space, `/` `×`, **and 9 Hangul** |

The set is **closed**, not `checked against subset S only`: every string is a literal in `text.ko.js`,
numbers are integers the engine clamps to `[0,max]`, and there is no locale formatting, no date, no
fetched text and no user input anywhere on the page. That was established by grep, not assumed.

### What the run actually found — four things, none of them predictable from the source

1. **`Pretendard` is not installed on this machine.** Not in the registry, not in `C:\Windows\Fonts`.
   The build has named it first since cycle 1. Step 1 **refused it on terms and stopped without
   testing it**: this run may not download it, a file that cannot be opened has a marking that cannot
   be read, and the corpus says unknown terms mean unusable. It has been **removed from the stack, not
   demoted** — a face refused on terms may not stand at the head and carry the coverage claim.

2. **The Hangul was being drawn by a face nothing had asked for.** Measured on the built page: the
   stack said `Pretendard, system-ui, …` and `Malgun Gothic` was doing the drawing, reached through
   `system-ui`. That is the corpus's *"silent substitution … the worse case, since the text still reads
   and nothing announces that the chosen face is not the face being seen"* — happening, in this build,
   unnoticed.

3. **The mono stack does draw Hangul, and the assumption that it does not was false.** `.mark` is
   styled `font-family: var(--mono)` and carries `방어`, `삭힘`, `남은 것 없음` — nine Hangul syllables
   through a stack that named no Korean face at all. The skill's instruction was to *check* that claim
   against `ui.js` rather than assume it. Checked; false.

4. **`↺` (U+21BA) is held by no text face on this machine** — not Malgun Gothic, Segoe UI, Arial,
   Tahoma or Batang. The restart control's only mark was being drawn by silent substitution too. The
   decision on it was **RESTRICT**: take the character out of the required set rather than let one
   glyph dictate the face. It is now an inline SVG, like the six action icons — a picture carrying
   identity, which pictures are allowed to carry.

### The decision, in the skill's own three words

**REPLACE** for the Hangul misses; **RESTRICT** for `↺`. Neither field left empty, which the skill
calls a defect rather than a default.

```css
--sans: "Malgun Gothic", "맑은 고딕", "Apple SD Gothic Neo", "Noto Sans KR", NanumGothic, system-ui, sans-serif;
--mono: ui-monospace, "Cascadia Mono", Consolas, "Malgun Gothic", "맑은 고딕", "Noto Sans KR", monospace;
```

`--mono` keeps monospace faces first so digits stay tabular — the corpus requires a changing number not
to shift the layout around it — with a Hangul-holding face **named** behind them. Measured after the
change: digits are drawn by `Cascadia Mono`, Hangul by `Malgun Gothic`, and `88` and `11` measure the
same width. The substitution still happens; the difference is that it is now **declared** instead of
silent, which is the whole of what the corpus asks.

### Bundling: nothing, and now for a costed reason

Cycle 2 bundled nothing because nothing needed it. This cycle bundled nothing after refusing four
candidates on their **actual file markings**, read off the files rather than off the supplier's
reputation: the Microsoft-supplied faces permit display and document embedding but not web-font
redistribution; `NanumGothic` names an owner and grants nothing; `Cascadia Mono`'s own file
contradicts itself (a Microsoft-supplied name record against an OFL URL). `Noto Sans KR` (SIL OFL 1.1)
is the one **verified-bundlable** candidate and is recorded in `ASSETS.md` as the named next option
rather than taken.

**Nothing was downloaded, so `ASSETS.md` gained no "moment of taking" row for a font.** It gained the
terms state and the coverage state written side by side, which is what the skill's step 6 requires.

The residual risk is stated rather than hidden: a machine with no Korean system face at all — a bare
Linux container — still draws no Hangul, and `Noto Sans KR` is the named way to close that.

---

## 7. What changed in the game, and what each change answers to

Rules were **not** touched. `rules.js`, `engine.js` and `art.js` are byte-identical to the cycle-2
commit; `git diff` on them is empty. Changed: `index.html`, `style.css`, `ui.js`, `ASSETS.md`, plus one
new file.

### Traced

| change | answers to | how |
|---|---|---|
| new `text.ko.js` holding every player-facing string | corpus SD-01 "Every word the player reads is Korean" + `TYPEFACE` | one file is what makes `TYPEFACE`'s step 2 possible at all — a required character set can only be enumerated if the strings have one place to be enumerated from |
| `rules.js` keeps its English `name` / `asks`; the Korean is keyed off the English ids | corpus SD-01 "Only what is *played* is Korean; what is *built* is not" | and it keeps the no-rule-change guarantee exact — the values file was not opened |
| `lang="en"` → `lang="ko"` | `TYPEFACE` | the declaration is what lets a browser pick Korean line-breaking and a Korean face; leaving it is one of the ways a page silently gets the wrong one |
| the six entries gain a delivered numeral; Rattle gains nothing | corpus SD-01/SD-06 as amended; `NUMERAL_KIND_DISCRIMINATION` | the operator's decision, and the identity that carries it |
| delivered at top-left / cost at bottom-right, both absolutely positioned | `NUMERAL_KIND_DISCRIMINATION` step 1 | both places are addresses in the entry's **form**, not positions in a flow — which is what makes K3 hold on Rattle |
| delivered 21px/700, cost 13px/400, one pair per kind everywhere | `NUMERAL_KIND_DISCRIMINATION` K5 | one size and one weight per kind, on every entry and every value, so the drawing says *kind* and never *amount* |
| Rattle's delivered place left literally empty — no `0`, no dash, no placeholder | `NUMERAL_KIND_DISCRIMINATION` K2/K3 | *"the empty place is an absence of a value, and a zero is a value"* |
| announcements re-shaped as *what happens — em-dash — number* | corpus SD-01 (Korean) + `ANNOUNCEMENT` | Korean particles agree with the preceding syllable, so a particle after a changing numeral would itself change as the numeral changed. The one thing the player chooses against may not wobble |
| `--sans` / `--mono` replaced, `Pretendard` removed | `TYPEFACE` | § 6 |
| `↺` replaced by an inline SVG | `TYPEFACE` (RESTRICT) | § 6 item 4 |
| `ASSETS.md` rewritten with terms state and coverage state side by side | `TYPEFACE` step 6, `USAGE_TERMS`, `ORIGIN_OF_VISUAL_MATERIAL` | neither state implies the other, so both are written |

### Checks run against the **built page**, not the source

Every check below was executed against the running screen at `http://localhost:8123`.

**`NUMERAL_KIND_DISCRIMINATION` — K1–K6, each with its failing shape pre-registered:**

- **K1 pass.** Every `kind_source` names an off-screen owner — `HARM` (cut, pierce), `GUARD` (hold),
  the restoring act (mend), the lingering act (rot), and the `CAPACITY` budget for every cost. None is
  read off the address it sits in.
- **K2 pass.** Five entries `both_filled`, one `delivered_empty`. Every numeral sits at one of the two
  addresses; measured stray text on all six entries: **0**. Nothing at all stands in Rattle's empty
  place.
- **K3 pass.** Rattle's sole numeral measures `bottom 4 / right 7` — field for field identical to the
  cost numeral on all five other entries. It does not slide and it does not centre. `delivered` is
  `null`, not `"0"`.
- **K4 pass, both passes.** *(a) rendering flattened*: addresses alone give `{D: top-left, C:
  bottom-right}` — two values, constant across all six. *(b) address discarded*: renderings alone give
  `{D: 21px/700, C: 13px/400}` — two values, constant. Each carrier separates the kinds **on its own**,
  which is the thing this check exists to catch.
- **K5 pass.** Within `delivered`, values 6, 5, 4, 2, 5 are all drawn 21px/700. Within `cost`, values
  1, 1, 2, 1, 2, 1 are all drawn 13px/400. The value **2** appears in both kinds — delivered on Rot,
  charged on Pierce and Rattle — and is drawn with the two different pairs.
- **K6 pass on the drawn surface, with one thing named rather than left to be found.** No header, no
  legend, no effect line; measured stray text 0; the band carries no border. The `title` tooltip
  carries the action's **name** only, which is identity and not kind.
  **But the `aria-label` does carry the kind in words** (`주는 값` / `드는 값`). That is a third
  carrier of kind on the control, and K6 lists hover and assistive text among the places to hunt one.
  It is kept deliberately: a reader who cannot see the entry can read neither an address nor a size,
  which are the only two carriers the drawn control spends, so removing it would leave that reader
  with nothing. It is **not** a drawn mark and does not appear in K6's flattening of the visible
  surface. Recorded here rather than quietly passed.
- **Honest state carried:** `convention's teaching place — not settled by the corpus`. The corpus never
  says where a player learns that top-left means delivered. Not invented.

**`ACTION_BAND` — M1 FAILS, M2–M6 pass:**

- **M1 — FAIL.** Measured marks per entry: `3, 3, 3, 3, 2, 3` against an admitted 2. See § 4. The
  skill's stop rule says a defect at M1 stops the build; the build proceeded anyway, on the corpus's
  authority, and that decision is recorded here rather than hidden behind a softer word.
- **M2 — carried from cycle 2, not re-run.** `art.js` is byte-identical, so the six shapes are the
  same six shapes checked at 38px last cycle. The icons are still drawn at 38px (measured). Stated as
  carried rather than claimed as fresh.
- **M3 pass.** All six entries measure 169.2 × 62, icon 38px, stroke 1px, opacity 1. Nothing is larger,
  heavier or brighter than anything else.
- **M4 pass.** `entry_containers: 0` — no entry has a border or a background of its own; the band is
  one region.
- **M5 pass.** Costs read `1, 1, 2, 1, 2, 1`, matching the action table in `rules.js` exactly.
- **M6 pass.** Positions `베기, 버팀, 꿰뚫기, 삭힘, 흔들기, 기움` measured identical at the opening of
  battle 1 and battle 2, after winning battle 1 through the real UI.

**`SCENE` pass.** Region map read off the DOM: **8** regions present, `bordered: no` on all 8, `0`
regions outside the scene's extent. No ninth region was invented for the delivered numerals — they sit
inside the existing `action_band` entries.

**`ACCOMPANYING_PROPORTION` pass.** Four rows (both life bars, capacity pips, lamp glow), all four with
their exact numeral present and visible at the same moment. No substitution, none unanchored.

**`TYPEFACE` — measured, not taken on trust.** The first coverage test I wrote reported *every* face
covering *every* character, including `Segoe UI` and `Consolas` on Hangul. That test was wrong: it
measured the browser's fallback chain rather than the named face, and so **reproduced the exact failure
the corpus describes**. Re-done by rendering each glyph as `"<face>, monospace"` and as `monospace`
alone and comparing pixels, so a glyph the named face did not supply is visible as an identical
result. After the fix: 41 live characters, **0 misses** against the first named face; Hangul drawn by
`Malgun Gothic` (named), digits by `Cascadia Mono` (named); `88` and `11` measure the same width.

**Play.** A turn resolved in the fixed order: 베기 took the foe 46→40, 삭힘 placed `삭힘 2 × 3`, 버팀 set
`방어 5`; on 턴 끝내기 the announced strike-4 was fully absorbed by guard (player unchanged at 20),
lingering then fired (40→38, count 3→2), guard expired to 0, capacity restored to 3. Affordability
measured at every capacity: at cap 1 the two cost-2 actions are disabled and only those two; at cap 0
all six are. All three battles were then played to their end through the real UI, and the closing cards
read in Korean.

**Console clean, all assets 200**, including `text.ko.js`. The only warnings in the console came from
my own measurement canvas, not from the game.

### Untraced — my judgment, not a skill's

Listed separately because a change that cannot be traced to a derived skill must be said so.

1. **Every Korean string.** The corpus says the words are Korean; it does not say which words. `베기`,
   `삭힘`, `되풀이하는 것`, `어둠은 뒤에 남았다` and the rest are **mine**. A native reader should go
   over them; `삭힘` for Rot and `기움` for Mend in particular are choices, not translations.
2. **The four values in the convention block** — top-left, bottom-right, 21/700, 13/400. The skill
   says explicitly that all four are chosen at step 1 because the corpus names no top, bottom, size or
   weight. So the *convention* is traced and the *numbers in it* are mine.
3. **The announcement's em-dash shape.** The reason is real (particle agreement); the specific
   punctuation is mine.
4. **The restart SVG's actual path.** `TYPEFACE` required the character to leave the set; what shape
   replaces it was not settled by anything.
5. Everything cycle 2 listed as untraced and this cycle did not touch: the figure and numeral
   magnitudes, where "End turn" went, the idle bob, hover feedback.

---

## 8. The verifier

Run from the vault root, `node _validation/verify_solvable.mjs`:

- **Before this cycle's changes: PASS** — all 3 battles, each with a walked winning line.
- **After: PASS** — unchanged.

Expected, since it imports only `engine.js` and `rules.js` and neither was touched — but run both
times anyway, because "expected to be unaffected" is not a result. Both files verified byte-identical
by `git diff`.

---

## 9. Findings for cycle 4

### New

**(a) `ACTION_BAND` carries a sentence its own corpus source contradicts, and the vault has no
instrument to fix it.** § 4. This is the most important thing this cycle turned up. The three
available moves are declare-new, add-a-branch, and withdraw-entirely; none of them is "amend one
clause of a standing identity whose corpus moved". Until such an instrument exists, every corpus
amendment that touches settled territory will leave a stale identity behind. Cycle 4 should decide
whether to build the instrument, or to accept retraction-and-re-mint as the way (which costs the two
clauses that are still right), or to accept stale clauses as a permanent condition.

**(b) Four of twenty-four identities now sit outside the sealed OrderedIdentityChain.** Cycle 2's
finding (e) was three of twenty-three; not acting on it has made it bigger, and it grows by one every
time `concept_to_skill_skill` runs. The decision cycle 2 deferred is still owed.

**(c) All three battles fall to Cut-spam in three turns each — this is worse than cycle 2 reported.**
Cycle 2 said the battles solve by Rot-spam. Measured through the real UI this cycle, three Cuts a turn
is 18 harm a turn, and:

| battle | opponent | turns | damage taken | the question it is supposed to ask |
|---|---|---|---|---|
| 1 | 되풀이하는 것 | 3 | 0 | when Hold is a gain — **never asked** |
| 2 | 힘을 모으는 것 | 3 | 3 | when Rattle is used — **never asked**; the prepared 18 never lands because the fight ends first |
| 3 | 스스로를 감는 것 | 3 | 5 | Pierce or Rot — **never asked**; the guard-6 never bites, because the player acts before the announced guard resolves |

So the cheapest, most obvious action beats all three opponents faster than any intended line, and not
one of the three per-opponent questions is ever put to the player. **This is a rules problem and no
rule was changed this cycle, as instructed.** It is the thing most worth fixing next, and it is a
design question before it is a numbers question: Cut at 6 harm for 1 capacity dominates everything.

**(d) Rot's delivered numeral shows `2` and cannot show that it lasts 3 turns.** Its real delivery is
2 × 3 = 6 over three turn-ends, and the band can only say `2`. `NUMERAL_KIND_DISCRIMINATION`'s K2
forbids a third numeral and `ACTION_BAND`'s M1 forbids a third mark, so this was **not** invented
around. A player reading the band sees Rot deliver 2 and Cut deliver 6 and has been told something
true and misleading at once. The corpus does not currently settle what "what the act delivers" means
for an act that delivers over time.

**(e) A machine with no Korean system face draws no Hangul,** because nothing is bundled. `Noto Sans
KR` (SIL OFL 1.1, verified bundlable) is the named way to close it if the target ever stops being a
machine with a Korean system face.

**(f) The first coverage test I wrote was wrong in the exact way the corpus warns about** — it
measured the fallback chain and reported everything covered. Any future coverage check must isolate
the named face; the method that works is written into § 7. Worth keeping because the wrong test is the
natural one to write.

### Carried forward, unresolved

**(g) A first-time player still has no way to learn what the six actions do.** The value numeral helps
— `6` now says Cut delivers 6 — but it does not say Cut is harm, that Hold's 5 is guard that expires,
or that Rattle erases. `ACTION_BAND` recorded the learning place as unsettled by the corpus and this
cycle did not settle it either. `NUMERAL_KIND_DISCRIMINATION` records the same gap for its own
convention: nothing tells a player that top-left means delivered.

**(h) Mend permits indefinite stalling.** Untouched.

**(i) `the_visible` (C-19) and `visual_material` (C-22) remain at ManualReview.** Cycle 2's finding (c)
said these were blocking a build decision; the operator settled that decision by hand this cycle
instead, so they are no longer blocking — but they are still unresolved, and they resolve by minting.

**(j) The received sprites are drawn front-on,** so "facing each other" is still carried by placement
alone. Untouched.

---

## 10. What could not be done, and why

1. **No screenshot. The layout has still not been looked at by an eye.** The browser pane could not
   composite frames in this unattended session — the same limit cycle 2 hit, and it is not fixed. Every
   visual claim in § 7 rests on DOM geometry, computed styles, canvas pixel comparison and network
   results. **That is measurement, not seeing**, and the two are not the same thing: measurement can
   tell you the delivered numeral sits at top-left with 4px clearance and cannot tell you the entry
   looks cluttered with three marks on it. The operator should look at it. Three marks in a 169 × 62
   box with a 38px icon is the specific thing to look at.
2. **`ACTION_BAND` M2 was not re-run**, only carried, on the ground that `art.js` is byte-identical.
   Legitimate for the shapes; but the entries now have numerals in two corners that were empty when M2
   was last judged, and whether a shape stays distinguishable *with a 21px numeral over its top-left*
   is a question M2 was not asked this cycle.
3. **The Korean is unreviewed by a native reader.** See § 7 untraced item 1.
4. **`ACTION_BAND`'s stale clause was left standing**, deliberately (§ 4). The vault is knowingly
   holding one wrong sentence at the end of this run.
5. **Coverage was measured on one machine, one browser, one display scale.** Windows 11, Chrome. A
   machine without `Malgun Gothic` is untested by anything but reasoning.
6. **Nothing at ManualReview was resolved.**

---

## 11. Boundaries respected

- **Exactly the two folders, and no third was created.**
  `C:\Users\jung\Desktop\demo_play_puzzle_battle_game` (the vault) and
  `C:\Users\jung\Desktop\demo_play_puzzle_battle_game_supporter` (execution). All run scratch — the two
  recognition records, the declaration/authoring account and the TYPEFACE record — landed under
  `demo_play_puzzle_battle_game_supporter\runs\20260809_cycle3\`.
- **The stray look-alike folders are still there, and cycle 2 recorded their names wrongly.** I first
  wrote in this file that they were gone, because `ls demo_play_puzzle_battle_game*` matched exactly
  two entries. That was the wrong test: it only proved that nothing shares the *prefix*. Widening it
  found **five**, none of them named what cycle 2 said:

  | on disk now | created | contents |
  |---|---|---|
  | `puzzle-base-turn-game` | 2026-08-08 00:42 | a full vault copy |
  | `puzzle-base-turn-game-demo` | 2026-08-08 01:27 | a full vault copy |
  | `turn-base-puzzle-game` | 2026-08-08 01:29 | a full vault copy |
  | `turn-puzzle-base-game` | 2026-08-08 00:44 | a full vault copy (no `_artifact`) |
  | `turn-puzzle-game` | 2026-08-08 00:11 | a full vault copy |

  Cycle 2 listed them as `demo-play-puzzle-base-game`, `demo-puzzle-base-turn-game`,
  `demo_puzzle_base_battle_game`, `demo_puzzle_battle_game` — four names, none of which exists. So
  **cycle 2's § 9 was reporting from memory rather than from the disk**, and the folder it warned about
  cannot be found by the names it gave. That is worth more than the folders themselves: a hazard
  recorded under the wrong name is not recorded.

  All five predate this run (2026-08-08, this run 2026-08-09) and each holds a whole
  `_identity/_goal/_task/...` tree — they are the leftovers of the per-cycle-vault-copy attempt that
  broke the premise. They remain a standing hazard, because a future run told to "read the vault" could
  read one of them. **This cycle did not delete them**: deleting five folders full of derivation chains
  is not a thing to do unattended on a guess, and it was not in scope. Recommend the operator delete
  them, having first confirmed none is the one being kept.
- **Both repositories were committed** at the start of the run and again at the end, so cycle 4 can
  diff this cycle honestly, as this one could and cycle 2 could not.
- **Dependency direction held one-way.** The vault's `verify_solvable.mjs` reads the game; the game
  imports nothing from the vault and names no path into it.
- **`stage_1_to_5_identity_pipeline_skill` was not run**, as instructed.
- **`artifact_retraction_skill` and `additional_chain_authoring_skill` were not run**, with the reason
  given in § 4 rather than left as an absence.
- **No game rule changed.** `rules.js`, `engine.js` and `art.js` are byte-identical to the cycle-2
  commit, confirmed by `git diff`.
- Every member of `concept_to_skill_skill` was invoked unchanged and exactly once per run, each in a
  fresh context reading its input off disk, with the declared read set, write scope and landing surface
  fixed before each launch — as the composite's own binding requires.
