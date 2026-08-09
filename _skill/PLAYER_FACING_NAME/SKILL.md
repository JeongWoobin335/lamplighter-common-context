---
name: PLAYER_FACING_NAME
description: Make every designation that reaches the player a word reached for whole rather than a sentence about behaviour parsed again each time - key each row to the referent by a handle that is neither designation, roster one line per string that reaches the player with its slot and its designates state before any reading is taken, write reading_state unread into every row at creation and only ever change it from a reading log, carry the build-side clause by reference with clause_untouched verified against the corpus bytes, and hold resemblance as the constant evidence in neither direction. Then run three checks - R1 the referent survives the crossing, run handle-to-word and handle-to-clause and never word-to-clause; R2 the reading, on the string alone, taken by a person, in two separated presentations, with its failing shape written down before the string is shown; R3 the three refused routes held as standing non-checks, so any figure, any true-of-its-referent ground and any comparison of the two designations appearing in the record is a defect of the record. Use when play-side words are being written or reviewed for opponents, actions, controls, cards or any other thing the player is shown a designation for, when a build-side description is about to be shortened into the name slot, when someone proposes a character or word count to settle whether a name reads as a name, or when a row nobody has read is about to be treated as passing. Repairs only by writing a different word into the same slot, addressed by its identifier and not by its current occupant, and resets that row to unread. Reports a defect at R2, R3 or the repair step and stops the emission rather than passing an unread row, compressing the clause, or replacing the reader with a count. Appoints no judge, introduces no numeric bound, supplies no play-side word, and leaves the standing of the other player-facing strings and of the player's own figure open in both directions. Does not decide whether a designation stands there at all, does not choose the face that draws it, does not settle position or what is said beside it, does not edit the build side, and does not judge strings that designate nothing.
---

# Player facing name

Use this skill when you are writing or reviewing the words the player actually reads for things the
build side already describes. The build side owns a clause — a sentence about what the thing does — and
it owns it for a reason: somebody building the game has to know the behaviour. The play side owns a
different string in a different slot, and it has a different job: **identify the thing, don't explain
it.** The failure this skill exists to catch is the clause arriving in the name slot, shortened just
enough to fit, so that a player who wanted to point at a thing is handed a sentence to parse instead.

The deliverable is a **designation record**: one row per string that reaches the player, R1–R3 run
against the rows that can carry them, and every row's `reading_state` standing in whichever of its
three values it actually stands in.

Two things about this check are unusual and both are load-bearing. **A description and a name can be
the same string, and nothing in the string says which** — composing a name and compressing a clause can
produce the identical word — so the property is not findable by looking at the string as an object.
What is left is the string **as met**: alone, by a person, more than once. And because that reading is
an event, a row where no reading happened has a state of its own. `unread` is not a soft pass. It is
the honest record that nobody read it.

## When to use

- Play-side words are being written for opponents, actions, controls, cards, or anything else the
  player sees a designation for.
- A build-side clause is about to be shortened, sharpened or restyled to fit the name slot.
- A designation reads as a small sentence about behaviour and someone wants to know whether that is a
  problem.
- Somebody proposes a character, word, syllable or part-of-speech threshold to settle namehood.
- A row nobody has read is about to be recorded as passing because nobody objected.

## Procedure

1. **Key every row to the referent before any string is written.** Give each designated thing a handle
   that is **neither designation** — not the build-side clause, not the play-side word, not a
   shortening of either. The handle exists because the referent stands outside both strings; without
   it, the two designations could only be checked against each other, and that comparison is the one
   thing this whole skill refuses. Nothing below may re-key a row to a string. A referent you cannot
   handle apart from its clause does not get a row.

2. **Build the roster off where each string stands, before any reading is taken.** One line per string
   that reaches the player: `referent, slot, build_clause_ref, play_word, designates, reading_state`,
   with `designates` in {`yes`, `unsettled`}. Which side a string is on is read off the surface and
   settled here; **whether it designates at all is a different question**, answered here only where it
   is already answered. Strings whose standing is open — the marks for guard and for what lingers, the
   control that ends the turn, the cards that close a battle, the player's own figure — are entered
   `unsettled` and carried through every step below **unjudged**. Not swept in, not dropped, and not
   settled by the fact of having been rostered.

3. **Write `reading_state: unread` into every row the moment the row is created.** The field takes three
   values — {`unread`, `read_no`, `read_yes`} — and it is written **from the reading log of step 7**,
   never computed from anything in the row. No property of the row may move it, however complete the
   row is: a row with every other column filled is still `unread`. A reading is an event, and this
   field is the record of an event.

4. **Carry the build-side clause by reference and leave it where it is.** The row holds a pointer into
   the corpus plus `clause_untouched: true`, verified against the corpus's own bytes at emission. The
   clause is not copied into the play-side column, not transformed into it, and not read while step 7
   runs. It stays in the corpus doing the work it was written for — producing the play-side word is not
   an operation performed on it.

5. **Write the play-side word for the play side, and record `resemblance: evidence in neither
   direction` as a constant.** It is a constant precisely because it is not computed: composing and
   compressing can yield the same string, so the string cannot say which happened. A row is therefore
   never passed for differing from its clause and never failed for coinciding with it. The five
   single-word actions are the coinciding case, and coinciding does not settle them.

6. **Before each check, write down the shape that would make it come back `no`.** Beside each row and
   before the string is shown, state the observable shape — what a sentence about behaviour standing in
   *that* slot would look like there. The thing inspected is the string, not the reader. "The name looks
   fine" is not an answer R2 accepts, and a reading that named no shape it was looking for has produced
   an impression rather than a reading.

7. **R1 — the referent survives the crossing.** For each `designates: yes` row, confirm the play-side
   word and the build-side clause both point at the row's step-1 handle. Run it **handle-to-word and
   handle-to-clause, never word-to-clause**. Failing shape: the word lands on a different thing than the
   clause does, or on nothing the handle names. A row that fails R1 has broken what the release stands
   on rather than used it, and its R2 reading is not worth taking — the wording is free, the thing is
   not.

8. **R2 — the reading, on the string alone, taken by a person.** Present the play-side word by itself —
   no corpus beside it, no clause, no row — to someone who reads that language, and ask of the string:
   does it say something about the thing; could a first-time reader learn the referent's behaviour from
   it; is it reached for whole, or parsed again. **The third question needs a second presentation**,
   separated from the first, because a designation met exactly once has no second reading to be cheaper
   than the first. Record `read_no` or `read_yes` **together with the fact that the reading occurred**.
   Let it come back `read_no` — a word perfectly true of its referent may. If no such reading is taken,
   write nothing: the row stays `unread`. **This skill appoints nobody.** It names no reviewer, no role,
   and no order of precedence between two readers who disagree, and none may be read into it. An absent
   reader is not a fault of the row and not a defect of the surface. It is the state `unread`.

9. **R3 — the three refused routes, held as standing non-checks.** No character, word, syllable or
   part-of-speech figure may be substituted for R2 or added beside it. No row may be passed on the
   ground that its word is true of its referent. No row may be decided by comparing the two
   designations. Any such figure, ground or comparison appearing anywhere in the record is a defect **of
   the record**, reported as such. All three are one refusal — looking for the property in the string as
   an object — and they hold **including where no reader is at hand**: an absent judge is not a licence
   to measure, because a measurement does not take the reading, it replaces it.

10. **Repair by exchange in a fixed slot, then reset the row to `unread`.** A `read_no` row is repaired
    by writing a **different word into the same slot** — the slot addressed by step 2's identifier, not
    by its current occupant, so the exchange is not a relocation. Not by shortening the clause, not by
    sharpening it, not by restyling, moving or removing the string, not by annotating it. Record the
    repair and that it was a different word. Then set `reading_state` back to `unread`: the new word has
    not been read, and the old reading was of a string that is no longer there.

11. **Write each of the six open lines in the state it stands in, and close none of them.** `competent
    judge — not settled by the corpus`; `numeric bound — none, and none may be introduced`; `play-side
    words — not supplied here`; `standing of the other player-facing strings — open in both directions`;
    `standing of the player's own figure — open in both directions`; `repair conduct — not settled, only
    its content is`. Each is copied into the record as written. None may be closed by appointing
    somebody, by adding a figure, by filling a slot, or by letting an `unsettled` string drift into a
    verdict.

12. **Emit the designation record**: the roster lines with `reading_state` in whichever of its three
    states each stands in; per settled row the referent handle, the clause by reference with
    `clause_untouched`, the play-side word, R1's outcome, R2's pre-registered failing shape and outcome,
    and the resemblance constant; per repaired row the different word and that the clause was untouched;
    per unsettled string that it was rostered and not judged and that its standing is open in both
    directions; and the six open lines as written.

## Stop rule

A defect at R2, R3 or step 10 is reported and **stops the emission**. Each has a reflex repair that
undoes the identity, and each is attractive for the same reason — it makes the record look finished.

- **The unread row gets a pass**, on the ground that nobody objected. Then the verdict no longer rests
  on the reading it is a record of, and every row ever written is passing.
- **The failing word gets its clause compressed.** The result is shorter, still true, visibly better —
  and still a sentence about behaviour standing where a name belongs. It has also edited the one string
  this skill leaves alone, so it fails twice.
- **The absent judge gets a count.** The count certifies exactly that compression, passes a two-word
  clause, fails a long compound proper noun, and dissolves the need for a reader by replacing the
  reading.

The repair is a different word in the same slot, and nothing else. A shorter version of the same word
is not a different one.

## Honest state

`unread` is a state, not a verdict and not a defect. It records that a reading has not been taken — a
fact about this run rather than a fault in the row — and it is carried forward rather than resolved
here. It is the only place the absent judge is answered, and the answer is structural: the reading is
not made mechanical, and no reading is invented in place of the one nobody took. The same holds for the
other five open lines. A row moved out of `unread` by anything but a reading has been given the
appearance of a verdict at the price of the property the verdict was about.

## Boundary

Not whether a designation stands in that place at all — that is `ACTION_BAND`. Not whether the face can
draw it — that is `TYPEFACE`. Not what a declaration states — that is `ANNOUNCEMENT`. Not position or
ownership on the screen — that is `SCENE`. Not two numerals told apart, the closest analogue and the
cleanest contrast: there the repair is a different address or rendering, here it is a different word
(`NUMERAL_KIND_DISCRIMINATION`). Not language or natural composition rules, not what is said beside the
name, not the build side, not strings that designate nothing, and not taste. Only whether the word the
player meets names its referent rather than describes it — and, where nobody read it, the honest record
that nobody did.

## Derivation

[PLAYER_FACING_NAME](../../_identity/PLAYER_FACING_NAME.md) → [player_facing_name_goal](../../_goal/player_facing_name_goal.md) → [player_facing_name_task](../../_task/player_facing_name_task.md) → [player_facing_name_knowledge](../../_knowledge/player_facing_name_knowledge.md) → [player_facing_name_method](../../_method/player_facing_name_method.md) → PLAYER_FACING_NAME (this skill).
