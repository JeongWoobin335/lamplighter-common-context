---
name: SUMMONED_SELF_SAYING
description: Build and check that every mark the player chooses against - the announcement, each numeral standing on an entry, each mark standing on a combatant - can be asked, right where it stands, what it is, and answers in a few words at no cost, changing nothing, and falls silent the moment it is let go. Write the mark roster from the surface before a single asking, so a mark found by answering cannot join the scored population; import the counted-value list as a closure this chain reads and never writes; per row perform one asking and write four cost observations (capacity, turn, position, battle-state) rather than one impression; bracket each asking with two presence observations, before it and after the release; classify what the answer delivered as meaning or reading; and record the reach of the asking as a count of kinds of hand while never scoring which gesture. Then run eight checks, each with its failing shape written down before it is run - A1 nothing answers at all; A2 the population partly discharged, unrun for a member never asked; A3 the answer required the surface to be left; A4 a reading moved behind the asking, unrun without the counted-value closure; A5 the asking cost something, the battle-state observation catching what the other three miss; A6 the saying stood, before the asking or after the release; P the roster complete against the surface; R the asking reachable by more than one kind of hand, run against the build and never a reader's dexterity. Use when a built screen is exact and correct and unreadable, when a hover, tooltip, caption, legend or label is being added or removed, when someone proposes printing an explanation beside a control to end a confusion, or when a build passes every sufficiency check and a reader still cannot say what anything means. Refuses the two reflex repairs - printing the saying beside the mark, and pointing at the explaining place - and never offers a summoned saying as a cure for two numerals that cannot be told apart by placement and rendering. Does not decide what any mark is about, does not own the screen-sufficiency rule, does not build or inspect the explaining place, and never asks whether the telling was taken up.
---

# Summoned self-saying

Use this skill on a built play surface whose numerals are each exact, each correct and each
unreadable. The failure it addresses is not a missing value: **every value the count needs can be
present and exact and the screen still be one no mark of which can be asked what it is.** A reader
with the game in front of them looks at *strikes — 4*, at a row of entries marked 6, 5, 4, 2 and 5
over 1, 1, 1, 1 and 2, and at *rot 2 × 1* beside a figure, and cannot say what any of it means.

The deliverable is a **mark roster** with A1–A6, P and R run against it.

The load-bearing pairing, and the reason this skill exists rather than a simpler one: **the demand and
the ephemerality are granted together.** A screen that keeps the sayings standing has put the labelled
cards back — a sentence parked beside a control is read at every choice for as long as the game is
played. A screen that keeps them nowhere has left the numbers unreadable. Neither is the outcome. What
is required is a saying that is not there until it is summoned and is gone when it is released, so it
is paid for only on the choices where it was wanted.

The second distinction the skill turns on: **what may be summoned is what a mark *means*, never what
it *reads*.** Every value the count consumes stays present and legible without being hovered for,
opened or waited on. A build that cured an unreadable screen by moving a value behind a gesture has
built the next one.

## When to use

- A built screen is exact and correct and a reader cannot say what any of it means.
- A hover, tooltip, caption, legend, label or help line is being added to, or removed from, a play
  surface.
- Someone proposes printing an action's name or effect text beside a control to settle a confusion.
- Someone proposes answering "where does the player learn this?" by pointing at the explaining place.
- A build passes every sufficiency and restraint inspection and the arithmetic is still unreadable.
- The gesture that carries an asking is being chosen or changed.

## Procedure

1. **Write the mark roster before anything is asked.** One row per mark on the built play surface the
   player chooses against: `mark_id, kind, address, in_named_three`, where `kind` ∈ {`announcement`,
   `entry_numeral`, `combatant_mark`, `other`} and `in_named_three` is `yes` for the first three.
   `address` is read off the surface, not off the build's source. Nothing joins the roster after the
   first asking: a mark discovered because it happened to answer is entered `found_by_answering` and
   excluded from the scored population. The roster is a fact about the screen before it is a fact
   about what answers, and that ordering is what keeps *asked and passed* and *never asked* apart.

2. **Import the one closed set and record the state it arrived in.** `counted_values` — the values a
   count consumes at choosing time — copied from where it is settled, never written here, carrying
   `arrived` ∈ {`enumerated`, `not_enumerated_by_the_corpus`}. This skill consumes the closure and can
   supply neither it nor a substitute. `not_enumerated_by_the_corpus` is not a licence to judge; it
   fixes A4's state, which then stands `unrun`. See *Honest states*.

3. **Pre-register each check's failing shape before running it.** Beside A1–A6, P and R write the
   observable shape *on a built run* that makes it come back **no**; then run it and record what it
   came back no on. The build is inspected, never the reader — "the screen seems clear enough" is not
   an answer any of these accepts, and a run that named no shape it was looking for has produced a
   verdict rather than a check.

4. **Per row, perform the asking once and write four cost observations, never one impression.**
   `asked, answer_text, surface_left, spent_capacity, took_turn, gave_up_position, battle_differs`.
   The first three costs are what the asking was **charged**; `battle_differs` — the battle's state
   immediately before the question against immediately after it — is whether the asking was an
   **act**. A row clean on the first three and `battle_differs=yes` has passed three and failed the
   fourth, and the record must show exactly that.

5. **Per row, bracket the asking with two presence observations.** `present_before_asking,
   present_after_release`. Both observed, neither inferred. `present_before_asking=yes` is the
   labelled card returned; `present_after_release=yes` is the same failure arriving late. A record
   holding one silently passes the other.

6. **Per row, classify what the answer delivered.** `delivered` ∈ {`meaning`, `reading`, `both`,
   `none`}, settled by comparing `answer_text` against `counted_values`. `meaning` is what the mark
   *is*; `reading` is a value the count consumes. `both` fails on its reading half — a correct value
   does not redeem it, because what failed is that a reading moved, not that anything was wrong.

7. **Per build, record the reach of the asking as a count and never as a name.** `gesture_used`
   (described, never scored) and `hand_kinds_reaching` (a count, scored). Which gesture carries the
   asking is open; how many kinds of hand can reach it is not.

8. **A1 — nothing answers.** Read the roster's `answer_text` column as a whole. *Failing shape:* every
   named-three row asked and no answer anywhere — a field of exact numerals and not one of them
   speaks. It comes back no on a build whose every counted value is present and exact.

9. **A2 — the population partly discharged.** Every named-three row carries an answer. *Failing
   shape:* the announcement answers and the entry numerals do not; or the entries answer and a mark
   standing on a combatant does not. A partial discharge fails at the members it missed, and a pass
   rate is not a verdict. A named-three row with `asked=no` leaves this **`unrun`**, not passed.

10. **A3 — the answer required the surface to be left.** *Failing shape:* the meaning arrives only by
    going somewhere else and coming back. Record `surface_left` and do not close it by noting that the
    explaining place is complete: a lesson entered once is not a label available now.

11. **A4 — a reading moved behind the asking.** *Failing shape:* any row with `delivered` ∈
    {`reading`, `both`} — a counted value obtainable only on request, however exact. The same value
    standing where the count needs it is untouched; what fails is its having moved. Stands **`unrun`**
    when `counted_values` arrived `not_enumerated_by_the_corpus`.

12. **A5 — the asking cost something.** All four observations of step 4 clean. *Failing shapes, and
    they read as reasonable:* a sliver of capacity "so it cannot be spammed"; an asking that closes the
    current selection; an asking that ticks a timer. The fourth observation catches what the first
    three miss.

13. **A6 — the saying stood.** Both observations of step 5 are `no`. *Failing shapes:* words printed
    beside the mark permanently; a summoned caption that stays until something else is clicked; a
    first asking that pins the saying for the rest of the battle. Each re-incurs the permanent
    per-choice reading cost the wordless surface was bought to avoid.

14. **P — the roster complete against the surface.** Every named-three mark on the surface has a row.
    *Failing shape:* a mark standing on a combatant that no row names, so the population was scored
    with a member missing. Run against the surface, never against the roster, or the check reads its
    own input back.

15. **R — reach, run against the build and never against a reader.** `hand_kinds_reaching = 1` is a
    failure. *Failing shape:* the only way of asking is a hover; the only way is a long press. Answer
    from what the build admits, never from how a given player managed — a reach test decidable by one
    person's dexterity could be asserted of any build and would argue the clause away. The corpus's
    own ground: a build whose only way of asking is a gesture some readers do not have has made the
    saying unavailable to them, which is the state this requirement exists to end rather than to
    relocate.

16. **Emit the record in two field groups that never mix.**
    *Scored*: A1–A6, P and R, each with its pre-registered failing shape and its outcome or `unrun`
    state, plus the per-row observations they were scored from.
    *Described and not scored*: the gesture chosen; every `other`-kind mark and whether it answered;
    what the build did about a lingering effect's remaining count; where the saying's carrier
    appeared; how long the sayings were. The record must be able to hold a fact the check is not
    entitled to score. There is **no uptake field and none may be added** — whether the saying was
    understood, remembered or used has no observable failure, so such a field would make the record
    unfailable in principle while reading as more rigorous.

## Stop rule

Every defect is reported, and the sanctioned repair is exactly one: **make that mark answerable on
demand, freely, and ephemerally.**

Two reflex repairs are refused, and each undoes the requirement rather than meeting it:

- **Printing the saying beside the mark.** It converts an A1/A2/A3 failure into an A6 failure and
  restores the permanent per-choice cost. The refusal that keeps a word off a control and the
  obligation that makes the same words available on demand are one policy about *permanence*, not two
  policies in tension.
- **Pointing at the explaining place.** One is a lesson entered before the first choice and told at
  length; the other is a label that is not there when it is not wanted. Having either is not having
  the other, and the corpus's worked failure is a build that has the first and lacks the second.

A defect at **A4, A6 or R stops the build.** A4's reflex is to keep the convenience and argue the
value is "still technically available" — it is not, at the moment the count runs. A6's is to trade
ephemerality for a stickier, friendlier caption — which is the labelled cards back. R's is to accept
one gesture because most readers have it — which relocates the unavailability instead of ending it.

A1, A2, A3, A5 and P are reported and repairable in place by the one sanctioned repair.

**A summoned saying is never a repair for a failed kind-discrimination.** Two numerals that cannot be
told apart by placement and rendering stay a defect no matter how well each answers when asked: that
requirement demands the distinction hold *without a word being read*, and making a word available does
not produce it. Offering the asking as the cure would quietly retire a requirement this skill does not
own.

## Honest states

Three states are **not defects and not passes**, and are carried forward rather than closed here. A
check standing `unrun` blocks the claim that the build was checked; it never stands in for a pass.

- `counted-value list — not enumerated by the corpus` leaves **A4 `unrun`**. Do not close it by
  deciding here which values a count consumes — that belongs to the rule this obligation is stated
  *against*.
- `a named-three mark was never asked` leaves **A2 `unrun`** for that member. Do not close it by
  reasoning that a similar mark answered.
- `the population could not be closed on the surface` leaves **P `unrun`**. Do not close it by
  accepting the roster as its own evidence.

## What this skill refuses to settle

Six things the corpus states too little about. They are **described and not scored**, this skill is not
entitled to prefer an answer on any of them, and **no build may be failed on any of them** — a record
that fails a build here has exceeded the skill.

1. **Which gesture carries the asking.** Pointing at the mark, holding it, pressing it, a caption that
   follows the pointer, a line that fills at the foot of the scene — all open, and no build may be
   failed for choosing one. Only the reach count (R) is scored.
2. **Whether a mark outside the three named kinds is owed a saying.** The criterion is "every mark the
   player chooses against" and the enumeration names three: the announcement, each numeral standing on
   an entry, each mark standing on a combatant. A side's remaining life, the capacity left this turn,
   the turns until a prepared act lands are recorded `other` and neither credited nor penalized.
3. **Whether a summoned-and-released saying is *standing inside* a play-surface region.** Settled and
   scored: A6, no saying may be kept standing. Unstated: whether a summoned one is inside a region for
   the explaining place's region walk, and whether a few-word label could ever be one of the two
   sentences that walk looks for. Record what the build did; score none of it. The explaining place's
   two content obligations are discharged by nothing here.
4. **Whether the saying's carrier is a ninth region of the scene.** The scene's region set is
   enumerated closed at eight and the corpus names a line at the foot of the scene among the
   admissible carriers without saying what it is with respect to those eight. Settled and scored: no
   counted value rides on the carrier (A4). Unstated: the region question. Nothing here amends the
   scene's region set.
5. **Whether a lingering effect's remaining count belongs to what its mark means.** The floor is that
   the remaining count stands present and legible whether or not anything is asked. Whether the
   saying must additionally recite it is unstated — do not fail a build whose saying stops at what the
   mark is.
6. **How few words a few words is.** Brevity is a kind — a label and not a lesson — and no count is
   fixed. Record the lengths; score none of them.

Because of these six, this skill fixes **what any conforming build must be checked for** and does
**not describe an asking**. The corpus contains no gesture, and inventing one here would be
manufacturing corpus a stage further from the source. A builder is free on all six; a checker is
silent on all six.

## Boundary

Not what any mark is *about* — what an act delivers or costs, what a guard withstands, what an effect
does at a span end, what an announcement binds; those arrive settled and are only quoted back by a
saying. Not the screen-sufficiency rule: A4 is stated *against* it and must never be read as owning it,
and the corpus's own framing is that the failing screen satisfies that rule completely. Not the
explaining place, which is neither built nor inspected here and whose presence is evidentially inert on
every row. Not the action band's inventory of admitted marks — nothing this skill requires is an
admitted mark, because it is absent until asked. Not kind-discrimination, whose test a summoned saying
neither breaches nor discharges. Not the scene's arrangement, its regions or its binding of values to
owners. Not what language the saying is composed in or what draws it. And never whether the telling was
taken up.

**A mark that cannot say what it is has not been shown to the player. It has been shown at them.**

## Derivation

[SUMMONED_SELF_SAYING](../../_identity/SUMMONED_SELF_SAYING.md) → [summoned_self_saying_goal](../../_goal/summoned_self_saying_goal.md) → [summoned_self_saying_task](../../_task/summoned_self_saying_task.md) → [summoned_self_saying_knowledge](../../_knowledge/summoned_self_saying_knowledge.md) → [summoned_self_saying_method](../../_method/summoned_self_saying_method.md) → SUMMONED_SELF_SAYING (this skill).
