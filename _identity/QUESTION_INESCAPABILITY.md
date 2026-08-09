---
identity: QUESTION_INESCAPABILITY
finalIdentityNAME: Question inescapability
normalizedName: question_inescapability
derivationKind: incremental single-concept derivation (concept_to_skill_skill, 2026-08-09, cycle 4, concept B)
derivedFromDocument: "[What Decides the Outcome and What a Solvable Fight Means — 2026-08-07](../_input/_document/what_decides_the_outcome_and_what_a_solvable_fight_means_2026_08_07.md)"
derivedFromSection: "What it means for a battle to ask its question"
corroboratingDocument: "[The Game This Corpus Describes — 2026-08-07](../_input/_document/the_game_this_corpus_describes_2026_08_07.md)"
corroboratingSection: "What the opponents are; What actions the player has"
derivedFromStage1: "none — not a Stage-1 candidate; this derivation is not a pipeline stage"
derivedFromStage2: "none — not a Stage-2 node"
derivedFromStage3: "none — not an ordered member of the Stage-3 chain"
stage3SequenceOrder: "none"
fragmentedFrom: none
collapsedFrom: none
sequenceMembership: "none — not a member of the Stage-3 OrderedIdentityChain; this identity carries no Stage 1/2/3 provenance because no staged run produced it"
declaredOn: 2026-08-09
meaningAuthored: true
meaningAuthoredOn: 2026-08-09
---

# Question inescapability

## What it IS

**Question inescapability** is the property a built battle has when **the set of orderings that win it
while never once taking the action that battle's opponent was built to ask about is empty**.

The corpus states it as a second condition standing beside solvability — "**Solvable is the floor and
not the whole of it**" — and gives its truthmaker as an emptiness: "It asks whether a particular set
is empty — the set of orderings that win while never once taking the named action — and it is met
when that set is empty and failed when any member of it exists."

Call that set the **avoidance set** of the battle. This identity is one predicate over one battle:
*the avoidance set is empty*. Everything below fixes what that sentence commits a checker to.

### The quantifier, and the claim it is not

The claim is **universal, discharged by an emptiness**: of all orderings that win, none avoids the
named action. It is **not** the existential claim that some winning ordering takes the named action.
The two are different claims and neither is a restatement of the other:

- A battle in which one winning line takes Rattle and another winning line never touches it
  **satisfies** the existential and **fails** this property. The existential is strictly weaker and
  is not what the corpus asks.
- The entailment that does hold runs one way and needs a second premise: *avoidance set empty* plus
  *at least one winning ordering exists* gives *some winning ordering takes the named action*.
  Without the second premise it gives nothing, because a battle with no winning orderings at all has
  an empty avoidance set for free.
- The reverse entailment never holds. Exhibiting a winning line that takes the named action is no
  evidence whatever for this property, because it says nothing about the lines that did not.

This is why the evidence differs in kind from solvability's. Solvability is discharged by **one
witness** — a walked winning line. This property is **refuted** by one witness and can never be
established by one; establishing it requires having looked at the whole set and found the subset
bare. A checker built on "find a line that uses the action" would be checking a different, weaker
proposition and would pass builds this property is the only thing that catches.

### What "avoids the action" means, including when the question names a pair

An ordering **avoids** a named action when the ordering contains **no occurrence** of it. The corpus
fixes the threshold at one occurrence — "never *once* taking the named action" — so an ordering that
takes the action a single time is not in the avoidance set, regardless of when it took it or of what
the occurrence achieved.

Where the question names a **pair** of actions, the corpus takes the pair together: "Where the
question is which of two actions is right, the pair is taken together and the condition is that no
winning ordering avoids **both**." So for a pair `{a, b}`:

- an ordering avoids the pair **iff it contains neither `a` nor `b`**;
- an ordering containing `a` but never `b` does **not** avoid the pair, and is therefore **not** a
  member of the avoidance set and **not** a counterexample;
- the avoidance set is the set of winning orderings that dodge the **union** of the two acts, and
  the property demands the union appear, never the intersection.

This is deliberate, not a looseness. The third opponent's question is *which of Pierce and Rot is
right*; a winning line that reaches for one of them has answered it. Reading the pair as "every
winning ordering must contain Pierce **and** Rot" would be a strictly stronger condition, and the
corpus states the weaker one in the sentence that introduces the pair case.

### The check is bounded in practice, and a positive verdict may not be stated without its bound

The corpus fixes no bound on the length of an ordering. Nothing ends a battle but a life total
reaching zero — "No turn limit ends it, taking long does not lose it" — and the opponent's sequence
returns to its beginning when exhausted. So "the orderings that win" is not handed to a checker as a
finite set, and the corpus's own procedure — "walking the orderings and writing down what came of
them, not by reasoning that it must be so" — is stated with no horizon attached to it.

Any check that actually runs therefore stops somewhere: at a bound on ordering length, on turns, on
states visited, or on time. What that bound does to the claim is not symmetric:

- **A NO is sound at any horizon.** An avoiding winner found inside the horizon is an avoiding
  winner, full stop; enlarging the horizon cannot unmake it. Failure needs no bound stated.
- **A YES is sound only relative to its horizon.** What a bounded walk establishes is *no winning
  ordering within horizon H avoids the named action* — a strictly weaker proposition than the
  property. An unqualified YES asserts something the walk did not reach.

So the positive verdict of this property **carries its horizon or is not made**. A record reading
"passes" with no bound beside it is not a weaker record of this property; it is a claim the walk did
not support. Whether the underlying question is nonetheless decidable — by an argument over reachable
states rather than an enumeration of orderings — is a question about method, and the corpus settles
nothing about it; this file therefore neither asserts nor forecloses it, and states only that the
bound must travel with the verdict a walk produced.

### What makes it come back NO on inspection

The property is inspectable and can come back **no**. It comes back no on exactly one thing: the
exhibition of **one ordering that both wins and avoids** — for a pair, avoids both. One such ordering
is the whole refutation; nothing weighs against it, no count of complying orderings offsets it, and
the corpus names the archetype outright: "The cheapest action beating every opponent faster than any
considered line is exactly the shape this failure takes."

What does **not** make it come back no:

- a line that avoids the named action and **loses** — non-winning orderings are outside the set;
- the battle being easy, short, or won on the first attempt, absent such a line;
- the player never in fact taking the action in some played run — this quantifies over orderings that
  were never played, not over play that happened;
- one action being stronger or cheaper than another. "This is a binary check and not a tuning pass",
  and it compares no action's output against another's.

The failure is invisible from inside the game, and that invisibility is part of what the property is
for: a battle failing it "is not experienced as broken. It is experienced as easy… the player who
wins that way is not told that they answered nothing." Where the two conditions cannot both be met,
the corpus fixes the repair address and forbids one: correct "the opponent — its order, the values it
walks, or how much it can take", never the six actions, "because all three battles are answered with
the same six and changing one to fix one battle changes the other two."

### A YES here is not a verdict on the battle

An unsolvable battle satisfies this property **vacuously**: no ordering wins, so no ordering wins
while avoiding, so the avoidance set is empty. That is a true YES of this property and a worthless
signal about the build. This identity does not contain solvability and must not be authored as
though it did — "a second condition stands **beside** solvability", and the two "pull in opposite
directions and that is why both are kept". A build is judged by both in the band between; this file
owns one of them.

## What it is NOT

- **Not solvability, and not a clause of it.** Solvability is existential over the same set of
  orderings and is discharged by exhibiting one winning line; this is universal over that set and
  cannot be. They are independent in both directions — a battle can be solvable and fail this (the
  corpus names that build), and a battle can satisfy this while failing solvability (vacuously). Two
  clauses of one meaning do not come apart like that. Their failures present as opposites, too: an
  unsolvable battle reads as **too hard**, a battle failing this reads as **too easy**.
- **Not `BATTLE`.** `BATTLE` is the closed unit — "it starts when two sides face each other, ends
  when one side can no longer act" — and its entities are "an opening state, the sequence of interior
  spans, and the end that closed it": the record of a battle that was *played*. This is a property
  predicated *of* a battle, and it quantifies over orderings that will never be played. A subject is
  not its predicate, and `BATTLE`'s file carries no winnability claim to be extended.
- **Not `WIN_CONDITION`.** That identity is "the terminator: fixed when the contest opens and settled
  at its close", a predicate over one quantity in one played settlement. This is settled by the maker
  before the first play and reads no quantity. `WIN_CONDITION` is what makes the phrase *winning
  ordering* well-formed, so this **depends on** it — a dependency, never an identity.
- **Not the second question the corpus refuses.** The corpus refuses a score because "a score would
  put a second question under the first and would make the six actions comparable by efficiency when
  they are meant to be comparable only by fit". This survives that refusal: it is binary rather than
  graded, compares nothing against anything, never reaches the player, and is answered by the maker
  about the build rather than accumulated under the player's question during play.
- **Not `OPPONENT_ORDER`.** That identity is *independence* — "the sequence is a property of the
  opponent, not a response to the player" — and its entities are "an ordered list of acts and a
  cursor". The sequence is the material adjusted when this property fails; this is the verdict the
  adjustment aims at, and its truth also depends on the six actions, on capacity, on the fixed
  resolution order, on guard's expiry and on both life totals. The corpus's own repair set reaches
  past the order to "how much it can take", which `OPPONENT_ORDER` does not hold.
- **Not `NO_DRAWING_POINT`.** Determinism — "the same state, entered with the same choices, always
  produces the same result" — is what makes a walked ordering's result stable and so makes this
  property *checkable once and settled permanently*. It is silent on which orderings win and on which
  acts they contain. This rests on it; resting on is a dependency edge.
- **Not `PLAYTHROUGH`.** The run's arrangement "so that the number of the six actions being asked
  about grows" presupposes a per-battle answer to *which actions are being asked about*, and
  supplying that answer is this. `PLAYTHROUGH` consumes this property; nothing runs the other way.
- **Not `CANCELLATION`, `GUARD`, `HARM`, `LIFE`, `CAPACITY`, `RESOLUTION_ORDER` or any other interior
  rule.** Those are the vocabulary an ordering is composed in; this quantifies over the orderings
  composed from them. `CANCELLATION` is the nearest — the wind-up opponent's question is when Rattle
  is used, and cancellation is what Rattle does — but it is a fact about one act's effect and holds
  equally in a battle no ordering of which ever needs it.
- **Not a statement about a played run, and not player-facing.** Nothing here is read, shown or
  reported to anyone playing; its defining failure is precisely that the player *is not told*.
- **Not a claim that the named occurrence did any work.** See the unsettled matters below: the corpus
  states the condition at occurrence grain, and this file holds to what it states.

## Identity / entity boundary

The identity is the standing property — one meaning, one owner file, this one. It is maker-facing and
pre-ship, and because nothing in a battle can come out differently on a later run it is settled once
and stays settled.

Its entities are **one per built battle under check**, and each carries:

- the battle: its opening state and the rules in force;
- the **named act, or the named pair**, that battle's opponent was built to ask about;
- the **horizon** the walk was bounded by;
- the walked record — the orderings walked and what came of each, "written down with the resulting
  life totals at each step", not reasoned about and judged plausible;
- the finding on the avoidance set: **empty within that horizon**, or a **named witness** ordering
  that won while avoiding;
- the verdict, carrying its horizon when it is a YES.

No standing identity's entity set indexes that grain. `BATTLE`'s entities are played instances,
`WIN_CONDITION`'s are settlements, `PLAYTHROUGH`'s are ordered triples of contest instances,
`OPPONENT_ORDER`'s are sequences with a cursor, `NO_DRAWING_POINT`'s are state-transition traces.
None of them can hold a fact about orderings that were never played. Entities live wherever the
maker's pre-ship record is kept; the property lives here.

## What the corpus leaves unsettled

Recorded as gaps rather than filled, because filling them here would be invention and a checker built
against an invented clause would enforce something the corpus never said.

1. **No horizon is named.** The corpus bounds nothing — not ordering length, not turns, not the
   walk — and gives no rule for choosing a horizon or for judging one sufficient. This file fixes
   only that a YES must carry whatever horizon produced it.
2. **How the named act is fixed for a battle in general.** The design document stipulates one per
   opponent for exactly three opponents — Hold, Rattle, and the Pierce/Rot pair. There is no rule
   anywhere in the corpus for deriving the named act of an arbitrary battle from its rules. It is an
   **input** to this check, authored by the maker, not computed by it.
3. **Occurrence grain versus load-bearing grain.** The truthmaker sentence says "never *once* taking
   the named action", which makes bare occurrence sufficient to leave the avoidance set. The
   surrounding prose speaks of "an action that turned out never to be needed", which is a stronger
   notion. Whether a winning line carrying an idle occurrence of the named action would survive that
   occurrence's removal — and so put a genuine member into the avoidance set anyway — is a question
   about the rules, and the corpus does not settle it. No "and the occurrence did work" clause is
   added here.
4. **Whether a battle may carry more than one question.** The corpus gives each opponent "one
   question", with the pair as the one compound form. It does not say whether a battle may be built
   to ask about two independent acts, nor how the condition would compose if it were. The run's
   "the number of the six actions being asked about grows" is not read here as licensing that.
5. **The grain of "an ordering".** A turn holds up to three acts, and the corpus's worked record is
   grouped by turn — "turn 1 this action, turn 2 these two, turn 3 this". Whether two lines differing
   only in the sequence of acts *within* one turn count as one ordering or two is not stated, and it
   changes what an enumeration enumerates.

## Standing against the registry

Adjudicated by the recognition against the twenty-four identities standing at that moment, and not
re-litigated here. Its verdict, carried unchanged: no standing identity carries this meaning, and
this meaning displaces none — it consumes `WIN_CONDITION`, `NO_DRAWING_POINT` and the interior rules,
and is consumed by `PLAYTHROUGH`.

Re-checked at authoring time against the registry **as it now stands, twenty-six others**. Two files
have appeared since the recognition read the directory — `EXPLANATION_PLACE` and `PLAYER_FACING_NAME`,
both declaration-only siblings of this same 2026-08-09 cycle. Both were read. Both stand in the
display and naming lane, on the § *What this game looks like* amendments: one is where the band's
missing explanation is given, the other is the condition on a designation the player meets in place
of a name. Neither carries a claim about winning orderings, and this carries no claim about what is
explained or what anything is called. No contact in either direction, and the name
`QUESTION_INESCAPABILITY` remains the only one at this destination path.

## Creation check

- **One concept per file.** One predicate over one battle: the avoidance set is empty. Its bound-and-
  verdict discipline and its pair rule are internal to that one predicate, not second concepts —
  remove the emptiness claim and neither has anything left to range over.
- **Single owner.** This file. No other file in the vault declares this meaning; the reverse check
  against all twenty-six others found no territory taken.
- **Naming.** `_identity/QUESTION_INESCAPABILITY.md` — `UPPERCASE.md` at the conventional path,
  matching the `identity:` key, `finalIdentityNAME` and `normalizedName` in the front matter.
- **Meaning separated from entity.** The sections above state the property; the boundary section
  states where its per-battle records live and names the grain no standing entity set indexes. No
  instance is realized here.

Accepted.

## Provenance

This identity is an **incremental single-concept derivation**. It carries **no Stage 1/2/3 artifact
links**, because no staged run produced it and a fabricated link would be worse than none. No stage
link is claimed here, in either direction.

- Corpus (owning):
  [`what_decides_the_outcome_and_what_a_solvable_fight_means_2026_08_07.md`](../_input/_document/what_decides_the_outcome_and_what_a_solvable_fight_means_2026_08_07.md)
  — the document whose own heading reads *What Divides Winning From Losing and What a Solvable Battle
  Means* — § *What it means for a battle to ask its question*, which states the condition in bold,
  gives the pair rule, gives the emptiness truthmaker, states the binary-not-tuning clause and the
  permanence grounding, states the band between the two conditions, fixes the repair address and
  forbids correcting the six actions, and describes the failure as experienced-as-easy and invisible;
  and § *What it means for a battle to be solvable*, read only to hold the two conditions apart, and
  the sentence "Both conditions are discharged the same way: by walking the orderings and writing
  down what came of them".
- Corpus (corroborating):
  [`the_game_this_corpus_describes_2026_08_07.md`](../_input/_document/the_game_this_corpus_describes_2026_08_07.md)
  § *What the opponents are*, which names each opponent's question and so supplies the named act or
  named pair this property ranges over; and § *What actions the player has*, whose "Cut is the
  baseline and every other action is judged against it" is what makes a non-empty avoidance set a
  live state of a shipped build.
- **The § *What it means for a battle to ask its question* section was not seen by the 2026-08-08
  Stage-1 harvest**, which is why no stage link stands above. No ManualReview row claims this
  territory.
- Recognition record (out of vault, not a vault artifact):
  `demo_play_puzzle_battle_game_supporter/runs/20260809_cycle4/concept_b/recognition.md` — §1 the
  name, §2 the structural-role finding, §3 the adjudication against the twenty-four, §4 the judgment
  `carries a structural role`.

## Binding declaration

Declared before launch, per `invocation_read_write_scope_binding_contract`.

- **Consumed read set.**
  - `…\concept_to_skill_skill\_members\_skill\identity_authoring_skill\SKILL.md` and the edge caller
    `…\edges\sync_edge_declaration_to_identity_meaning_invocation_skill\SKILL.md`
  - this file in its finalized declaration state, confirmed at its conventional path and read fresh
    from disk before any byte was written
  - `…_supporter\runs\20260809_cycle4\concept_b\recognition.md`
  - `_input/_document/what_decides_the_outcome_and_what_a_solvable_fight_means_2026_08_07.md` and
    `_input/_document/the_game_this_corpus_describes_2026_08_07.md`
  - every file in `_identity/`, for the registry adjudication
- **Write scope.** Exactly two files: this one, and one appended entry in the run's `chain.md`.
- **Landing surfaces.**
  - `C:\Users\jung\Desktop\demo_play_puzzle_battle_game\_identity\QUESTION_INESCAPABILITY.md`
  - `C:\Users\jung\Desktop\demo_play_puzzle_battle_game_supporter\runs\20260809_cycle4\concept_b\chain.md`
- **Nothing else was touched.** No `_goal`, `_task`, `_knowledge`, `_method`, `_skill`, `_artifact` or
  `_validation` file was created or edited, and no game code was changed.

## Chain position

→ definesGoal — [question_inescapability_goal](../_goal/question_inescapability_goal.md)

The target does not stand yet. It is minted by the next stage of this same run, which owns that file;
this pointer is the seat that stage fills, and nothing here claims the file already exists.
