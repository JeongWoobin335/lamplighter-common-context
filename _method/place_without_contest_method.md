# Method — the constituent table, the invariance pass, the sameness pass, and the map left alone

*Derived by reading [`_knowledge/place_without_contest_knowledge.md`](../_knowledge/place_without_contest_knowledge.md).*

## How that knowledge is applied

1. **Write the constituent table before any screen is opened.** One line per constituent:
   `constituent, class, ground, required`. `class` ∈ {`place`, `contest`, `outside`}; `required` ∈
   {`yes`, `no`}; `ground` cites the corpus or identity sentence that puts it in its class. The eight
   fixed rows:

   ```
   ground,            place,   "a place before it is a display… ground the figures stand on",  yes
   dark,              place,   "a dark behind them that the lamp does not reach",              yes
   lit_dark_relation, place,   "One lit place" — lit before dark, left before right,           yes
   lamplighter,       place,   absences name the opponent, not this figure; regions survive
                               removing every figure,                                          no
   opponent,          contest, "no opponent stands",                                           —
   values,            contest, "no capacity is spent and nothing is at stake",                 —
   announcement,      contest, "the single thing the player is choosing against",              —
   action_band,       contest, its two numerals count against a life total and against the
                               capacity left this turn,                                        —
   ```

   Anything found on a screen that is not one of these eight is written `outside` and is **recorded, not
   classified** — a title, the control that leaves the state, the way the explaining place is reached.
   A constituent whose class the corpus does not settle is written `unclassified` and reported; it is
   never guessed into `place` or `contest`.

2. **Write one showing line per screen the build actually shows**: `showing, occasion, place_shown`,
   with `occasion` ∈ {`contest_1`, `contest_2`, `contest_3`, `before`, `after_won`} and `place_shown` ∈
   {`yes`, `no`}. `after_won` is taken on a **won** playthrough. `place_shown` is `yes` only when
   something place-bearing — ground, dark, the lit/dark relation — is actually drawn; a caption naming
   the place does not make it `yes`.

3. **Run the invariance pass over the three contest showings.** For every `class: place` row, compare
   across `contest_1`, `contest_2`, `contest_3`: `invariance, constituent, same | differs`. This
   establishes the **baseline** the later pass compares against, and it is run first because a baseline
   that is not itself invariant is not a baseline. Any `differs` is a `place_borne_by_contest` defect:
   the place changed with its occupant, so it was never the place.

4. **Gate each no-contest occasion.** For `before` and `after_won`, if `place_shown` is `no`, record
   `no_place_shown` for that occasion, mark its sameness and map lines **`unrun`**, and score nothing.
   This is not a defect: the corpus fixes no drawing for that state. Emit the step-1 table anyway — it
   is the licensed set, and it is the only thing a builder needs in order to draw one.

5. **Run the sameness pass on each occasion whose `place_shown` is `yes`.** For every `class: place`
   row: `sameness, occasion, constituent, same | differs | absent`, compared against the step-3
   baseline. Then run one more line comparing `before` against `after_won` where both show a place.
   Score it thus, and the two columns of the table do the scoring, not a judgement of the look:
   - `differs` on any row — including `lamplighter`, where a **different** figure in its place is a
     changed constituent — is a **`second_place`** defect.
   - `absent` on a row whose `required` is `yes` is a **`second_place`** defect: a surface with no
     ground or no dark is not that place standing empty.
   - `absent` on a row whose `required` is `no` is **not scored** and is recorded.
   - `before` and `after_won` showing two different places is a **`second_place`** defect; the two
     occasions may differ in what they *offer*, which is not this method's subject, but they are one
     place.

6. **Route contest residue; do not score it.** A `class: contest` constituent standing on a no-contest
   showing is written to the record and named as `UNBEGUN_STATE`'s subject — its shape 3. This method
   does not re-score it, does not fail the build on it, and does not soften it into a `second_place`.

7. **Run the map pass.** Against the build's own layout artifacts and the screen itself, four tests, any
   of which is a **`map_extended`** defect: a region name outside the eight (`ground`, `dark`,
   `left_stand`, `right_stand`, `left_corner`, `right_corner`, `announcement_band`, `action_band`); any
   of the eight subdivided, renamed or re-owned for this screen; a second, parallel region set carried
   alongside them; or **any region map or placement line written for a no-contest showing at all**. The
   five contest-borne region names are neither deleted nor carried empty here — there is no map on this
   screen to hold them, and their absence from it is not `place_lost`.

8. **Report and stop on any defect, and refuse the three reflexes.** `place_borne_by_contest`,
   `second_place` or `map_extended`: report it and stop.
   - **A caption is not a repair.** Titling the screen with the place's name says it is the same place;
     it does not show it. Anything that needs telling is a second place with a label on it.
   - **A ninth region is not a repair.** Content that will not sit in the place-borne vocabulary is not
     accommodated by widening the map; the map is a contest's and this screen has no contest.
   - **Drawing nothing place-bearing IS a legitimate exit, and the only one.** A build that removes the
     half-place entirely lands on `no_place_shown`, which this method does not score. Say so plainly
     rather than pretending the check forces a drawing.

9. **Emit the place-persistence record** — the constituent table, the showing lines, the invariance
   lines, the sameness lines, the map findings, the three verdicts, every `unrun` item named, and the
   described-and-not-judged block: the lamplighter's presence; the extent, scale, framing and proportion
   of any place drawn; every `outside` row; and the licensed set on any `no_place_shown` occasion.

## Note

This method never asks whether the state's own conditions hold. Whether nothing has begun, whether only
the player's act leaves it, whether both arrivals exist, whether reaching it cost nothing, whether
something stands there the game does not have — every one is `UNBEGUN_STATE`'s, and a
place-persistence record that is internally correct over a build failing all of them is a **passing**
record. It also never asks whether the right values were supplied on the contest screens, and never
places one. Answering either here would be this method answering a question it cannot see.

## Chain position

← appliedThrough — [place_without_contest_knowledge](../_knowledge/place_without_contest_knowledge.md)
→ developsSkill — [PLACE_WITHOUT_CONTEST](../_skill/PLACE_WITHOUT_CONTEST/SKILL.md)
