# Task — partition the place from the contest, check the place is the same one at both arrivals, and leave the map of eight alone

*Derived by reading [`_goal/place_without_contest_goal.md`](../_goal/place_without_contest_goal.md).*

## What action the goal requires

Nine actions, read out of the goal's three aims and its four refusals. Every one is performed against a
**built** game and is answerable by looking at it.

1. **Name the place's constituents before looking at any screen.** From the identity and the corpus,
   never from the build: the **ground** the figures stand on; the **dark** behind them the lamp does not
   reach; the **lit/dark relation and the left–right orientation** the lamp fixes; the **lamplighter**;
   the **opponent**; the **displayed values** (life, guard, lingering counts, capacity); the
   **announcement**; the **action band** of five icons each carrying a delivered quantity and a cost.
   Naming these off the build would let the build decide what the place is made of, which is the
   failure this whole facet exists to catch.

2. **Partition every named constituent by one question, and record the ground for each row.** The
   question is *does its existence presuppose a contest?* — not *is it usually on screen*, and not *does
   it look like scenery*. The answers the corpus and the identity settle:

   | constituent | class | on what ground |
   |---|---|---|
   | ground | **place-borne** | "The screen is a **place** before it is a display. There is ground the figures stand on" — and `SCENE`'s own *"Removing every figure would leave the scene's regions intact."* |
   | dark behind | **place-borne** | the same sentence; the dark is the place's own extent, and no contest brought it |
   | lit/dark relation, left–right orientation | **place-borne** | "**One lit place**", lamplighter at the left, whichever of the three opposite at the right — the orientation holds while the occupant varies |
   | lamplighter | **place-borne, not required** | the corpus's four absences name the **opponent** and not this figure, so the contest's absence does not remove it; but `SCENE` holds the regions intact through the removal of *every* figure, so its presence is not required either. See #1 below. |
   | opponent | **contest-borne** | "**no opponent stands**" — the corpus's own second absence |
   | life, guard, lingering counts, capacity | **contest-borne** | "no capacity is spent and nothing is at stake"; each is a value *of* a contest |
   | announcement | **contest-borne** | it is "the single thing the player is **choosing against**", and no battle is open to choose in |
   | action band | **contest-borne** | each entry's two numerals are counted "against a life total" and "against the capacity left this turn"; no turn is running and no capacity is spent |

   The partition is written **once, before any screen is inspected**, and it is the record a builder
   reads to know what may and may not stand in the place. Both aims below are run against it.

3. **Check the place-borne set is invariant across the contests.** Take all **three** contest screens,
   not one, and compare their place-borne constituents. The place is the thing that stays while what
   stands in it varies; a build that draws a different ground, a different dark, or a different lit/dark
   relation per opponent has made the place a property of the contest. That is a
   **`place_borne_by_contest`** defect, and it is caught with no no-contest screen in hand at all.

4. **Take both no-contest occasions, not one.** The state before the playthrough begins, and the state
   reached again once the playthrough is over. Both are run, and the second is taken on a **won**
   playthrough.

5. **Gate on whether a place is shown, and stop honestly if it is not.** Ask whether anything
   **place-bearing** — ground, dark, the lit/dark relation — is drawn at either occasion. If nothing
   place-bearing is drawn, record **`no_place_shown`**, emit the partition of step 2 as the licensed
   set, mark steps 6 and 7 **unrun**, and **stop without failing the build**. The corpus fixes no
   drawing, no layout, no extent and no wording for that state; `_task/unbegun_state_task.md` #2 records
   that a build with no drawing and a build with an elaborate one are scored identically, and this task
   does not overturn that. A bare title on a flat field is `no_place_shown`; it is **not** a defect
   here, and it is not defended here either — the licensed set says exactly what the build may draw
   instead, and the choice is the builder's.

6. **If a place is shown, check it is the same one.** Compare its place-borne constituents against the
   contest screens' place-borne constituents from step 3, and compare the two occasions of step 4
   against each other. Any of these is a **`second_place`** defect: a different ground; a different dark
   or no dark where the contest screens have one; a reversed or re-oriented left–right; a place-borne
   constituent replaced by some other surface; or the two occasions showing two different places. The
   comparison is of constituents, not of beauty — **how much** of the ground is in frame, at what scale,
   in what proportion, is not compared (see #3).

7. **Check the eight-region map is left alone.** The eight names — `ground`, `dark`, `left_stand`,
   `right_stand`, `left_corner`, `right_corner`, `announcement_band`, `action_band` — are a map **of a
   contest**. Four things are **`map_extended`** defects: introducing a region name that is not one of
   the eight; subdividing, renaming or re-owning any of the eight for this screen; carrying a second,
   parallel region set alongside them; and **writing a region map or a placement line at all for a
   screen that has no contest in it**. The five contest-borne region names are **not deleted** here —
   there is no map to delete them from. A no-contest screen draws on the place-borne vocabulary and
   emits no map.

8. **Refuse what belongs to something else, by name.** Do not check the four absences, the deliberate
   act that leaves the state, the two arrivals as arrivals, the cost of reaching it, the enumerated
   emptiness, or the reach to the explaining place — every one of those is `UNBEGUN_STATE`'s and is
   checked there; finding an opponent drawn opposite is that identity's shape 3 and is **not** re-scored
   here. Do not place any value by position, reject a label-carried binding, or run a panel,
   container-beside or empty-region check — those are the sibling facet's, and there are no values here
   to run them on. Do not decide which values must be shown, or what a picture or a numeral may assert.

9. **Emit the place-persistence record**, in two groups of fields that never mix. **Scored:** the
   constituent partition with a ground per row; the invariance comparison across the three contests;
   whether a place is shown at each of the two occasions; the same-place comparison for each occasion
   and between them; the map-integrity findings; and the three verdicts —
   `place_borne_by_contest` / `second_place` / `map_extended` — with every `unrun` item named.
   **Described and not judged:** whether the lamplighter stands there; the extent, scale, framing and
   proportion of whatever place is drawn; anything standing there that is neither place-borne nor
   contest-borne (a title, the control that leaves, the way the explaining place is reached), together
   with the note that this task names no owner for it; and, on a `no_place_shown` outcome, the licensed
   set the build did not draw from. An `unrun` check never stands in for a pass, and a described field
   is never a verdict.

## What the task is not

Not the state and its conditions — `UNBEGUN_STATE` owns the four absences, the deliberate-act exit, the
two arrivals, costlessness, the enumerated emptiness and the reach; a build may pass this task with that
one wholly unsatisfied, and the reverse. Not the placement of values — the sibling facet
(`_skill/SCENE/SKILL.md`) owns the region map, the placement lines and the `form` /
`container_beside` / `place_lost` verdicts, and none of them can be run where no value is displayed. Not
the required-value list, and not what the visible may say. Not the figures' drawing, the material they
came from, or the face the numerals are set in — `TYPEFACE`, `ORIGIN_OF_VISUAL_MATERIAL`, `USAGE_TERMS`.
Not the words standing on any screen — `COMPOSED_LINE`, `PLAYER_FACING_NAME`. **Not the building of a
start menu**: this task requires no menu, no title, no options and no artwork; it requires nothing to be
drawn at all, and the operator's dissatisfaction with a bare screen is not a corpus fact and is nowhere
an input to any step above.

## What this task does not settle, because the goal and the corpus state too little

Five. On each the corpus states too little, this task therefore requires nothing, and **no build may be
failed on any of them.** Where one disables a check or leaves a record field described, the consequence
is stated.

1. **Whether the lamplighter stands in the place when no contest is in it.** The corpus's four absences
   name the opponent and are silent on the lamplighter; `SCENE` says removing *every* figure leaves the
   regions intact. So the contest's absence does not remove it and the identity does not require it.
   *Consequence:* step 2 classes it place-borne **and not required**; a build that draws it and a build
   that omits it are scored identically; step 9's lamplighter field is described and not judged. What is
   **not** open: a build may not draw a **different** figure in its place and call it the same place —
   that is caught at step 6 as an altered place-borne constituent, if the figure is drawn at all.

2. **Whether the place must be shown at that state at all.** No drawing, layout, geometry, extent or
   wording is fixed for it anywhere in the corpus. *Consequence:* step 5's gate exists, `no_place_shown`
   is **not** a defect, and steps 6 and 7 are `unrun` on that route rather than passed.

3. **The extent, scale, framing and proportion of the place when it is shown.** The corpus fixes that
   there is ground and a dark behind it, and fixes no measure of either. *Consequence:* step 6 compares
   **which** place-borne constituents stand and **how they relate** (lit before dark, left before
   right), never how much of them is in frame; step 9's framing field is described and not judged.

4. **Whether "because there is room" says the place has extent.** The corpus sentence is "Nothing else
   may be added to that place because there is room", and the natural reading is that *room is not a
   reason to add* — not that room is asserted. `_identity/UNBEGUN_STATE.md` unsettled #3 already carries
   the tension in that sentence. *Consequence:* **no extent is inferred from it**, and no step above
   rests on it.

5. **What `_identity/UNBEGUN_STATE.md` unsettled #2 becomes now.** That chain records that a drawing at
   this state is governed by *"no standing identity"*, and expressly does not assert whether that is a
   registry gap or a deliberate silence. This facet governs the place's **constituents**, named in
   `_identity/SCENE.md`'s *What it IS* independently of the region enumeration in its entity boundary;
   it does **not** govern the state by the eight-region map, and step 7 exists precisely to keep that
   map off this screen. The two are therefore compatible as written. Whether that chain's #2 should now
   be amended is owed to a supersede-or-amendment run owning it, and **this note is not authorization
   for any step to edit it**. Nothing of that chain was read into, edited or annotated by this task.

## Chain position

← requiresTask — [place_without_contest_goal](../_goal/place_without_contest_goal.md)
→ requiresKnowledge — [place_without_contest_knowledge](../_knowledge/place_without_contest_knowledge.md)
