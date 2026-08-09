# Method — the row keyed to the settlement, the line met alone, and the checks that may come back no

*Derived by reading [`_knowledge/composed_line_knowledge.md`](../_knowledge/composed_line_knowledge.md).*

## How that knowledge is applied

The knowledge's load-bearing fact is that **nothing in a line says which side it was written on**, and
its presuppositions divide cleanly into two groups: those that make the *writing* performable, and
those that make the *reading* able to come back no. So the procedure divides the same way and keeps
the halves apart in the record — steps 1–6 write, steps 7–12 check, and neither is allowed to stand
in for the other.

1. **Key every row to the settlement before any line is written, and never to a string.** Each row is
   keyed by what the source settled, given a **settlement handle** that is neither the source's
   sentence nor the line — not a quotation of the sentence, not a shortening of it, not a draft of the
   line. The handle exists because the knowledge's first presupposition says the settlement has a
   standing of its own, apart from the words that state it; without it a line could only be checked
   against the sentence, which is the one comparison this whole method refuses. Nothing below may
   re-key a row to a string. A settlement that **cannot** be handled apart from the source's sentence
   is entered `settlement_not_separable`, no line is written under it here, and C1 and C3 stand
   `unrun` on that row — because on such a row those checks could only be run sentence-to-line, and
   the presupposition that makes step 6 followable has failed on it. That is a state, not a verdict.

2. **Build the roster off where each line stands, before any line is written and before any reading is
   taken.** One row per line reaching a reader on a built surface:
   `line_id, surface, slot_id, settlement_ref, line_text, population, reading_state`. `population` ∈
   {`in`, `out_of_population`, `unsettled`}. Side-membership — does this reach a reader on a built
   surface — is answered here and in advance; whether the line is one a reader would say is a
   different question and is not answered here. `slot_id` addresses the **place**, not its current
   occupant, because the slot outlives the line standing in it. Two entries carry no verdict and are
   carried through every step below unjudged:
   - **A bare numeral standing alone is `out_of_population`, with its reason recorded** — it is
     composed in no language, so C4 has no subject to run on. It is never passed silently and the
     exclusion is never widened. A numeral *inside* a line is not this case: the row is the line's,
     and C3 holds of the numeral there.
   - **Text a maker reads and a reader never meets is `unsettled` — rostered and not judged.** Its
     standing is open in both directions upstream, so it is neither swept in nor dropped, and C4 is
     not run on it. Running the roster may not settle it.

   The upstream list of what a reader meets — the announcement, the marks for guard and for what
   lingers, the control that ends the turn, the end-of-battle cards, the explaining place's sentences,
   and designations along this question only — is **where the roster starts and is not a closed set**.
   The roster is built off the built surface, so a surface that stands and is not on that list still
   produces rows. See the Note.

3. **Write `reading_state: unread` into every `in` row at the moment the row is created, and keep it
   there.** `reading_state` ∈ {`unread`, `read_no`, `read_yes`} — three states, not two. It is written
   **from C4's reading log**, never computed from anything in the row. No property of the row, however
   complete the row is, may move it: a row with every other column filled is still `unread`. A reading
   is an event, and this field is the record of an event.

4. **Carry the source's sentence by reference and record `source_untouched: true`, verified against
   the source's own bytes at emission.** The sentence is not copied into `line_text`, not transformed
   into it, and is not present while C4 runs. It stays where it is doing the work it was written for.
   Writing the line is not an operation performed on it.

5. **Record `resemblance: evidence in neither direction` as a constant, never as a computed field.**
   It is a constant precisely because it cannot be computed: composing on the reading side and
   carrying across can yield the same string, so the string does not say which happened. A row is
   therefore never passed for differing from the sentence and never failed for coinciding with it.

6. **Write the line on the reading side, from the settlement handle, and record `written_from:
   settlement` as a declaration that is expressly not evidence.** The writing is an act, and the act
   leaves no trace in the product; the field records what was done and is **not admissible in any
   check**, may not be cited as a ground for any outcome, and may not be audited from the line. It
   stands in the record's declared group for exactly that reason. A line obtained by rendering the
   source's sentence has not been written here however accurate it is — and no field anywhere can
   catch that, which is why the reading exists.

7. **Pre-register each check's failing shape before running it, against the built screen.** Beside
   C1–C5, and before the check is run, write the observable shape **on that line, in that slot** that
   would make it come back no; then run it and record what it actually came back no on. The thing
   inspected is the line on the built screen, not the reader: "the line reads fine" is not an answer
   any of these accepts, and a check that named no shape it was looking for has produced an impression
   rather than a check. **The pre-registered shape does not bound the check.** A no on a shape nobody
   wrote down is still a no and is recorded with the shape it actually came back on, because the shapes
   are symptoms and their enumeration can never be completed.

8. **C1 — the line states what the settlement settled, no more and no less.** Run it
   **handle-to-line**, against the step-1 settlement handle, and never sentence-to-line. Failing
   shapes: the line asserts something the settlement does not contain; the line drops part of what the
   settlement fixes; the line states the settlement's content about a different subject than the one
   the handle names. `unrun` where the row is `settlement_not_separable`.

9. **C2 — the wobble check, the one procedural check, answering one invariant only.** Hold the line,
   vary the value in its place, and see whether the line changes shape. It is a procedure only where
   the line is a form with a place in it and where **more than one instance can actually be produced
   on the built screen** — nothing can be held constant across a single occurrence. Three outcomes and
   two of them are not passes:
   - a line carrying no varying value has **`no_subject`**; its silence there is silence, not a pass;
   - a line whose value cannot in fact be varied on the built screen stands **`unrun`**;
   - otherwise the result is recorded **as that one invariant's result and never as the row's
     verdict**.

   Failing shape: the sentence's shape changes as the value changes — an ending, a particle, a
   connective or a word order that is one thing at one value and another thing at another.

10. **C3 — a value the line carries stays exact.** Compare the value standing in the line against the
    value the settlement handle fixes. Failing shapes: the value rounded; banded into a range;
    softened into a word for "about"; turned into a category, a comparative or a degree — any of them
    arrived at in the course of finding a better sentence. `unrun` where the row is
    `settlement_not_separable`; `no_subject` where the line carries no value.

    C1, C2 and C3 are the three the source keeps and they are separable: **no one of them may be
    inferred from another's outcome**, and no check's result may be entered from a sibling's. There is
    **no fourth**. "Faithful to the source's wording" is not admitted as one and may not be introduced
    under another name — there is no faithfulness field in the record and none may be added.

11. **C4 — the reading, on the line alone, taken by a person.** Present `line_text` by itself — no
    source sentence beside it, no settlement handle, no row, no other line's outcome — to someone who
    reads that language, and ask the source's own question: **would a reader of that language say
    this?** Record `read_no` or `read_yes` **together with the fact that the reading occurred**. Let it
    come back `read_no` on a line C1, C2 and C3 all pass; that is the check working, not misfiring.
    If no such reading is taken, nothing is written: the row stays `unread`. **This method appoints
    nobody.** It names no reviewer, no role, no qualification, and no order of precedence between two
    readers of that language who disagree, and none may be read into it. An absent reader is not a
    fault of the row and not a defect of the surface — it is the state `unread`, and it stays that.

    Three shapes are **where to look and never the check**: a heading's label-colon-fragment; a
    possessive chain carried over from the source's grammar; a phrase whose grammar was the source
    language's. A line can carry none of them and be unsayable, and carry one and be exactly what a
    reader would say. A pre-registration naming one of the three and nothing about *this* line has
    named a symptom instead of a shape.

12. **C5 — the three refused routes, held as standing non-checks.** No comparison of `line_text` with
    the source's sentence, in any form, at any point; no measurement of the line — no colon-detector,
    no character, word or syllable count, no part-of-speech rule; and no row passed on the ground that
    the line is accurate. Any figure, any comparison and any accuracy ground appearing **anywhere in
    the record** is a defect **of the record**, reported as such. All three are one refusal — looking
    for the property in the line as an object — and they hold **hardest where no reader is at hand**:
    an absent judge is not a licence to measure, because a measurement does not take the reading, it
    replaces it. The comparison is refused twice over: it rewards difference, and difference was
    already refused as evidence in the same breath that refused resemblance as fault.

13. **Name which of the two failures a failing row committed.** `failure_direction` ∈
    {`disobeyed_the_release`, `disobeyed_the_fix`}, and a row may carry both. A `read_no` on a row
    where C1, C2 and C3 all pass is `disobeyed_the_release` — that is the accurate carry-across, and
    accuracy is what it has most of. A failure at C1, C2 or C3 is `disobeyed_the_fix`, and no amount
    of natural reading repairs it. **A row that says only "failed" is recorded as not recorded.** The
    two come apart in both directions, which is what makes the field carry content.

14. **Repair only by writing the line again into the same slot, then reset the row to `unread`.** The
    slot is addressed by step 2's `slot_id` and not by its current occupant, so the exchange is not a
    relocation — the same content, worded differently. Never by choosing another face, never by moving,
    resizing or shortening the line, and above all never by making it a closer rendering of the
    source's words. Record `repair: rewrite`, and that `source_untouched` still holds. Then set
    `reading_state` back to `unread`: the new line has not been read, and the old reading was of a line
    that is no longer there.

15. **Write each of the seven open lines in the state it stands in, and close none of them.**
    `competent judge — not settled by the corpus`; `"would say it" — no sharper account, and none may
    be added`; `numeric bound — none, and none may be introduced`; `composed lines — none supplied
    here, for any slot`; `repair conduct — not settled; only the repair's content is`; `text a maker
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
    Then the seven open lines as written. The three groups are separate because the writing leaves no
    trace the checking could read; a record that let a declared field settle a scored one would be
    auditing provenance, which is the same substitution as measuring.

## Stop rule

Every defect is reported. A defect at **C4, C5 or step 14 stops the emission**, because each has a
reflex repair that undoes the identity rather than repairing it, and each is attractive for the same
reason — it makes the record look finished.

- **The unread row gets a pass**, on the ground that nobody objected. Then the verdict no longer rests
  on the reading it is a record of, and every row ever written is passing.
- **The failing line gets tightened against the source.** When a line reads badly the failure presents
  as distance from the source, and this answers what it presents as: the result is more faithful, more
  defensible, easier to justify to anyone holding the sentence — and worse, because faithfulness to
  wording is what produces the carry-across. It fails twice, since it also re-imports the fourth
  invariant refused by name.
- **The absent judge gets a count.** A colon-detector fails a natively composed line that legitimately
  uses a colon and passes an unsayable line with none; it dissolves the need for a reader by replacing
  the reading.
- **The failing line gets refaced, moved or shortened.** Each treats a failure of making as a failure
  of presentation, and none of them is a rewrite.

C1, C2 and C3 are reported and repairable in place by the one sanctioned repair: write the line again
into the same slot. A closer rendering of the source's words is not a rewrite.

## Note

**Four states here are honest states, distinct from both verdicts and from defects**, and they are
carried forward rather than closed. A check standing `unrun` or `no_subject` blocks the claim that the
row was checked; it never stands in for having passed.

`unread` records that a reading has not been taken — a fact about this run, not a fault in the row. It
is the only place the absent judge is answered, and the answer is structural: the reading is not made
mechanical, and no reading is invented in place of the one nobody took. A row moved out of `unread` by
anything but a reading has been given the appearance of a verdict at the price of the property the
verdict was about.

`no_subject` on C2 records a line with no value varying inside it, and on C3 a line carrying no value.
Silence there is silence.

`unrun` on C2 records that the built screen produced only one instance, so nothing could be held
constant across the variation. Do not close it by reasoning about what a second instance would look
like; a wobble inferred rather than observed is not the procedure.

`settlement_not_separable` records a row whose settlement could not be handled apart from the source's
sentence, leaving C1 and C3 `unrun`. Do not close it by using the sentence as the handle — that is the
refused comparison wearing the handle's name, and it would make every line under it a rendering by
construction.

**One row is already known and is entered without a verdict.** The built table's `ASKS` entries stand
as `묻는 것 — 버팀이 이득이 되는 때`: label, dash, fragment, with the content a carry-across of the
source's own English framing. That string is cited from the row the task and the knowledge already
carry; no line is written here, for that slot or any other. It is entered with its shape noted and
stands `unread` until a reader reads it. Promoting it to a verdict from outside the reading is exactly
the substitution C5 refuses.

**On the roster's reach, recorded as a fact and not as a new invariant.** The owning corpus paragraph
was re-read fresh at this step and **stands unchanged** — `the_game_this_corpus_describes_2026_08_07.md`
§ *What this game looks like*, the paragraph beginning "Everything the player reads is composed in the
language it is read in". The document around it was amended after every upstream stage of this chain
was written: it now stands at 282 lines / 19984 bytes against the 207 / 14057 the identity recorded,
and among the additions is **a place before the playthrough, where nothing has begun**, from which the
explaining place is entered. Lines standing there are lines a reader meets. That changes none of the
three invariants, does not touch the release, and does not name a judge — it is why step 2 builds the
roster off the built surface and treats the upstream list as a starting point. A roster assembled only
from the upstream enumeration would be short, and short is not the same as complete.

## What this method does not settle

The knowledge carries its chain's open matters forward and closes none. This file closes none of them
either, adds no resolutions of its own, and none of the steps above may be read as supplying one — in
particular **no step appoints an authority**, and anything downstream needing one does not get it here.
The seven open lines of step 15 are the whole list, and they are carried as written.

## The unclaimed neighbour, carried forward unclaimed

The paragraph immediately above the one this chain's identity owns carries a **third** commitment: that
every word the player reads is Korean, together with the play/build asymmetry — only what is *played*
is Korean, since what is *built* is read by whoever makes this and never by whoever plays it.

That seat is **unclaimed, and this method does not annex it.** It is not recognized here, not named as
this chain's own, and nothing above may be read as its recognition or as a claim on its ground. A later
run offering it must not be told that this file, or the knowledge, task, goal or identity above it,
already took it. The reservation stays honest because the two remain independent in both directions:
every player-facing word could be Korean and every one of them produced by carrying the source's
English across, so that every step above runs and every row fails C4; and an English-only build fails
that commitment while every line in it is composed by whoever writes in that language. That is why
no step above names a language — every one is stated of *the language the line is read in*, and the
openness is load-bearing, since it is what keeps the seat next door empty rather than absorbed.

## Chain position

← appliedThrough — [composed_line_knowledge](../_knowledge/composed_line_knowledge.md)

→ developsSkill — [COMPOSED_LINE](../_skill/COMPOSED_LINE/SKILL.md)

Recorded honestly, as every earlier stage's forward pointer was: at the moment this method was written
the skill folder **did not exist on disk** — verified at this step against the `_skill/` listing, which
holds 27 folders and not this one. That line names the destination the **skill** step of this run
generates; it is a reserved forward position, not a claim that the artifact is already there. The
backward line is satisfied on both sides — the knowledge already names this file, so it required no
edit to become traceable and none was made.

## Binding declaration

Per `invocation_read_write_scope_binding_contract`, for the method step of this run — declared before
launch.

- **Consumed read set.**
  - `…\concept_to_skill_skill\_members\_skill\chain_based_skill_authoring_skill\SKILL.md` — the
    governing skill, invoked unchanged and exactly once at the method stage
  - `…\concept_to_skill_skill\edges\sync_edge_knowledge_to_method_invocation_skill\SKILL.md` — the edge
    caller whose finalize-then-read guarantee was honoured by confirming the finalized knowledge on
    disk with its `## Chain position` block closed and reading it fresh and in full within this run
    before a byte was written; the producer was **not** re-invoked, and the producer-STOP branch did
    not fire
  - `_knowledge/composed_line_knowledge.md` — the payload; this method is derived from its meaning and
    from no paraphrase of it
  - `_identity/COMPOSED_LINE.md`, `_goal/composed_line_goal.md`, `_task/composed_line_task.md` — read
    while orienting in an unfinished chain this run did not start, and declared rather than concealed;
    the derivation runs off the knowledge file, as the mechanism requires, and the step numbers the
    knowledge cites are the task's
  - `_method/player_facing_name_method.md`, `_method/explanation_place_method.md` — read for the shape
    a method file takes here, not for content
  - `_input/_document/the_game_this_corpus_describes_2026_08_07.md` § *What this game looks like* —
    read fresh once, to verify the owning paragraph against the amended document; it supplies no step
    above and the Note records what it settled and what it did not
  - `_validation/cycle_004.md` § 5 — the account of why this chain stopped
  - the `_method/` and `_skill/` listings, plus a fresh vault-wide check that neither this file nor
    `_skill/COMPOSED_LINE/` already existed
  - `…_supporter\runs\20260809_cycle4\concept_d\chain.md` — the standing entries and the entry form
- **Write scope.** Exactly two files: this one, and one appended entry in this run's `chain.md`.
- **Landing surfaces.**
  - `C:\Users\jung\Desktop\demo_play_puzzle_battle_game\_method\composed_line_method.md`
  - `C:\Users\jung\Desktop\demo_play_puzzle_battle_game_supporter\runs\20260809_cycle5\composed_line\chain.md`
- **Nothing else was touched.** No `_identity`, `_goal`, `_task`, `_knowledge`, `_skill`, `_entity` or
  `_artifact` file was created or edited — the knowledge's forward pointer to this file already stood
  and needed no edit — no other chain's files were read or written, and no game code was changed.
