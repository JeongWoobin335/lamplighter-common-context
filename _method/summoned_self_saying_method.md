# Method — the roster written first, the asking observed in four parts, and the checks that may come back no

*Derived by reading [`_knowledge/summoned_self_saying_knowledge.md`](../_knowledge/summoned_self_saying_knowledge.md).*

## How that knowledge is applied

1. **Write the mark roster before anything is asked.** One row per mark on the built play surface that
   the player chooses against: `mark_id, kind, address, in_named_three`. `kind` is one of
   `announcement`, `entry_numeral`, `combatant_mark`, or `other`; `in_named_three` is `yes` for the
   first three and `no` for `other`. `address` is where the mark stands, written from the surface and
   not from the build's source. Nothing may be added to the roster after the first asking: a mark
   discovered because it happened to answer is the answer choosing the question, and it is entered as
   `found_by_answering` and excluded from the scored population. The roster is a fact about the screen
   before it is a fact about what answers, which is what lets *asked and passed* and *never asked* be
   two different records.

2. **Import the one closed set, and record the state it arrived in.** `counted_values` — the values a
   count consumes at choosing time — copied from where it is settled and never written here, carrying
   `arrived` ∈ {`enumerated`, `not_enumerated_by_the_corpus`}. This chain consumes the closure and can
   supply neither it nor a substitute. A set arriving `not_enumerated_by_the_corpus` does **not**
   become a judgement call; it fixes the state of check **A4**, which then stands `unrun`.

3. **Pre-register each check's failing shape before running it.** Beside A1–A6, P and R, write the
   observable shape *on a built run* that makes it come back **no**, and only then run it and record
   what it came back no on. What is inspected is the build, never the reader: "the screen seems clear
   enough" is not an answer any of these accepts, and a run that named no shape it was looking for has
   produced a verdict rather than a check.

4. **Per row, perform the asking once and write four observations, never one impression.**
   `asked, answer_text, surface_left, spent_capacity, took_turn, gave_up_position, battle_differs`.
   The first three costs are what the asking was *charged*; `battle_differs` is whether the asking was
   an *act*, compared as the battle's state immediately before the question against immediately after
   it. A row scoring `spent_capacity=no, took_turn=no, gave_up_position=no, battle_differs=yes` has
   passed three observations and failed the fourth, and the record must be able to show exactly that.

5. **Per row, bracket the asking with two presence observations.**
   `present_before_asking, present_after_release`. Both are observed; neither is inferred from the
   other. `present_before_asking=yes` is the labelled card returned. `present_after_release=yes` is
   the same failure arriving late. A record holding one of the two silently passes the other.

6. **Per row, classify what the answer delivered.** `delivered ∈ {meaning, reading, both, none}`,
   settled by comparing `answer_text` against `counted_values`. `meaning` is what the mark *is*;
   `reading` is a value the count consumes. `both` fails on its reading half — a correct value does not
   redeem it, because what failed is that a reading went behind a gesture, not that anything was wrong.

7. **Per build, record the reach of the asking as a count and never as a name.**
   `gesture_used` (described, never scored) and `hand_kinds_reaching` (a count, scored). Which gesture
   carries the asking is open and no build may be failed for choosing one; how many kinds of hand can
   reach it is not open. One is a failure.

8. **A1 — nothing answers.** Read the roster's `asked`/`answer_text` columns as a whole. *Failing
   shape:* every named-three row asked and no answer anywhere — a field of exact, correct numerals and
   not one of them speaks. This is the corpus's own worked case, and it comes back no on a build whose
   every value the count needs is present and exact.

9. **A2 — the population is partly discharged.** Every named-three row must carry an answer. *Failing
   shape:* the announcement answers and the entry numerals do not; or the entries answer and a mark
   standing on a combatant does not. A partial discharge is a failure at the members it missed, and
   the pass rate is not the verdict. A named-three row with `asked=no` leaves this check `unrun`, not
   passed — an unasked mark is not a mark that answered.

10. **A3 — the answer required the surface to be left.** *Failing shape:* the meaning arrives only by
    going somewhere else and coming back. That is the explaining place doing its own job. Record the
    row as `surface_left` and do not close it by noting that the explaining place is complete — a
    lesson entered once is not a label available now.

11. **A4 — a reading went behind the asking.** *Failing shape:* any row with `delivered ∈ {reading,
    both}` — a value the count consumes obtainable only on request, however exact. The same value
    standing where the count needs it is untouched by this check; what fails is its having moved.
    Stands **`unrun`** when `counted_values` arrived `not_enumerated_by_the_corpus`, because a check
    with nothing to check against becomes the judgement call its wording exists to prevent.

12. **A5 — the asking cost something.** All four observations of step 4 must be clean. *Failing shapes,
    and they read as reasonable:* an asking that consumes a sliver of capacity "so it cannot be
    spammed"; an asking that closes the current selection; an asking that ticks a timer. The fourth
    observation catches the ones the first three miss.

13. **A6 — the saying stood.** Both observations of step 5 must be `no`. *Failing shapes:* the words
    are printed beside the mark permanently; the summoned caption stays until something else is
    clicked; the first asking pins the saying for the rest of the battle. Each is the same failure —
    the per-choice reading cost the wordless surface was bought to avoid has been re-incurred.

14. **P — the population's own completeness.** Every named-three mark on the surface has a roster row.
    *Failing shape:* a mark standing on a combatant that no row names, so the population was scored
    with a member missing. Run against the surface, not against the roster, or the check reads its own
    input back.

15. **R — reach, run against the build's affordance and never against a particular reader.**
    `hand_kinds_reaching = 1` is a failure. *Failing shape:* the only way of asking is a hover, or the
    only way is a long press. Answer from what the build admits, never from how a given player managed
    — a reach test decidable by one person's dexterity could be asserted of any build and would argue
    the clause away.

16. **Repair, and the two repairs that are refused.** The sanctioned repair for a failing row is to
    make that mark answerable on demand, freely, ephemerally. Printing the saying beside the mark is
    **not** sanctioned — it converts an A-row failure into an A6 failure and restores the permanent
    cost. Pointing at the explaining place is **not** sanctioned — the corpus separates the lesson from
    the label and says having either is not having the other. And a summoned saying is **never**
    offered as a repair for two numerals that cannot be told apart by placement and rendering: that
    requirement demands the distinction hold without a word being read, and making a word available
    does not produce it.

17. **Emit the record in two field groups that never mix.**
    *Scored*: A1–A6, P and R, each with its pre-registered failing shape and its outcome or its
    `unrun` state, plus the per-row observations they were scored from.
    *Described and not scored*: the gesture chosen; every `other`-kind mark and whether it answered;
    what the build did about a lingering effect's remaining count; where the saying's carrier appeared;
    how long the sayings were. Describing and judging are separable, and the record must be able to
    hold a fact the check is not entitled to score. There is **no uptake field and none may be added**:
    whether the saying was understood, remembered or used has no observable failure, so such a field
    would make the record unfailable in principle while reading as more rigorous.

## Honest states

Three states are **not defects and not passes**, and are carried forward rather than closed here. A
check standing `unrun` blocks the claim that the build was checked; it never stands in for a pass.

- `counted-value list — not enumerated by the corpus` leaves **A4 `unrun`**. Do not close it by
  deciding here which values a count consumes; that belongs to the rule this obligation is stated
  *against*, and deciding it here would take ownership of a rule this chain does not own.
- `a named-three mark was never asked` leaves **A2 `unrun`** for that member. Do not close it by
  reasoning that a similar mark answered.
- `the population could not be closed on the surface` leaves **P `unrun`**. Do not close it by
  accepting the roster as its own evidence.

## What this method refuses to settle

Six things the corpus states too little about. They are **described and not scored**, this method is
not entitled to prefer an answer on any of them, and **no build may be failed on any of them** — a
record that fails a build here has exceeded the method.

1. **Which gesture carries the asking.** Pointing, holding, pressing, a caption following the pointer,
   a line filling at the foot of the scene — all open. Only the reach count is scored.
2. **Whether a mark outside the three named kinds is owed a saying.** The criterion is "every mark the
   player chooses against" and the enumeration names three. A side's remaining life, the capacity left
   this turn, the turns until a prepared act lands are recorded as `other` and neither credited nor
   penalized.
3. **Whether a summoned-and-released saying is *standing inside* a play-surface region.** What is
   settled and scored is A6: no saying may be kept standing. Whether a summoned one is inside a region
   for another chain's region walk, and whether a few-word label could ever be one of the sentences
   that walk looks for, is unstated. Record what the build did; score none of it. The two content
   obligations owed to the explaining place are discharged by nothing here.
4. **Whether the saying's carrier is a ninth region of the scene.** Unstated. What is settled is that
   no value the count consumes rides on it, which is A4 and is scored; the region question is not.
   Nothing in this method amends the scene's region set.
5. **Whether a lingering effect's remaining count belongs to what its mark means.** The floor is that
   the remaining count stands present and legible whether or not anything is asked — the prohibition
   the fourth clause defers to stands unweakened. Whether the saying must additionally recite it is
   unstated: record it, do not score it, and in particular do not fail a build whose saying stops at
   what the mark is.
6. **How few words a few words is.** Brevity is a kind — a label and not a lesson — and no count is
   fixed. Record the lengths; score none of them.

Because of these six, this method fixes **what any conforming build must be checked for** and does
**not describe an asking**. The corpus contains no gesture, and inventing one here would be
manufacturing corpus a stage further from the source. A builder is free on all six; a checker is
silent on all six.

## Chain position

← appliedThrough — [summoned_self_saying_knowledge](../_knowledge/summoned_self_saying_knowledge.md)

→ developsSkill — [SUMMONED_SELF_SAYING](../_skill/SUMMONED_SELF_SAYING/SKILL.md)

That forward pointer names the destination the **skill** step of this run generates. The folder and
file are **not on disk at the time this method was written**, and this step did not create them —
generating the terminus belongs to the next step, not to this one.
