---
identity: EXPLANATION_PLACE
finalIdentityNAME: Explanation place
normalizedName: explanation_place
derivationKind: incremental single-concept derivation (concept_to_skill_skill, 2026-08-09)
derivedFromDocument: "[The Game This Corpus Describes — 2026-08-07](../_input/_document/the_game_this_corpus_describes_2026_08_07.md)"
derivedFromSection: "What this game looks like"
corroboratingDocument: "[What the Screen Must Carry for a Decision to Be Possible — 2026-08-07](../_input/_document/what_the_screen_must_carry_for_a_decision_to_be_possible_2026_08_07.md)"
corroboratingSection: "What must be on screen for a decision to be possible"
fragmentedFrom: none
collapsedFrom: none
sequenceMembership: "none — not a member of the Stage-3 OrderedIdentityChain; this identity carries no Stage 1/2/3 provenance because no staged run produced it"
---

# Explanation place

## What it IS

**Explanation place** is the requirement that the game hold **one place, apart from the surface a turn
is played on, whose whole work is to tell the player in words what that surface deliberately refuses
to say** — what each action is and does, and what the convention carried on a control's face means —
**entered before the first choice of the game, reachable at any time after it, and holding nothing the
arithmetic of a turn needs.**

Its ground is a debt the corpus incurs in its own voice and then names as unpaid. The band was reduced
to shapes and bare numerals on the claim that an explanation's usefulness *expires* while a locator's
does not — but "an explanation that expires must first have been given, and the band gives none".
Without a place that gives it, the first battle "is not learned but guessed at", and the expiry claim
is "a claim about a lesson nobody taught". This identity is what pays that debt **without re-incurring
the cost the band was reduced to avoid**: an explanation parked next to the row would be read at every
choice for as long as the game is played. Every clause below follows from that single condition —
**the telling must happen once, in full, and never again as a per-choice reading cost.**

Four clauses, and the later three are readable only because of the first.

- **A second surface exists, and it is not the one a turn is played on.** The place is "not on the band
  and not beside it", and "not part of the screen the turn is played on". A control reached for cannot
  also be read. Putting the words there is not the hiding the sufficiency rule forbids, because what is
  forbidden is a value the count needs being unavailable when the count runs, and none of this is one.
- **Reached once before, available on demand after.** Entered before the first choice of the game, and
  reachable from the band at any time after it. Before, because a first choice made without it is a
  guess; after, because the need is occasional rather than never.
- **Two things it owes, in words.** Each of the six acts — Cut, Hold, Pierce, Rot, Rattle, Mend — named
  and said what it does (that Cut takes life, that Hold's guard stands only against a blow already
  announced and is gone whether it was met or not, that Pierce is not measured against guard, that Rot
  delivers at the end of each of several turns rather than now, that Rattle removes what was announced
  instead of doing harm, that Mend restores and wins nothing). And the numeral convention: **which place
  on an entry carries what the act delivers and which carries what it costs** — "a convention held by
  position and drawing is one nobody is born knowing", and a player never told which corner is which
  "has been handed the wrong arithmetic just as surely as if the two had been drawn alike".
- **It costs nothing and interrupts nothing.** While it is open no choice is being made and no turn is
  running, so the count it would have interrupted is not a count in progress. Leaving it returns to the
  same position. Nothing is spent to open it, it takes no turn, and it never opens itself over a battle
  in progress. And it holds **no value the turn's arithmetic needs** — that exclusion is what keeps the
  first clause from colliding with the requirement that every counted value stand on the play surface.

### What this identity says about *where* the place sits

**Only negatively, plus one relation of reach.** It is settled that the place is *not* on the band, *not*
beside it, and *not* part of the screen the turn is played on; and that it is entered before the first
choice and reachable from the band afterwards. That is the whole of what the corpus fixes about location.

It fixes **no positive location and no form**: not whether it is a separate screen, an overlay, a page,
a scroll or a menu; not its geometry or extent; not where on the display it appears; not what the way in
looks like. A build that satisfies the three exclusions and the two reach facts satisfies this identity's
location content in full, however it arranges the place itself. Any positive placement asserted downstream
would be invented, not derived — see *What the corpus leaves unsettled*.

### What makes it come back **no**

The identity is mechanically checkable against a built game, and each of these is an inspectable failure:

1. **There is no such place.** The six shapes and two bare numerals are all the player is ever given.
   This is the exact state the corpus names — "That leaves a debt, and it has been standing unpaid."
2. **The explaining is on the play surface.** Printed on the band, parked beside it, or otherwise
   readable while a turn is being played. Separation fails and the avoided cost returns.
3. **It cannot be entered before the first choice**, so the first battle is guessed at rather than learned.
4. **It cannot be reached after the first choice**, so the telling is available only at a moment the
   player did not yet know they needed it.
5. **An act is missing, or named without being explained.** Fewer than the six named; or a bare list of
   six names with no statement of what each does. Naming is not telling.
6. **The numeral convention is not stated** — nothing says which place on an entry carries the delivered
   quantity and which carries the cost.
7. **It holds a value the turn's arithmetic needs.** Then the count must be interrupted to fetch it, and
   an interrupted count is a restarted one; such a value belongs on the play surface, not here.
8. **Its lifecycle is wrong.** Opening costs something, or takes a turn, or leaving does not return to the
   same position, or the place opens itself over a battle in progress.

Failures 1, 5 and 6 are the diagnostic ones: a build can fail any of them while **passing every standing
identity in this registry**, because every standing display identity inspects the play surface and this
failure is invisible there. It is the corpus's own named failure mode — "numbers present and the
arithmetic still unavailable".

## What it is NOT

- **Not `ACTION_BAND`.** `ACTION_BAND` is the form the choosing surface takes, and its third clause —
  the expiry of explanation — is what *creates* this debt; asserting that a thing expires presupposes
  the thing and does not own it. That assertion is about **time**; this identity is about **existence
  and location**. Independent both ways: one row of icon-only controls carrying shape and cost and
  nothing else satisfies `ACTION_BAND` entirely with no explaining place anywhere in the build; and six
  labelled cards fail `ACTION_BAND` at its first clause while a separate place still names each act and
  states the convention. `ACTION_BAND`'s own file confirms the boundary — the widest thing it locates
  beside itself is the announcement, and the corpus says of this place "It is not on the band and not
  beside it."
- **Not `NUMERAL_KIND_DISCRIMINATION`.** That identity requires the *kind* of each of two co-present
  numerals to be recoverable from placement and rendering alone; this requires that the convention so
  fixed was ever **taught**. Its "never by a word" prohibition is scoped to the control's own face, so
  saying the convention elsewhere does not breach it. Independent both ways: a control drawing delivered
  large at top-left and cost small at bottom-right passes that identity entirely while a player never
  told which corner is which still counts the delivered quantity against capacity; and a complete
  explaining place can stand beside a band printing 6 and 1 at identical size and position, which is the
  band's defect and not this place's. One owns that the rendering *can* be discriminated; this owns that
  the discrimination was *taught*.
- **Not `SCENE`.** `SCENE` is the play screen held as one inhabited place, with position rather than
  enclosure binding a value to its owner, and its entity boundary enumerates its regions closed — the
  ground, the dark behind, the two stands, each side's readout corner, the announcement's band, the action
  band. This place is **none of them**, by definition: "a place that is not part of the screen the turn is
  played on". They cannot merge: `SCENE`'s content is that the screen is *inhabited rather than read*,
  and this surface exists **in order to be read** — the one surface in this game where reading is correct.
- **Not `TYPEFACE`.** This demands that words be *there*; `TYPEFACE` demands they can be *drawn*. A face
  with full coverage satisfies `TYPEFACE` in a build with no explaining place at all, and this place can
  exist and say everything it owes while a Latin-only face fails `TYPEFACE` on its Hangul.
- **Not the screen-sufficiency rule** (which no file owns; `SCENE` and `ACCOMPANYING_PROPORTION` both
  record that they are not it). Sufficiency fixes which values must be present **at the moment the count
  runs**; this identity's exclusion clause is stated *against* that rule, not derived from it — this place
  by construction holds none of those values. It must not be allowed to swallow the sufficiency rule.
- **Not the rules and quantities it states.** What Rattle does is settled by `CANCELLATION`; what a blow
  takes by `HARM`; what a guard withstands by `GUARD`; what is spent by `CAPACITY`; what persists by
  `LINGERING_EFFECT`; likewise `PREPARATION_MULTI_TURN_ACT`, `RESOLUTION_ORDER`, `OPPONENT_ORDER`,
  `WIN_CONDITION`, `ANNOUNCEMENT`, `LIFE`. This identity owns **the telling and not the told** — the
  corpus's list of what this place says quotes their behaviour verbatim, which is the evidence for the
  split, not against it. Every one of them is fully defined in a build with no explaining place.
- **Not `PLAYER_FACING_NAME`.** That concept conditions what a designation standing where the player
  expects a name must be — a word that identifies without explaining. This place is where the explaining
  that a name may not do is allowed to live, which is a relation between them, not an identity. Both ways:
  a build can name all six acts and all three opponents perfectly and hold no explaining place; and this
  place can say everything it owes in a build where an opponent is labelled with a description. (Adjudicated
  against that file's **declared ground**, its meaning not yet being authored.)
- **Not `QUESTION_INESCAPABILITY`.** That is a property of a built battle, one entity per battle under
  check; this is a surface that exists outside every battle. A build whose battles all ask an inescapable
  question can have no explaining place, and a build with a complete explaining place can have a battle
  whose question is dodgeable. (Adjudicated against that file's declared ground; its meaning is not yet
  authored either.)
- **Not the language or the quality of the words in it.** That everything the player reads is composed in
  the language it is read in, and that a description carried across unchanged arrives as a description,
  are separate units of the same amended section. This identity fixes **that** an explanation exists,
  **where** it stands and **what** it must say. It does not fix what language it is written in or how well.
- **Not a style or usability preference.** Its test is mechanical and enumerated above, and it can come
  back no on a build that passes every other identity in the registry.

## What the corpus leaves unsettled

Named here so that downstream steps derive rather than invent. On each of these the corpus states too
little, and this identity therefore asserts nothing:

1. **Positive location and form.** Only the three exclusions and the two reach facts are stated. Screen,
   overlay, page, panel, extent, geometry — all unstated.
2. **What "reachable from the band" requires as an affordance.** Whether a visible way in must stand on
   the band itself, or whether reachability from the state in which the band is showing suffices, is not
   stated. (`ACTION_BAND`'s "nothing else stands on a control" is scoped to a control, not to the band as
   a whole, so it neither grants nor forbids such an affordance. The corpus settles neither.)
3. **Whether entry before the first choice is unavoidable or merely offered.** The corpus says the place
   is "entered before the first choice of the game". Whether a build may let the player decline or skip
   that entry and still satisfy the clause is not stated.
4. **Whether the two content obligations are a floor or the whole list.** The corpus fixes exactly two —
   the six acts explained, and the numeral convention — and one exclusion (no value the count needs).
   Whether the place may additionally explain the opponents, the win condition or the capacity rule is
   neither permitted nor forbidden in the text.

## Identity / entity boundary

The identity is the **requirement stated above** — one meaning, one owner file, this one. It is not any
particular explaining screen in any particular build; that is an entity of it.

Its entities are, per built game:

- **the place itself**, with its lifecycle facts: the entry taken before the first choice, the reach-path
  available after it, the return-to-same-position on leaving, the record that opening spends nothing and
  takes no turn, and the record that it never self-opens over a battle in progress;
- **six per-act explanation entries** — an action reference, its name in words, and the statement of what
  that act does;
- **one convention entry** — which position on an entry carries the delivered quantity and which carries
  the cost;
- **the exclusion verdict** — that no value the turn's arithmetic needs stands among them.

No standing identity's entity set indexes that grain: `ACTION_BAND`'s entities are band entries indexed by
place in the row; `NUMERAL_KIND_DISCRIMINATION`'s are controls and their two numerals; `SCENE`'s are screen
regions and their owners; `TYPEFACE`'s are typefaces in use with their coverage.

## Declaration

This file's existence at `_identity/EXPLANATION_PLACE.md` **is** the declaration. The concept
`EXPLANATION_PLACE` is hereby declared: it is promoted from informal recognition to a declared
identity, and the presence of this artifact at the conventional path certifies the declaration gate
was earned.

Declared once. No `_identity/EXPLANATION_PLACE.md` stood before this one, and no file, `identity:`
key, `finalIdentityNAME` or `normalizedName` among the twenty-three previously declared identities
was `EXPLANATION_PLACE`, *Explanation place* or `explanation_place`. The name was checked free at its
own destination path vault-wide before this file was written.

## Ground carried into the declaration

Carried unchanged from the recognition that preceded this declaration, and from no other source:

- **Recognized concept name** — `EXPLANATION_PLACE`.
- **Structural-role ground** — the recognition confirmed that the unit *appears in, or belongs in, an
  identity, file naming, folder structure, or entity location*. Its judgment was the literal
  **`carries a structural role`**.
- **Elevation candidacy** — the recognition's mark: **candidate for elevation**.

The recognition record standing behind those three, held outside this vault:
`…\demo_play_puzzle_battle_game_supporter\runs\20260809_cycle4\concept_a\recognition.md` — §1 the
name, §2 the structural-role finding, §3 the adjudication against all twenty-three standing
identities, §4 the judgment.

## Provenance

This identity is an **incremental single-concept derivation**. It carries **no Stage 1/2/3 artifact
links**, because no staged run produced it and a fabricated link would be worse than none. It is not
a Stage-1 candidate of the 2026-08-08 run, not a Stage-2 node, and not an ordered member of the
Stage-3 chain. No stage link is claimed here, in either direction.

- Corpus (owning): [`the_game_this_corpus_describes_2026_08_07.md`](../_input/_document/the_game_this_corpus_describes_2026_08_07.md)
  § *What this game looks like* — the four consecutive amended paragraphs beginning "That leaves a
  debt": the debt the band leaves unpaid; the paragraph beginning "So the explaining happens in a place
  of its own", which fixes existence, entry, reach and the two exclusions of location; the paragraph
  beginning "What it says is exactly what the band cannot", which fixes the two content obligations; and
  the paragraph beginning "While it is open no choice is being made", which fixes the lifecycle.
- Corpus (corroborating): [`what_the_screen_must_carry_for_a_decision_to_be_possible_2026_08_07.md`](../_input/_document/what_the_screen_must_carry_for_a_decision_to_be_possible_2026_08_07.md)
  § *What must be on screen for a decision to be possible* — the paragraph beginning "The list above is
  what a *count* needs", which states the same unit from the sufficiency side, supplies the exclusion
  that keeps it from being the hiding that section forbids, and names the failure mode this identity
  detects: "a convention nobody was ever told, which leaves the numbers present and the arithmetic still
  unavailable".
- Both passages were written into the corpus after the 2026-08-08 Stage-1 harvest sealed; the sealed
  harvest could not have seen text that did not yet exist. No ManualReview row claims this territory.

## Standing against the existing registry

Checked against the complete `_identity/` registry as it stands at this step — **27 files, 26 identities
other than this one**. None carries this meaning; one concept, one owner file. The name remains free at
its own destination path vault-wide: a scan of the whole vault finds `EXPLANATION_PLACE`,
*Explanation place* and `explanation_place` in this file and nowhere else.

- The four nearest — `ACTION_BAND`, `NUMERAL_KIND_DISCRIMINATION`, `SCENE`, `TYPEFACE` — each fail in
  **both** directions, as *What it is NOT* records. Two fail diagnostically rather than incidentally:
  `ACTION_BAND` *creates* this debt and cannot pay it, and `NUMERAL_KIND_DISCRIMINATION` fixes a
  convention it cannot teach.
- `PLAYER_FACING_NAME` and `QUESTION_INESCAPABILITY` were declared **after** the recognition adjudicated
  its twenty-three, and are therefore adjudicated fresh here, against their declared grounds — neither
  has its meaning authored yet. Both are independent in both directions; see *What it is NOT*.
- The remaining twenty are as the recognition settled them and are not re-litigated here: the rule and
  quantity identities (`CANCELLATION`, `PREPARATION_MULTI_TURN_ACT`, `OPPONENT_ORDER`, `RESOLUTION_ORDER`,
  `WIN_CONDITION`, `HARM`, `GUARD`, `LIFE`, `CAPACITY`, `LINGERING_EFFECT`, `ANNOUNCEMENT`) are the *told*
  and not the *telling*; the span identities (`TURN`, `TURN_BOUNDARY`, `BATTLE`, `PLAYTHROUGH`, `RESTART`,
  `NO_DRAWING_POINT`) are untouched in both directions by a surface on which nothing is spent, settled or
  sampled; `ACCOMPANYING_PROPORTION` governs a proportion beside an exact value; and
  `ORIGIN_OF_VISUAL_MATERIAL` and `USAGE_TERMS` are the asset supply chain, which composed text neither
  reaches nor is reached by.

## Identity creation check

Run as the last step of authoring, per `identity_authoring_skill`:

- **One concept per file** — pass. The four clauses are one meaning: each is derived from the single
  condition that the telling happen once, in full, and never as a per-choice reading cost. Remove that
  condition and no clause stands on its own.
- **Single owner** — pass. This file is the only owner; the name is free vault-wide as verified above,
  and no standing identity carries the meaning.
- **Naming** — pass. `_identity/EXPLANATION_PLACE.md`, `UPPERCASE.md` at the conventional path.
- **Meaning separated from entity** — pass. The identity is the requirement; the built place, its six
  act entries, its convention entry and its lifecycle facts are entities, enumerated under
  *Identity / entity boundary* and asserted nowhere as the identity itself.

**Accepted.**

## Chain position

→ definesGoal — [explanation_place_goal](../_goal/explanation_place_goal.md)

This pointer names the destination the goal step of this same run derives. The file is **not on disk at
the time this meaning was authored**, and this step did not create it — writing it belongs to the next
step, not to this one.
