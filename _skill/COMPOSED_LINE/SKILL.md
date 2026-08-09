---
name: COMPOSED_LINE
description: Check every line a reader meets on a built surface - not only names - for being written in the language it is read in, from what the source settled rather than from the source's words, and judged by whether a reader of that language would say it. Key each row to a settlement handle that is neither the source's sentence nor the line, and enter settlement_not_separable where no such handle can be had; roster one row per line off the built surface before any line is written and before any reading is taken, with the bare numeral out_of_population with its reason and maker-only text unsettled and unjudged; write reading_state unread into every row at creation and only ever move it from a reading log; carry the source's sentence by reference with source_untouched and keep it out of sight while the reading runs; hold resemblance as the constant evidence in neither direction; and record written_from as a declaration inadmissible in every check, because the writing leaves no trace in the line. Then run five checks, each with its failing shape written down before it is run - C1 the line states what the settlement settled, run handle-to-line and never sentence-to-line; C2 the wobble check, the one procedural check, answering one invariant only and standing no_subject or unrun rather than passing; C3 a value the line carries stays exact; C4 the reading, on the line alone, by a person who reads that language, allowed to come back read_no on a line all three invariants pass; C5 the three refused routes held as standing non-checks, so any comparison with the source, any count and any accuracy ground appearing in the record is a defect of the record. Use when player-facing lines are being written or reviewed for a built screen, when a source sentence is about to be rendered onto a surface word for word, when a heading's label-colon-fragment or a possessive chain shows up on screen, when someone proposes a detector or a count to settle whether a line reads naturally, or when a line nobody has read is about to be treated as passing. Names both failure directions separately - disobeying the release and disobeying the fix - and repairs only by writing the line again into the same slot, then resetting that row to unread. Reports a defect at C4, C5 or the repair step and stops the emission rather than passing an unread row, tightening the line against the source, or replacing the reader with a count. Appoints no judge, adds no account of what would say it means, introduces no numeric bound, supplies no composed line for any slot, names no language, and leaves maker-only text open in both directions. Does not decide whether a designation names or describes, which face draws the line, whether a value must be on screen, where the line stands, or the quality, tone or style of the words.
---

# Composed line

Use this skill on a built screen whose words came from a source written in another language. The
source owns a settlement — what must be true of a line — and it owns exactly three things about any
line that carries it: **what the line states, that its shape does not wobble as a value inside it
changes, and that a value it carries stays exact.** Three, and no fourth. Everything else about the
line — grammar, word order, register, which construction carries the content, whether the source's
shape survives at all — belongs to whoever writes in the language the line is read in. The failure
this skill exists to catch is the source's sentence arriving on the screen rendered word for word, so
that a reader meets something nobody who reads that language would say.

The deliverable is a **composed-line record**: one row per line reaching a reader on a built surface,
C1–C5 run against the rows that can carry them, and every row's `reading_state` standing in whichever
of its three values it actually stands in.

Two things about this check are unusual and both are load-bearing. **Nothing in a line says which side
it was written on** — a line composed on the reading side and a line carried across can be the same
string — so the property is not findable by comparing the line with the source, by measuring the line,
or by asking whether it is accurate. Those are one route refused three times: looking for the property
in the line as an object. What is left is the line **as met**: alone, in the language it is read in, by
someone who has not seen the source. And because that reading is an event, a row where no reading
happened has a state of its own. `unread` is not a soft pass.

## When to use

- Player-facing lines are being written or reviewed for a built screen — the announcement, the marks
  for guard and for what lingers, the control that ends the turn, the end-of-battle cards, the
  explaining place's sentences, a threshold before anything has begun, or any other surface a reader
  meets words on. Designations too, along this question only.
- A sentence from the source is about to be rendered onto a surface, and somebody says it is accurate.
- A heading's label-colon-fragment, a possessive chain, or a phrase whose grammar was the source
  language's turns up on the screen.
- Somebody proposes a colon-detector, a character or word count, a part-of-speech rule, or a diff
  against the source to settle whether a line reads naturally.
- A row nobody has read is about to be recorded as passing because nobody objected.
- A line reads badly and the proposed fix is to tighten it against the source.

## Procedure

1. **Key every row to the settlement before any line is written, and never to a string.** Give each
   row a **settlement handle** that is neither the source's sentence nor the line — not a quotation of
   the sentence, not a shortening of it, not a draft of the line. The handle exists because what the
   source settled has a standing apart from the words that state it; without it a line could only be
   checked against the sentence, and that comparison is the one thing this whole skill refuses.
   Nothing below may re-key a row to a string. A settlement you **cannot** handle apart from the
   source's sentence is entered `settlement_not_separable`: write no line under it here, and stand C1
   and C3 `unrun` on that row. That is a state, not a verdict.

2. **Build the roster off the built surface, before any line is written and before any reading is
   taken.** One row per line reaching a reader:
   `line_id, surface, slot_id, settlement_ref, line_text, population, reading_state`, with
   `population` in {`in`, `out_of_population`, `unsettled`}. Whether a line reaches a reader on a
   built surface is answered here and in advance; **whether a reader would say it is a different
   question** and is not answered here. `slot_id` addresses the **place**, not its current occupant —
   the slot outlives the line standing in it. Two entries carry no verdict and are carried through
   every step below unjudged:
   - **A bare numeral standing alone is `out_of_population`, with its reason recorded** — it is
     composed in no language, so C4 has no subject to run on. Never passed silently, and the exclusion
     is never widened into a licence. A numeral *inside* a line is not this case: the row is the
     line's, and C3 holds of the numeral there.
   - **Text a maker reads and a reader never meets is `unsettled` — rostered and not judged.** Its
     standing is open in both directions; it is neither swept in nor dropped, and C4 is not run on it.
     Running the roster settles nothing about it.

   The familiar list of what a reader meets is **where the roster starts and is not a closed set**. A
   surface that stands on the build and is not on that list still produces rows.

3. **Write `reading_state: unread` into every `in` row the moment the row is created.** The field takes
   three values — {`unread`, `read_no`, `read_yes`} — and it is written **from C4's reading log**,
   never computed from anything in the row. No property of the row may move it, however complete the
   row is: a row with every other column filled is still `unread`. A reading is an event, and this
   field is the record of an event.

4. **Carry the source's sentence by reference and leave it where it is.** The row holds a pointer plus
   `source_untouched: true`, verified against the source's own bytes at emission. The sentence is not
   copied into `line_text`, not transformed into it, and **is not present while C4 runs**. Writing the
   line is not an operation performed on it.

5. **Record `resemblance: evidence in neither direction` as a constant, never a computed field.** It is
   a constant precisely because it cannot be computed: composing and carrying across can yield the
   same string, so the string cannot say which happened. A row is never passed for differing from the
   sentence and never failed for coinciding with it.

6. **Write the line on the reading side, from the settlement handle, and record `written_from:
   settlement` as a declaration that is not evidence.** The writing is an act, and the act leaves no
   trace in the product. The field records what was done and is **inadmissible in every check below**:
   it may not be cited as a ground for any outcome and may not be audited from the line. A line
   obtained by rendering the source's sentence has not been written here however accurate it is — and
   no field anywhere can catch that, which is why C4 exists.

7. **Before each check, write down the shape that would make it come back `no`.** Beside each row and
   before the check is run, state the observable shape **on that line, in that slot**, on the built
   screen. The thing inspected is the line, not the reader: "the line reads fine" is not an answer any
   of these accepts, and a check that named no shape it was looking for has produced an impression
   rather than a check. **The pre-registration does not bound the check** — a `no` on a shape nobody
   wrote down is still a `no`, recorded with the shape it actually came back on, because the shapes are
   symptoms and their enumeration can never be completed.

8. **C1 — the line states what the settlement settled, no more and no less.** Run it
   **handle-to-line**, against the step-1 handle, and **never sentence-to-line**. *Failing shapes:* the
   line asserts something the settlement does not contain; the line drops part of what the settlement
   fixes; the line states the settlement's content about a different subject than the handle names.
   `unrun` where the row is `settlement_not_separable`.

9. **C2 — the wobble check: the one procedural check, and it answers one invariant.** Hold the line,
   vary the value in its place on the built screen, and see whether the line changes shape. *Failing
   shape:* an ending, a particle, a connective or a word order that is one thing at one value and
   another thing at another. Two of its three outcomes are **not passes**:
   - a line with no value varying inside it stands **`no_subject`** — silence there is silence;
   - a line whose value cannot in fact be varied on the built screen stands **`unrun`**, because
     nothing can be held constant across a single occurrence;
   - otherwise the result is recorded **as that one invariant's result and never as the row's
     verdict**.

10. **C3 — a value the line carries stays exact.** Compare the value standing in the line against the
    value the handle fixes. *Failing shapes:* rounded; banded into a range; softened into a word for
    "about"; turned into a category, a comparative or a degree — any of them arrived at in the course
    of finding a better sentence. `unrun` where the row is `settlement_not_separable`; `no_subject`
    where the line carries no value.

    C1, C2 and C3 are the three the source keeps, and they are **separable**: no one of them may be
    inferred from another's outcome, and no check's result may be entered from a sibling's. There is
    **no fourth**. "Faithful to the source's wording" is not admitted as one and may not be introduced
    under another name — there is **no faithfulness field** in the record and none may be added.

11. **C4 — the reading, on the line alone, taken by a person.** Present `line_text` by itself — no
    source sentence beside it, no handle, no row, no other line's outcome — to someone who reads that
    language, and ask the source's own question: **would a reader of that language say this?** Record
    `read_no` or `read_yes` **together with the fact that the reading occurred**. Let it come back
    `read_no` on a line C1, C2 and C3 all pass; that is the check working, not misfiring. If no such
    reading is taken, write nothing: the row stays `unread`. **This skill appoints nobody.** It names
    no reviewer, no role, no qualification, and no order of precedence between two readers of that
    language who disagree, and none may be read into it. An absent reader is not a fault of the row and
    not a defect of the surface. It is the state `unread`.

    Three shapes are **where to look and never the check**: a heading's label-colon-fragment; a
    possessive chain carried over from the source's grammar; a phrase whose grammar was the source
    language's. A line can carry none of them and be unsayable, and carry one and be exactly what a
    reader would say. A pre-registration naming one of the three and nothing about *this* line has
    named a symptom instead of a shape.

12. **C5 — the three refused routes, held as standing non-checks.** No comparison of `line_text` with
    the source's sentence, in any form, at any point. No measurement of the line — no colon-detector,
    no character, word or syllable count, no part-of-speech rule. No row passed on the ground that the
    line is accurate. *Failing shape:* any figure, any comparison, any accuracy ground appearing
    **anywhere in the record** — and it is a defect **of the record**, reported as such. All three are
    one refusal, and they hold **hardest where no reader is at hand**: an absent judge is not a licence
    to measure, because a measurement does not take the reading, it replaces it. The comparison is
    refused twice over — it rewards difference, and difference was already refused as evidence in the
    same breath that refused resemblance as fault.

13. **Name which of the two failures a failing row committed.** `failure_direction` in
    {`disobeyed_the_release`, `disobeyed_the_fix`}, and a row may carry both. A `read_no` on a row
    where C1, C2 and C3 all pass is **`disobeyed_the_release`** — the accurate carry-across, and
    accuracy is what it has most of. A failure at C1, C2 or C3 is **`disobeyed_the_fix`**, and no
    amount of natural reading repairs it. **A row that says only "failed" is recorded as not
    recorded.**

14. **Repair by rewriting into the same slot, then reset the row to `unread`.** Write the line again in
    that language from what the settlement settled — the same content, worded differently — into the
    slot addressed by step 2's `slot_id` and not by its current occupant, so the exchange is not a
    relocation. Never by choosing another face, never by moving, resizing or shortening it, and above
    all never by making it a closer rendering of the source's words. Record `repair: rewrite` and that
    `source_untouched` still holds. Then set `reading_state` back to `unread`: the new line has not
    been read, and the old reading was of a line that is no longer there.

15. **Write each of the seven open lines in the state it stands in, and close none of them.**
    `competent judge — not settled by the corpus`; `"would say it" — no sharper account, and none may
    be added`; `numeric bound — none, and none may be introduced`; `composed lines — none supplied
    here, for any slot`; `repair conduct — not settled, only the repair's content is`; `text a maker
    reads and a reader never meets — open in both directions`; `the state of a line nobody has read —
    no default, and unread is not passing`. Each is copied into the record as written. None may be
    closed by appointing somebody, by adding a figure, by filling a slot, or by letting an `unsettled`
    or `unread` row drift into a verdict.

16. **Emit the composed-line record in three field groups that never mix.**
    *Scored*: C1–C5, each with its pre-registered failing shape and its outcome or its `unrun` /
    `no_subject` state; `reading_state` in whichever of its three values it stands in;
    `failure_direction` on every failing row; the repair where one was taken.
    *Declared and not scored*: `written_from: settlement`, marked unauditable and inadmissible;
    `source_untouched`; `resemblance: evidence in neither direction`; the settlement handle by
    reference.
    *Rostered and not judged*: `out_of_population` rows with their reason; `unsettled` rows with their
    standing recorded as open in both directions.
    Then the seven open lines as written. The groups are separate because the writing leaves no trace
    the checking could read; a record that let a declared field settle a scored one would be auditing
    provenance, which is the same substitution as measuring.

## Stop rule

Every defect is reported. A defect at **C4, C5 or step 14 stops the emission**, because each has a
reflex repair that undoes the identity rather than repairing it, and each is attractive for the same
reason — it makes the record look finished.

- **The unread row gets a pass**, on the ground that nobody objected. Then the verdict no longer rests
  on the reading it is a record of, and every row ever written is passing.
- **The failing line gets tightened against the source.** When a line reads badly the failure presents
  as *distance from the source*, and tightening answers what it presents as: the result is more
  faithful, more defensible, easier to justify to anyone holding the sentence — and worse, because
  faithfulness to wording is what produces the carry-across in the first place. It fails twice, since
  it also re-imports the fourth invariant refused by name. **This is the repair that looks like one.**
- **The absent judge gets a count.** A colon-detector fails a natively composed line that legitimately
  uses a colon and passes an unsayable line with none, and it dissolves the need for a reader by
  replacing the reading.
- **The failing line gets refaced, moved or shortened.** Each treats a failure of making as a failure
  of presentation, and none of them is a rewrite.

C1, C2 and C3 are reported and repairable in place by the one sanctioned repair: write the line again
into the same slot. A closer rendering of the source's words is not a rewrite.

## Honest states

Four states are **not passes and not defects**, and are carried forward rather than closed here. A
check standing `unrun` or `no_subject` blocks the claim that the row was checked; **an `unrun` check
never stands in for having passed.**

- **`unread`** records that a reading has not been taken — a fact about this run, not a fault in the
  row. It is the only place the absent judge is answered, and the answer is structural: the reading is
  not made mechanical, and no reading is invented in place of the one nobody took. A row moved out of
  `unread` by anything but a reading has been given the appearance of a verdict at the price of the
  property the verdict was about.
- **`no_subject`** on C2 records a line with no value varying inside it, and on C3 a line carrying no
  value. Silence there is silence.
- **`unrun`** on C2 records that the built screen produced only one instance, so nothing could be held
  constant across the variation. Do not close it by reasoning about what a second instance would look
  like — a wobble inferred rather than observed is not the procedure.
- **`settlement_not_separable`** records a row whose settlement could not be handled apart from the
  source's sentence, leaving C1 and C3 `unrun`. Do not close it by using the sentence as the handle;
  that is the refused comparison wearing the handle's name, and it makes every line under it a
  rendering by construction.

**One row is already known and is entered without a verdict.** The built table's `ASKS` entries stand
as `묻는 것 — 버팀이 이득이 되는 때`: label, dash, fragment, with the content a carry-across of the
source's own English framing. That string is cited from the row this chain already carries; it is
entered with its shape noted and stands **`unread`** until a reader reads it. Promoting it to a verdict
from outside the reading is exactly the substitution C5 refuses.

## What this skill refuses to settle

Seven things, carried in the state they stand in. **No build may be failed on any of them**, and a
record that closes one has exceeded the skill.

1. **Who is competent to judge.** No reviewer, no role, no procedure, no qualification, and no rule for
   two readers of that language who disagree. C4 says *someone who reads that language* because that
   is the only judge-shaped phrase available, and it says nothing about **which** person. The absence
   is answered structurally — by C5's standing refusal and by the state `unread` — and **never** by
   making the reading mechanical, nor by letting an unread row default to a pass.
2. **What "would a reader say it" means, stated more precisely.** No register, no dialect, no formality
   level, no list of admissible constructions, no threshold. The three shapes are symptoms, and their
   independence from the property is a reason no such account can be given, not the beginning of one.
3. **Any numeric bound.** No character, word, syllable or part-of-speech quantity, here or anywhere.
4. **Any actual composed line.** None is supplied for any slot. This skill fixes the **form** the
   writing must take and the invariants it must respect; it fills no slot and writes no line.
5. **What happens procedurally on a failure.** Step 14 fixes the repair's **content**. Who performs it,
   when, against what record, and whether a shipped line must be revisited is fixed nowhere.
6. **Whether the requirement reaches text a maker reads and a reader never meets.** Rostered
   `unsettled` and left open in both directions.
7. **What state a line nobody has read is in.** No default. An unread line is **not** passing.

**And no language is named.** Every step above is stated of *the language the line is read in*. That
every word the player reads is Korean, with its play/build asymmetry, is a **separate commitment**
standing beside this one and is not claimed here, not annexed, and not recognized by anything in this
file. The two are independent in both directions: a build could be wholly Korean and every line in it
carried across word for word, failing every row here; and a build in another language entirely could
pass every row here. The openness is load-bearing.

## Boundary

Not whether a designation names or describes — that is `PLAYER_FACING_NAME`, which overlaps this only
in **population** on one slot and disagrees with it on real shipped lines in both directions; its
repair is a **different word**, this one's is the **same content worded differently**. Not which face
draws the line — that is `TYPEFACE`, which takes the string as given and passes a flawless carry-across.
Not whether a value must be on the screen at all, exact and visible in its change — a presence
requirement settled elsewhere; this takes the line as one that **is** going to stand somewhere. Not
where the line stands, how large, or in what region — that is `SCENE`. Not whether a word stands on a
control at all — `ACTION_BAND` answers *not there*, and this begins where that answer ends. Not what a
declaration states — `ANNOUNCEMENT` fixes that the figure be exact; this fixes that the exactness not
be spent on a better-sounding sentence. Not telling two numerals apart — `NUMERAL_KIND_DISCRIMINATION`'s
subject is the mark that is not a word, and the only contact is the shared premise that a numeral is
composed in no language. Not that an explaining place exists or what it must say — `EXPLANATION_PLACE`,
whose every sentence can be a carry-across while it passes in full. Not where a line came from or on
what terms it may be used. Not line composition in the typesetting sense — measure, leading,
justification, hyphenation, where a line breaks; the participle attaches to the line's **making**, not
its setting. Not style, tone, elegance, concision or mutual consistency. And **not translation**: a
translation is judged against a source text, and every check here is judged against a reader.

## Derivation

[COMPOSED_LINE](../../_identity/COMPOSED_LINE.md) → [composed_line_goal](../../_goal/composed_line_goal.md) → [composed_line_task](../../_task/composed_line_task.md) → [composed_line_knowledge](../../_knowledge/composed_line_knowledge.md) → [composed_line_method](../../_method/composed_line_method.md) → COMPOSED_LINE (this skill).

Generated at the skill stage of this run behind `sync_edge_method_to_skill_invocation_skill`, whose
finalize-then-read guarantee was honoured: `_method/composed_line_method.md` was confirmed finalized on
disk with its `## Chain position` block closed and read fresh and in full within this run before a byte
of this file was written, and its producer was not re-invoked. Read set: that method file, the two
neighbour terminal skills `PLAYER_FACING_NAME` and `EXPLANATION_PLACE` for the form a terminal skill
takes here, and the `_skill/` listing. Write scope and landing surfaces: this file, and one appended
entry in
`C:\Users\jung\Desktop\demo_play_puzzle_battle_game_supporter\runs\20260809_cycle5\composed_line\chain.md`.
No other vault file was created or edited — the method's forward pointer to this path already stood —
and no game code was changed.
