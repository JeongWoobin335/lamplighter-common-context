# Method — the row anchored to the referent, the string met alone, and the three states of a reading

*Derived by reading [`_knowledge/player_facing_name_knowledge.md`](../_knowledge/player_facing_name_knowledge.md).*

## How that knowledge is applied

1. **Anchor every row to the referent before any string is written.** Each row is keyed by the thing
   designated, given a handle that is **neither designation** — not the build-side clause, not the
   play-side word, not a shortening of either. The handle exists because the referent has a standing
   outside both strings; without it the two designations could only be checked against each other, which
   is the one comparison this whole method refuses. Nothing below may re-key a row to a string, and a
   referent that cannot be handled apart from its clause does not get a row.

2. **Build the roster off where each string stands, before any reading is taken.** One line per string
   that reaches the player: `referent, slot, build_clause_ref, play_word, designates, reading_state`.
   `designates` ∈ {`yes`, `unsettled`}. Side-membership — corpus or slot — is read off the surface and
   settled here; whether the string designates at all is a *different* question and is answered here only
   where it is already answered. The marks for guard and for what lingers, the control that ends the turn,
   the cards that close a battle, and the player's own figure are entered `unsettled` and are carried
   through every step below **unjudged** — not swept in, not dropped, and not resolved by having been
   rostered.

3. **Write `reading_state: unread` into every row at the moment the row is created, and keep it there.**
   `reading_state` ∈ {`unread`, `read_no`, `read_yes`} — three states, not two. It is written **from the
   reading log of step 7**, never computed from anything in the row. No property of the row, however
   complete the row is, may change this field; a row whose every other column is filled is still `unread`
   until a reading has occurred. A reading is an event, and the record of it is a record of an event.

4. **Carry the build-side clause by reference and record it untouched.** The row holds a pointer into the
   corpus plus `clause_untouched: true`, verified against the corpus's own bytes at emission. The clause
   is not copied into the play-side column, not transformed into it, and not read while step 7 runs. It
   stays where it is, doing what it was written for; producing the play-side word is not an operation
   performed on it.

5. **Write the play-side word for the play side, and record `resemblance: evidence in neither direction`
   as a constant.** That field is a constant precisely because it is not computed: composing and
   compressing can yield the same string, so the string does not say which happened. A row is therefore
   never passed for differing from its clause and never failed for coinciding with it — the five
   single-word actions are the coinciding case, and they are not thereby settled.

6. **Check R1 — the referent survives the crossing.** For each `designates: yes` row, confirm that the
   play-side word and the build-side clause both point at the row's step-1 handle. The check runs
   handle-to-word and handle-to-clause, never word-to-clause. A row that fails R1 has broken what the
   release stands on rather than used it, and its step-7 reading is not worth taking: the wording is free,
   the thing is not.

7. **Check R2 — the reading, on the string alone, taken by a person.** Present the play-side word by
   itself — no corpus beside it, no clause, no row — to someone who reads that language, and ask of the
   string: does it say something about the thing; could a first-time reader learn the referent's behaviour
   from it; is it reached for whole, or parsed again. **The third question needs a second presentation**,
   separated from the first, because a designation met exactly once has no second reading to be cheaper
   than the first. Record the outcome as `read_no` or `read_yes` **together with the fact that the reading
   occurred**. Let it come back `read_no` — a word perfectly true of its referent may. If no such reading
   is taken, nothing is written: the row stays `unread`. **This method appoints nobody.** It names no
   reviewer, no role, no order of precedence between two readers who disagree, and none may be read into
   it. The absence of a reader is not a fault of the row and not a defect of the surface — it is the state
   `unread`, and it stays that.

8. **Pre-register the failing shape before each reading, and inspect the string rather than the reader.**
   Beside each row, before presenting it, write the observable shape that would make R2 come back `no` —
   what a sentence about behaviour standing in that slot would look like there. "The name looks fine" is
   not an answer R2 accepts, and a reading that named no shape it was looking for has produced an
   impression, not a reading.

9. **Check R3 — the three refused routes, which are one route, held as standing non-checks.** No
   character, word, syllable or part-of-speech figure may be substituted for R2 or added beside it; no row
   may be passed on the ground that its word is true of its referent; no row may be decided by comparing
   the two designations. Any such figure, ground or comparison appearing anywhere in the record is a
   defect **of the record**, reported as such. All three are one refusal — looking for the property in the
   string as an object — and they are refused together, including where no reader is at hand: an absent
   judge is not a licence to measure, because a measurement does not take the reading, it replaces it.

10. **Repair by exchange in a fixed slot, and reset the row to `unread`.** A `read_no` row is repaired by
    writing a **different word into the same slot**, the slot addressed by step 2's identifier and not by
    its current occupant, so the exchange is not a relocation. Not by shortening the clause, not by
    sharpening it, not by restyling, moving or removing the string, not by annotating it. Record the
    repair and that it was a different word. Then set `reading_state` back to `unread`: the new word has
    not been read, and the old reading was of a string that is no longer there.

11. **Write each of the six open lines in the state it stands in, and close none of them.**
    `competent judge — not settled by the corpus`; `numeric bound — none, and none may be introduced`;
    `play-side words — not supplied here`; `standing of the other player-facing strings — open in both
    directions`; `standing of the player's own figure — open in both directions`; `repair conduct — not
    settled; only its content is`. Each is copied into the record as written. None may be closed by
    appointing somebody, by adding a figure, by filling a slot, or by letting an `unsettled` string drift
    into a verdict.

12. **Emit the designation record** — the roster lines with `reading_state` in whichever of its three
    states each stands in; per settled row the referent handle, the clause by reference with
    `clause_untouched`, the play-side word, R1's outcome, R2's pre-registered failing shape and outcome,
    and the resemblance constant; per repaired row the different word and that the clause was untouched;
    per unsettled string that it was rostered and not judged and that its standing is open in both
    directions; and the six open lines as written.

## Stop rule

A defect at R2, R3 or step 10 is reported and stops the emission. Each has a reflex repair that undoes the
identity. The unread row gets a pass, on the ground that nobody objected — and then the verdict no longer
rests on the reading it is a record of, and every row ever written is passing. The failing word gets its
clause compressed — and the result is shorter, still true, visibly better, still a sentence about behaviour
standing where a name belongs, and it has edited the one string this method leaves alone, so it fails
twice. The absent judge gets a count — and the count certifies exactly the compression, passes a two-word
clause, fails a long compound proper noun, and dissolves the need for a reader by replacing the reading.
The repair is a different word in the same slot, and nothing else: a shorter version of the same word is
not a different one.

## Note

`unread` is an honest state, distinct from both verdicts and distinct from a defect. It records that a
reading has not been taken — a fact about this run, not a fault in the row — and it is carried forward
rather than resolved here. It is the only place the absent judge is answered, and the answer is structural:
the reading is not made mechanical, and no reading is invented in place of the one nobody took. The same
holds for the other five open lines. A row moved out of `unread` by anything but a reading has been given
the appearance of a verdict at the price of the property the verdict was about.

## Chain position

← appliedThrough — [player_facing_name_knowledge](../_knowledge/player_facing_name_knowledge.md)

→ developsSkill — [PLAYER_FACING_NAME](../_skill/PLAYER_FACING_NAME/SKILL.md)

Recorded honestly, as every earlier stage's forward pointer was: at the moment this method was written the
skill folder **did not exist on disk**. That line names the one destination this chain runs to next; it is
a reserved forward position, not a claim that the artifact is already there. The backward line is satisfied
on both sides — the knowledge already names this file, so it required no edit to become traceable.

## Binding declaration

Per `invocation_read_write_scope_binding_contract`, for the method step of this run — declared before
launch.

- **Consumed read set.**
  - `…\concept_to_skill_skill\_members\_skill\chain_based_skill_authoring_skill\SKILL.md` — the governing
    skill, invoked unchanged and exactly once at the method stage
  - `…\concept_to_skill_skill\edges\sync_edge_knowledge_to_method_invocation_skill\SKILL.md` — the edge
    caller whose finalize-then-read guarantee was honoured by confirming the finalized knowledge on disk
    and reading it fresh and in full before a byte was written; the producer was not re-invoked
  - `_knowledge/player_facing_name_knowledge.md` — the payload; this method is derived from its meaning
    and from no paraphrase of it, and the identity, the goal and the corpus were **not** re-read at this
    step
  - `_task/player_facing_name_task.md` — read only to confirm the chain's backward line and the step
    numbers the knowledge cites; no content was derived from it
  - `_method/numeral_kind_discrimination_method.md`, `_method/typeface_method.md` — read for the shape a
    method file takes here, not for content
  - the vault's full file listing, including a fresh check that this file did not already exist
  - `…_supporter\runs\20260809_cycle4\concept_c\chain.md`
- **Write scope.** Exactly two files: this one, and one appended entry in the run's `chain.md`.
- **Landing surfaces.**
  - `C:\Users\jung\Desktop\demo_play_puzzle_battle_game\_method\player_facing_name_method.md`
  - `C:\Users\jung\Desktop\demo_play_puzzle_battle_game_supporter\runs\20260809_cycle4\concept_c\chain.md`
- **Nothing else was touched.** No `_identity`, `_goal`, `_task`, `_knowledge`, `_skill`, `_entity` or
  `_artifact` file was created or edited; the knowledge's forward pointer already named this file.
