---
name: PLACE_WITHOUT_CONTEST
description: Check that the game's one place is still that place when no contest stands in it - write the constituent table first from the corpus and never from the build (ground, dark, the lit/dark and left-right relation and the lamplighter are place-borne; the opponent, the values, the announcement and the action band go with the contest), establish the place-borne baseline as invariant across all three contest screens, then on each no-contest occasion - before the playthrough and again once it is won - gate on whether a place is drawn at all, and where one is, compare its place-borne constituents against that baseline and against the other occasion. Use when the screen shown before or after a playthrough is being designed or reviewed, when a start or end screen is proposed that is not the game's place, or when something is about to be added to the eight-region map to accommodate a contest-less screen. Reports a place_borne_by_contest, second_place or map_extended defect and stops rather than captioning the screen with the place's name or widening the map; records no_place_shown without scoring it, because the corpus fixes no drawing for that state. Does not check the state's own conditions - the four absences, the exit act, the arrivals, the cost, the emptiness and the reach are UNBEGUN_STATE's - and places no value, the region map and its form / container_beside / place_lost verdicts belonging to SCENE.
---

# Place Without Contest

Use this skill on the screens where **no contest is open** — the state before the playthrough begins,
and the state reached again once it is over. The identity holds the screen as one place before it is a
display, and it already says the place outlives its occupants: *"Removing every figure would leave the
scene's regions intact."* This skill takes that at its word at the one moment the occupants are in fact
gone. The deliverable is a **place-persistence record**, because what fails here fails quietly: a build
can answer that moment with something perfectly pleasant that is simply **not this game's place**, and
nothing else standing in the registry will notice.

The one thing to hold on to before starting: **the corpus fixes no drawing for that state.** This skill
therefore never demands one. It says what the place is made of, so that a build drawing one draws this
place and not a second — and it says so precisely enough that "draw nothing" and "draw the place" are
both available and "draw something else" is not.

## When to use

- The screen before the first contest, or the screen after the third is won, is being designed,
  reviewed, or complained about.
- A start screen, title card, menu or end card is proposed that is not the game's own lit place.
- A region is about to be added to, subdivided out of, or renamed within the eight-region map so that a
  contest-less screen has somewhere to put its content.
- The ground or the dark is drawn differently for different opponents.

## Procedure

1. **Constituent table first**, written from the corpus and the identity, never from the build. One line
   per constituent: `constituent, class, ground, required`. `class` ∈ {`place`, `contest`, `outside`};
   `required` ∈ {`yes`, `no`}. The eight fixed rows: `ground` (place, required), `dark` (place,
   required), `lit_dark_relation` — lit before dark, left before right — (place, required),
   `lamplighter` (place, **not** required: the corpus's absences name the opponent and not this figure,
   and the identity's regions survive removing every figure), `opponent` (contest — *"no opponent
   stands"*), `values` — life, guard, lingering counts, capacity — (contest), `announcement` (contest —
   it is what a choice is made against), `action_band` (contest — its numerals count against a life
   total and against the capacity left this turn). Anything else found is `outside`, recorded and not
   classified. A constituent the corpus does not settle is written `unclassified` and reported, never
   guessed.
2. **One showing line per screen the build shows**: `showing, occasion, place_shown`, `occasion` ∈
   {`contest_1`, `contest_2`, `contest_3`, `before`, `after_won`}, taken on a **won** playthrough for
   `after_won`. `place_shown` is `yes` only when something place-bearing is actually drawn — a caption
   naming the place does not make it `yes`.
3. **Invariance pass, and it runs first.** For every `class: place` row, compare across the three
   contest showings: `invariance, constituent, same | differs`. Any `differs` is a
   **`place_borne_by_contest`** defect — the place changed with its occupant, so it was never the place.
   This can fail a build that has no no-contest screen at all. What survives is the **baseline**.
4. **Gate each no-contest occasion.** `place_shown: no` → record **`no_place_shown`**, mark that
   occasion's sameness and map lines **`unrun`**, score nothing, and still emit the step-1 table as the
   licensed set. This is not a defect.
5. **Sameness pass** on each occasion showing a place: `sameness, occasion, constituent,
   same | differs | absent` against the baseline, plus one line comparing `before` against `after_won`.
   `differs` on any row — including a **different** figure standing where the lamplighter would — is
   **`second_place`**. `absent` on a `required: yes` row is **`second_place`**: a surface with no ground
   or no dark is not this place standing empty. `absent` on a `required: no` row is recorded, not
   scored. Two different places across the two occasions is **`second_place`**.
6. **Route contest residue; do not score it.** A `class: contest` constituent standing on a no-contest
   showing is written to the record and named as `UNBEGUN_STATE`'s subject. Not re-scored here, and
   never softened into a `second_place`.
7. **Map pass** — any of these is **`map_extended`**: a region name outside the eight (`ground`, `dark`,
   `left_stand`, `right_stand`, `left_corner`, `right_corner`, `announcement_band`, `action_band`); any
   of the eight subdivided, renamed or re-owned for this screen; a second parallel region set; or **any
   region map or placement line written for a no-contest showing at all**. The five contest-borne names
   are neither deleted nor carried empty here — there is no map on this screen, and their absence from
   it is not `place_lost`.
8. **Emit the place-persistence record**: constituent table, showing lines, invariance lines, sameness
   lines, map findings, the three verdicts, every `unrun` item named, and the described-and-not-judged
   block.

## Stop rule

Any `place_borne_by_contest`, `second_place` or `map_extended` defect: report it and stop. Three
reflexes are refused because each undoes the aim:

- **A caption is not a repair.** Titling the screen with the place's name says it is the same place; it
  does not show it. A place is identified by what constitutes it, never by what it is called — anything
  that needs telling is a second place with a label on it.
- **A ninth region is not a repair.** Content that will not sit in the place-borne vocabulary is not
  accommodated by widening the map. The map is a contest's, and this screen has no contest.
- **Drawing nothing place-bearing is a legitimate exit — and the only one.** Removing a half-place
  entirely lands on `no_place_shown`, which is not scored.

## Honest pass

A place-persistence record that is internally correct over a build whose unbegun state fails
`UNBEGUN_STATE` at every one of its six shapes is a **passing** record, and so is one whose only
no-contest outcome is `no_place_shown`. An `unrun` check never stands in for a pass.

## What it refuses to settle

Five, and no build may be failed on any of them:

- **Whether the lamplighter stands in the place when no contest is in it.** The absences name the
  opponent; the identity's regions survive removing every figure. Drawn or omitted is scored
  identically. Only a *different* figure in its place is caught.
- **Whether the place must be shown there at all.** No drawing, layout, geometry, extent or wording is
  fixed for that state anywhere in the corpus.
- **The extent, scale, framing and proportion of any place that is shown.** Which constituents stand and
  how they relate is compared; how much of them is in frame is not.
- **Whether "because there is room" asserts that the place has extent.** It does not, on the natural
  reading, and nothing here rests on it.
- **What `UNBEGUN_STATE`'s unsettled #2 becomes now.** That chain records a drawing there as governed by
  no standing identity and asserts nothing about whether that is a gap or a silence. This skill governs
  the place's **constituents**, not the state by the region map — step 7 exists to keep that map off
  this screen — so the two stand as written. Any amendment there is owed to a run that owns that chain.

## Boundary

Not the state's own conditions: the four absences, the deliberate act that leaves it, the two arrivals
as arrivals, the cost of reaching it, the enumerated emptiness, and the reach to the explaining place
are all `UNBEGUN_STATE`'s. Not the placement of values: the region map, the placement lines and the
`form` / `container_beside` / `place_lost` verdicts are `SCENE`'s, and none of them can run where no
value is displayed. Not which values must be shown, and not what a picture or a numeral may assert. Not
the drawing of the figures, the material they came from, or the face the numerals are set in. Not a
start menu: no menu, no title, no options and no artwork is required by anything above. Only whether the
place is still the place when nothing is happening in it.

## Derivation

[SCENE](../../_identity/SCENE.md) → [place_without_contest_goal](../../_goal/place_without_contest_goal.md) → [place_without_contest_task](../../_task/place_without_contest_task.md) → [place_without_contest_knowledge](../../_knowledge/place_without_contest_knowledge.md) → [place_without_contest_method](../../_method/place_without_contest_method.md) → PLACE_WITHOUT_CONTEST (this skill).

This is `SCENE`'s **second** chain, added by `additional_chain_authoring_skill`. The sibling chain
(`scene_goal` → … → [`SCENE`](../SCENE/SKILL.md)) maps a running contest's displayed values onto the
eight regions; this one asks whether the place is still that place when no contest stands in it. Neither
runs where the other does.
