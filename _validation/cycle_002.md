# Cycle 002 — the screen

Run date: 2026-08-09. Unattended. This file is the run's own account; the operator reads it
instead of having watched.

---

## 1. What the goal was, and where it came from

The operator set it after looking at cycle 1's screen and saying it looked like **a notebook** —
bordered boxes side by side, small elements, text everywhere.

That was not a coding failure. The corpus as it then stood **forbade anything else**: it said
information was given "entirely in numbers and letters", and that pictures carried "one icon each".
A builder obeying that corpus could not have produced anything but a form.

So the corpus was amended first, and this cycle's goal was:

1. put whatever the amendment newly introduced into the vault **through the recognition gate**, and
2. change the game **from the resulting skills** — not from the coder's taste.

Point 2 is the one cycle 1 botched: the game was edited before the skills existed, so the code came
from the coder rather than from the chain. That is the vibe-coding pattern this whole architecture
exists to contrast against, and avoiding it was the whole point of this run.

---

## 2. What changed in the corpus

Two of the seven documents were amended. Five are byte-stable against the cycle-1 record.

| document | Stage-1 record (cycle 1) | on disk now | verdict |
|---|---|---|---|
| `the_game_this_corpus_describes` (SD-01) | 6879 B, 119 lines, `sha256:51ff5329…9eac4` | 8657 B, 142 lines, `sha256:6198c64f…67b6` | **amended** |
| `what_the_screen_must_carry…` (SD-06) | 3388 B, 63 lines, `sha256:fcfdb581…c2a3a` | 4456 B, 77 lines, `sha256:7b20d303…3a90` | **amended** |
| `what_one_battle_is…` (SD-02) | 76 lines | 76 lines | unchanged |
| `how_harm_is_settled…` (SD-03) | 77 lines | 77 lines | unchanged |
| `what_the_opponent_announces…` (SD-04) | 66 lines | 66 lines | unchanged |
| `what_decides_the_outcome…` (SD-05) | 61 lines | 61 lines | unchanged |
| `visual_material_and_its_terms…` (SD-07) | 87 lines | 87 lines | unchanged |

### A limit on the "before" quotations, stated rather than hidden

**The vault is not under version control, and no copy of the pre-amendment documents survives.**
The originals' bytes are gone. What can still be cited is Stage 1's own source-unit table in
`_artifact/20260808_071951_stage1_source_linked_identity_extraction_artifact.md`, which recorded each
unit's line range and a **summary** of it, plus each document's byte length and digest. So the
"before" column below is Stage 1's summary of the clause, **not the clause's original bytes**. The
digests above are what actually proves the documents changed.

| clause | before — Stage-1 unit summary | after — current text (verbatim) |
|---|---|---|
| the proportion rule | `U06-04` (SD-06:21-26) — *"Each must be shown as an exact number rather than as a proportion"* | *"**A proportion may stand BESIDE the number; it may never stand INSTEAD of it.** … What is forbidden is the substitution, not the bar."* (SD-06:27-31) |
| how large a picture may be | `U06-10` (SD-06:54-56) — *"Pictures carry identity and not magnitude, **one icon each**"* | *"a picture may carry it as fully and as **largely as it likes**."* (SD-06:65-69) — "one icon each" is gone |
| what the screen is | `U01-19` (SD-01:100-104) — *"A dark ground with one warm lamp; information given **entirely in numbers and letters**"* | *"The screen is a **place before it is a display**. There is ground the figures stand on and a dark behind them that the lamp does not reach … the panelling goes, and what is left is one scene with things standing in it."* (SD-01:104-109) |
| what a picture may do | `U01-21` (SD-01:110-112) — *"Pictures make actions and states distinguishable at a glance and **no further**"* | *"a proportional bar may accompany a life total so long as the total itself is right there beside it. The values sit **on** the scene…"* (SD-01:111-117) — "no further" is gone |
| the action controls | *(no Stage-1 unit covers SD-01:127-130 — this is new text)* | *"The six actions stand as **one band of icons** along the bottom, each with its cost on it and nothing else — not six labelled cards. A card explains; a band is reached for."* |
| the announcement's size | *(no Stage-1 unit covers SD-01:132-134 — new text)* | *"The announcement is given **the width of the scene**, between the figures and the band."* |

---

## 3. Which concepts were offered, and what the recognition judged

Four candidates were offered to `concept_to_skill_skill`, one call each, each as a **raw unit of
meaning with no name** — the recognition named and judged them. Three were the operator's; the
fourth is discussed below.

| # | raw unit offered | name the recognition gave it | judgment | outcome |
|---|---|---|---|---|
| 1 | a proportion that accompanies an exact value without replacing it | `ACCOMPANYING_PROPORTION` | **`carries a structural role`** | full chain derived |
| 2 | the screen as a place rather than a display | `SCENE` | **`carries a structural role`** | full chain derived |
| 3 | a band of action icons as against a set of labelled cards | `ACTION_BAND` | **`carries a structural role`** | full chain derived |

**No candidate reached `mere_word_terminal` this cycle.** That is reported as the result it is, not
as a success — the gate did not reject anything, so this run provides no evidence about how it
behaves on a weak candidate.

### The fourth candidate, and why it was not run

While reading the amendment I marked one further candidate: *"each side's readout gathers at its own
top corner, so that reading a side means looking where that side already is."* It was **not run**,
because by the time it was ready `SCENE` had already been declared and its authored identity had
**absorbed the clause explicitly** — `_identity/SCENE.md` carries it as its own second clause
("**Values sit ON the scene.** … **Position is what binds a value to its owner.**"). Offering it
again would have been offering a unit of meaning a standing identity already owns, which the
recognition's own step 3 would have had to reject. Not manufacturing the count was the instruction;
this is that instruction being followed, and it is recorded rather than silently dropped.

### What each recognition reported about coverage

All three checked their candidate against every one of the 20 standing identities and found none
owning the meaning. All three also reported the same **material fact**, independently:

> The clause is corpus material added **after Stage 1 sealed**. Stage 1 recorded SD-01 at 119 lines
> with a different digest, and the unit map for those line ranges describes content that is no longer
> there. So these units were never on the C0 roster, and **no verdict of any kind covers them.**

And all three declined to claim neighbouring territory that is still open: `the_visible` (C-19,
held at ManualReview as V-COMPLETE / V-RESTRAIN) and `visual_material` (C-22, held as M-SCREEN /
M-ASSET). Each new identity was minted **beside** those rows on a distinct axis, not out of them.
Nothing at ManualReview was resolved, disowned or touched this cycle.

---

## 4. The identities the vault now holds

**23**, up from 20. Each of the three new ones carries a full
`_identity → _goal → _task → _knowledge → _method → _skill` chain.

Standing from cycle 1 (20): ANNOUNCEMENT, BATTLE, CANCELLATION, CAPACITY, GUARD, HARM, LIFE,
LINGERING_EFFECT, NO_DRAWING_POINT, OPPONENT_ORDER, ORIGIN_OF_VISUAL_MATERIAL, PLAYTHROUGH,
PREPARATION_MULTI_TURN_ACT, RESOLUTION_ORDER, RESTART, TURN, TURN_BOUNDARY, TYPEFACE, USAGE_TERMS,
WIN_CONDITION.

**New this cycle (3): `ACCOMPANYING_PROPORTION`, `ACTION_BAND`, `SCENE`.**

### One structural difference the operator should know about

The three new identities **are not spliced into the sealed OrderedIdentityChain**. They carry no
`stage3SequenceOrder`, no `sequencePreviousIdentity`/`sequenceNextIdentity`, and no cycle-1
identity's front matter was edited to point at them. They cite their corpus document and section
directly and say so in their own Provenance sections; no stage-artifact link was fabricated.

The vault therefore now holds **two classes of identity** — pipeline-ordered and incrementally
derived. Splicing would require re-running the ordering stage, which is outside
`concept_to_skill_skill`. Carried to cycle 3 as a decision to make, not a defect to hide.

---

## 5. What changed in the game, and what each change answers to

This is the load-bearing section. Traced changes first, untraced ones after, separately and
honestly.

Rules were **not** touched: `rules.js` and `engine.js` are byte-identical to how this cycle found
them. Only `index.html`, `style.css`, `ui.js`, `art.js` and `ASSETS.md` changed.

### Traced

| change | answers to | how |
|---|---|---|
| the two bordered `.side` panels deleted | `SCENE` | its panel check: "a bordered region separating a side's readout from the ground is a `form` defect", and the stop rule forbids softening instead — "a faint box is a box" |
| one scene with `ground` + `dark` regions, figures standing in it | `SCENE` | its region map is exactly the eight regions the skill's step 1 names, and the built page carries each as a `data-region` attribute so the map is read **off the page**, not off intentions |
| each side's readout gathered as one block at its own top corner | `SCENE` | "**Position is what binds a value to its owner**"; every placement is `carried_by: position`, none by label |
| the two 1px top rules on the bands removed | `SCENE` | so that all eight regions read `bordered: no` rather than merely "not a full box" |
| opponent mirrored to face the player | `SCENE` | "the lamplighter stands at the left … facing each other" (see limitation below) |
| the event log deleted | `SCENE` | a log is not one of the eight regions; adding it would have invented a ninth. The corpus already says the **motion** is the report: "that motion is the only report the player gets of what a rule just did" |
| stage counter and restart put inside the announcement band | `SCENE` | that region's owner is `contest`, which is what they belong to — so no ninth region was invented for them |
| life bars kept, each directly beside its exact numeral | `ACCOMPANYING_PROPORTION` | its ledger: `depicts` resolves, `value_present` yes, `value_legible` yes → `admitted`. The skill's named repair for a substitution is the restored numeral, never the deleted bar |
| capacity pips kept, exact `3/3` numeral added beside them | `ACCOMPANYING_PROPORTION` | cycle 1 drew pips with **no** numeral — that was a `substitution` row. Repaired the way the skill names: numeral restored, pips kept |
| the lamp's glow varies with capacity | corpus SD-01 ("The lamp is capacity made visible: its brightness is what may be spent this turn") + `ACCOMPANYING_PROPORTION` | it is a proportion, so it needs a ledger row; the exact number stands beside it → `admitted` |
| six actions rebuilt as icon + cost numeral, no name, no blurb | `ACTION_BAND` | M1, exactly two marks per entry. Cycle 1's `.nm` name and `.bl` effect text are gone |
| cost drawn as a numeral, not as `●●` pips | `ACTION_BAND` | M5, "each cost exact, **a numeral**" |
| entries given no border and no background of their own | `ACTION_BAND` | M4, "one band containing six entries passes; six containers each holding one entry fails, however neatly aligned" |
| all six drawn at one size and one stroke weight | `ACTION_BAND` | M3, no entry larger, heavier or brighter than another |
| **the Pierce icon redrawn** | `ACTION_BAND` | M2 **failed** — see below |
| ground/wall tiles taken from the Kenney pack and written into `ASSETS.md` at the moment of taking | `ORIGIN_OF_VISUAL_MATERIAL`, `USAGE_TERMS` | four new CC0 rows added before any file referenced them |

### The one defect the skills actually caught

`ACTION_BAND`'s **M2** requires all 15 shape pairs to be distinguishable *at the size actually
drawn*. The six icons were rasterised at exactly their drawn size (38 px) and inspected. **Cut and
Pierce both read as an up-right diagonal arrow** and were not distinguishable.

The skill names the permitted repairs — "a better shape, a wider region, or an order settled once —
**never a returned word**". Pierce was redrawn as a level shaft passing through a broken barrier
(which is also what it does: harm not measured against guard). Re-rasterised and re-checked: all 15
pairs now distinct.

This is worth recording because it is the architecture doing its job. Left to taste, that pair would
have shipped.

### Checks run against the built page

Each skill's own procedure was executed against the running screen, not against the source:

- **SCENE** — scene map read off the DOM: all 8 regions present; `bordered: no` for all 8;
  `form` defects **0**; `container_beside` **0**; `place_lost` **0**.
- **ACCOMPANYING_PROPORTION** — co-presence ledger, 4 rows (player life bar, opponent life bar,
  capacity pips, lamp glow). All four `admitted`; no `substitution`, no `unanchored`, no
  `value_adjusted_to_display`.
- **ACTION_BAND** — inventory of 6: M1 pass, M2 pass *(after repair)*, M3 pass, M4 pass
  (`entry_containers: 0`), M5 costs `1,1,2,1,2,1` matching the action table, M6 pass (band identical
  at the opening of battle 1 and battle 2).
- **Play** — a turn resolved in the fixed five-step order: Cut took foe 46→40; Rot placed
  `rot 2 × 3`; Pierce was **refused** at capacity 1 (cost 2) and its control was disabled; Hold set
  guard 5; on End turn the opponent's strike-4 was fully absorbed by guard (player unchanged),
  lingering then fired (foe 40→38, count 3→2), guard expired to 0, and the next act was announced.
  Then the verifier's own winning line for battle 1 was played through the real UI: it won, and
  battle 2 opened at 20/20 and 44/44 with nothing carried.
- **Console** — no errors. All assets 200, including the four new tiles.

### Untraced — my judgment, not a skill's

Listed separately because a change that cannot be traced to a derived skill must be said so.

1. **Every specific magnitude.** Figures at 176 px, life numerals at 46 px, the announcement at
   29 px, icons at 38 px, the palette. The corpus gives the *direction* ("drawn large enough to be
   looked at", the announcement's "size on screen should say so"); it gives no numbers, and no
   derived skill does either. The directions are traced; **these numbers are mine.**
2. **Where "End turn" went.** `ACTION_BAND` governs the six entries and says nothing about a turn
   control. I put it in the `action_band` region but outside the six-entry group, and let it carry a
   word the six may not. Defensible, but chosen by me.
3. **The idle bob on the figures.** Pure decoration, carried over from cycle 1. Nothing requires it.
   It is the one thing on screen that reports nothing.
4. **Hover feedback on the action entries.** UI convention, not corpus. (The *disabled* dimming is
   different — that reports a `CAPACITY` fact.)
5. **The end-of-battle overlay's wording.** Carried over from cycle 1.

---

## 6. The verifier

Run from the vault root, `node _validation/verify_solvable.mjs`:

- **Before this cycle's changes: PASS** — all 3 battles, each with a walked winning line.
- **After: PASS** — unchanged, all 3 battles, same lines.

It was expected to be unaffected: it imports only `engine.js` and `rules.js`, and neither was
touched. It was run anyway, before and after, because "expected to be unaffected" is not a result.

The game was additionally exercised through its real UI (section 5), which is the check the verifier
cannot make — the verifier never loads `index.html`, `style.css` or `ui.js`.

---

## 7. Findings for cycle 3

### Carried forward from cycle 2's verifier

**(a) Mend permits indefinite stalling.** Three Mends a turn restore 15, which out-heals any
declared strike in the game. Nothing in the rules ends a battle the player refuses to win.

**(b) All three battles solve by spamming Rot,** so the per-opponent questions the design intends
are not actually asked. Direct evidence this cycle: the verifier's line for battle 1 contains nine
Rots, and playing that exact line through the UI won without the player ever having to judge when
Hold is a gain — which is the one thing that opponent is supposed to ask.

### New, and the most important thing this cycle turned up

**(c) The amended corpus now contradicts itself about the action controls, and the build cannot
satisfy both clauses.**

- `what_the_screen_must_carry…` still requires, in its may-not-be-missing list:
  *"the available actions, each with its **value** and its cost"*, every one *"shown as an exact
  number"*.
- `the_game_this_corpus_describes` now says the band carries
  *"each with its **cost** on it and **nothing else**"*.

An action's value cannot be both on screen as an exact number and not on the control. Putting it
back on the band is exactly the repair `ACTION_BAND`'s stop rule forbids ("never a returned word"),
and putting it behind a hover is exactly what `ACCOMPANYING_PROPORTION` counts as absent ("a count
interrupted to go and look is a count restarted"). `SCENE` has no region for it, and all three new
skills **explicitly disclaim** the sufficiency question in their Boundary sections.

So the vault cannot currently decide this. **The current build follows `ACTION_BAND` and therefore
violates the screen-sufficiency clause**: cycle 1's screen showed each action's value ("6 harm") and
this one does not. This cycle traded one conformance for another, and that should be seen clearly
rather than smoothed over.

The territory that would settle it is `the_visible` (C-19), still held at **ManualReview**. This is a
deferral that resolves by **minting**, not by writing another document.

**(d) `ACTION_BAND` recorded an honest gap the corpus leaves open:** *"learning place — not settled
by the corpus"*. The corpus asserts the player learns what an action does once, but never says
where. With the words now off the band, a first-time player has **no way at all** to learn what Cut
does. Related to (c) but not the same question, and the skill deliberately refused to invent an
answer.

**(e) The two classes of identity** (section 4) — pipeline-ordered vs. incrementally derived.
Decide whether the ordered chain gets re-run to absorb the three new ones, or whether incremental
identities are a permanent second class.

**(f) The received sprites are drawn front-on,** so "facing each other" cannot really be expressed.
Mirroring a front-facing sprite is close to a no-op; facing is currently carried by placement alone.
Either take side-view art or record the limitation in the corpus as accepted.

**(g) `the_visible` (C-19) and `visual_material` (C-22) remain at ManualReview** and were
deliberately not touched. Three separate recognitions independently reported them as the nearest
open territory. They are now blocking a real build decision — see (c).

---

## 8. What could not be done, and why

1. **No screenshot of the finished screen.** The browser pane could not composite frames in this
   unattended session, so every visual claim in this file rests on DOM measurement, network results,
   and an offline rasterisation of the six icons at their drawn size — not on a picture of the whole
   page. **The layout has not been looked at by an eye.** It has been measured; that is not the same
   thing, and the operator should look at it.
2. **No before/after of the corpus's original bytes** (section 2). No VCS, no surviving copy. Stage
   1's unit summaries and digests are the best evidence that exists.
3. **The recognition gate was never observed rejecting anything** (section 3). Three offered, three
   accepted.
4. **Nothing at ManualReview was resolved.** Correct for this cycle's scope, but it is now the thing
   in the way — see finding (c).
5. **`M2` was judged by one reader at one size.** The skill asks for all 15 pairs at the size drawn;
   they were checked at 38 px on this display. A different display scale is unchecked.

---

## 9. Boundaries respected

- **This cycle used exactly the two folders, and created no third**:
  `C:\Users\jung\Desktop\demo_play_puzzle_battle_game` (the vault, the common context) and
  `C:\Users\jung\Desktop\demo_play_puzzle_battle_game_supporter` (execution).

  **But the Desktop is not clean, and it should be said.** Four further folders with similar names
  are sitting beside them:
  `demo-play-puzzle-base-game`, `demo-puzzle-base-turn-game`, `demo_puzzle_base_battle_game`,
  `demo_puzzle_battle_game`. All four are dated **2026-08-08**, i.e. before this run began
  (2026-08-09 17:10). **They were not created by this cycle** — they are leftovers from the earlier
  attempts, including the per-cycle-vault-copy attempt that broke the premise. They are dead weight
  and a standing hazard: the next run could read the wrong one. Recommend deleting them, which this
  cycle did not do because deleting folders was not in its scope.

- One file was written outside both folders during this run and then removed:
  `ZOOM_REPROT_MEETING_SYSTEM_FN3\.claude\launch.json`, generated automatically by the preview tool
  when the browser pane was opened on the local server. It was deleted once verification finished.
  Nothing else was written outside the two folders except session scratch files.
- **Dependency direction held one-way.** The vault's `verify_solvable.mjs` reads the game; the game
  imports nothing from the vault and contains no reference to it.
- **`stage_1_to_5_identity_pipeline_skill` was not run**, as instructed. Neither
  `additional_chain_authoring_skill` nor `artifact_retraction_skill` was run: no existing identity
  needed a second chain, and none was judged structurally wrong.
- **No game rule changed.** `rules.js` and `engine.js` untouched.
- Scratch files (the tile contact sheet, the icon rasterisations) were written to the session
  scratchpad, outside both folders and outside the project.
