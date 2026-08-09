# Goal — no verdict stands on an unshown carrier, and the failure stands where the verdict would have

*Derived by reading [`_identity/CARRIER_CURRENCY.md`](../_identity/CARRIER_CURRENCY.md).*

## What the identity aims at

Two aims that only work together:

- **A walked check's verdict is admitted only with a showing performed at walk time.** Not that the
  carrier be well built, nor that it be believed current, nor that it have been current when it was
  written — that last is precisely the case the identity exists for. The aim is that for each walk
  actually run there was a **separate act, at the moment the walk ran**, by which the thing walked
  was shown to still hold everything the battle holds, and that a verdict reached without one is not
  a weaker verdict but no verdict. The aim has to be pitched at an act rather than at a property
  because the property is unreportable from inside: "the carrier keeps every field it knows about and
  simply has no opinion about the new one", so a carrier able to raise the alarm would not be the
  carrier that fails. Nothing in the instrument can tell you, so something outside it has to look,
  and it has to look then.

- **Where the showing is absent, impossible, or comes back diverged, the check fails in the seat the
  result would have occupied.** The failure is not a caveat, a warning, a flag, or a pass with a
  note — it is a **failure**, and it stands **in the same place the verdict would have stood**. A
  stop written to a log, an exit code, a comment, or a line beside the ledger does not discharge this;
  the placement is part of what is aimed at, not advice about how to report it. The identity gives the
  reason in the corpus's own words: a check that goes quiet exactly when it has stopped being a check
  is the one failure the maker cannot notice.

Together they aim at a maker's pre-ship record in which **a complete-looking ledger can never pass for
a check** — where the answer's own seat either holds a verdict backed by a showing made at walk time,
or holds the loud fact that it does not.

The second aim is what makes the first inspectable, and here that dependence is unusually hard. For
most properties the artefact is evidence. Not this one: the walk over a fallen-behind carrier "still
finishes and still prints a full record. Nothing about the record looks short", and it produces
"the artefact whose whole purpose was to prove that the walking happened". So the walked record — the
thing the corpus elsewhere calls the only thing separating a hard battle from an unsolvable one — is
**identical on both sides of this condition** and is therefore no evidence for it at all. There is no
reading of the output that recovers the fact. That is why the showing must be a separate act, and why
its absence must be made visible at the one place a reader is guaranteed to look.

This goal keeps the right to come back **no**, and the identity fixes exactly when it does: no showing
was performed at walk time (including one performed when the carrier was written and not since); a
showing was performed and a divergence was found, named — which piece of state the battle holds and
the carrier does not; the showing cannot be performed at all; or the failure was recorded anywhere
other than the result's seat.

It equally fixes what does **not** make it come back no, and each of these is a way the goal could be
argued away:

- **The record looking complete.** It always does.
- **The walk being deterministic and reproducible.** The recorded near-miss was both. Reproducibility
  reproduced the nonsense.
- **The carrier having been correct when it was written.** That is the case this aims at.
- **The verdict being a NO.** A NO over an unshown carrier is worth nothing, and it is the most
  dangerous outcome, not the safest — a NO on winnability turns the inescapability check into a
  vacuous YES on every battle.
- **The engine happening to make the omission harmless.** Safe-by-accident is not shown-current.

## Why this and not something wider

The goal owns **the instrument of one walk, and the standing of the verdict that walk produced**. It
may not widen into:

- **the general fact that a model can fall behind what it models** — the identity's first and flattest
  exclusion, and the one this goal is most likely to be misread as. This aims at no technique and
  prefers none: not cloning, mocking, fixtures, test doubles, serializers, caches, schema migration or
  denormalized views. Delete this game and the general truth survives; the three clauses aimed at here
  — currency as a **condition of the verdict**, owed **at walk time**, its failure printed **in the
  result's seat** — do not. A step derived from this goal that begins recommending a cloning strategy
  has widened past it;
- **`QUESTION_INESCAPABILITY`** — this stands **outside** that identity as a precondition on its
  verdicts, never as a clause of it. Its horizon qualifies only its YES, and it says in its own bytes
  "A NO is sound at any horizon"; this voids both verdicts and the NO hardest. A condition that
  invalidates verdicts the owning identity declares unconditionally sound cannot be folded into it.
  Dependency, in one direction only;
- **`NO_DRAWING_POINT`** — determinism is about **the map**; this is about whether the thing walked
  **is** the map. This goal **rests on** that one: because confirming a check once settles it
  permanently, nothing ever looks again and a stale carrier's verdict is never disturbed. Resting on
  is a dependency edge, not a merger;
- **`BATTLE`** — the subject the carrier fails to keep up with, whose instances are played. A walk is
  not a play;
- **solvability, and the maker duty** — solvability has **no identity in this registry**, and the
  candidate stands unresolved at `_artifact/stage2_identity_fragmentation_artifact.md`
  § ManualReviewSet row 3, `S2-solvable_battle`. This goal aims at nothing that would settle that row
  in any direction, and makes no claim about what solvability is. It binds solvability's walk exactly
  as it binds the other, and it does so without saying what solvability's walk is checking;
- **the walked record itself** (`S2-winning_ordering`, row 6) — that is the walk's **content**. This
  is its **substrate**, and the record's silence about the substrate is the whole reason the record
  proves nothing;
- **the interior rules** — `GUARD`, `HARM`, `LIFE`, `CAPACITY`, `RESOLUTION_ORDER`, `TURN_BOUNDARY`
  and the rest. Note the direction of the recorded failure: a rule lane member's *arrival*
  (`GUARD`'s `guardPending`) is what made a carrier stale. Being the field that broke a carrier is not
  owning the carrier;
- **anything a player sees** — this is maker-facing and pre-ship, and its defining failure is that the
  **maker** is not told;
- **a check going silent exactly when it has stopped being a check** — the broader concept the
  recognition split off and did not elevate. The loudness clause is aimed at here because it is
  internal to *this* failure mode; the wider concept is not annexed, and this goal does not aim at it.

Nor may it narrow into:

- **completeness without the temporal clause** — aiming at "the carrier holds everything the battle
  holds" and dropping "at the moment the walk is run" would be aiming at a strictly weaker thing that
  passes exactly the case this exists for. The refused runner-up name `CARRIER_COMPLETENESS` marks
  that same line;
- **parity or equality** — the aim is containment shown in one direction. A carrier is not made
  defective here by holding something extra;
- **one of the two checks** — "Both checks are discharged by walking." A goal aimed at solvability's
  walk alone would leave the vault's one recorded instance of the failure, which happened in the
  inescapability walk, outside its own governing aim;
- **a caveat, a warning, or a weaker pass** — there is no state aimed at in which a check ran, could
  not show its carrier, and still returned a verdict;
- **recording the failure somewhere** — placement is part of the aim. A stop everywhere but the
  result's seat is the failure mode, not a lesser satisfaction of it;
- **a preference among ways of building a carrier** — the corpus fixes that a showing is owed and
  when, and fixes no procedure. This goal inherits that silence rather than resolving it.

## What this goal does not aim at, because the corpus states too little

Recorded so the task step derives rather than invents. The identity records six matters the corpus
leaves unsettled and two adjacencies it cannot discharge; **this goal settles none of the eight**. On
each of these the identity asserts nothing, so this goal aims at nothing.

1. **What counts as a showing.** The corpus fixes that the carrier must be shown and fixes *when*. It
   states no procedure, no evidence standard, no test that would constitute a showing, and does not
   say who may perform one. Specifically open: the vault's own cycle-4 repair — a generic recursive
   clone — *prevents* one divergence, and whether prevention **is** the showing the corpus demands, or
   whether a showing must be an act producing a result at walk time, is settled nowhere and is not
   settled here.
2. **What "everything the battle holds" ranges over.** No enumeration of the battle's state exists in
   the corpus. Without a closed list there is no set for "still holds everything" to be checked
   against. No list is manufactured by this goal.
3. **Whether a carrier holding more than the battle is defective.** Containment is stated; surplus is
   not addressed. Not decided.
4. **Whether a derived index is a carrier.** A memo key is not the object a walk steps over; it is
   what decides whether the walk revisits a state. Whether "something that carries the battle's state
   for it" reaches a derived key is unstated, and it decides whether the still-live `key()` omission
   falls inside this condition or beside it. Left open: guessing would either capture a debt this
   chain may not own or excuse one it may.
5. **What "loudly" requires beyond placement.** The seat is fixed and is aimed at above. Beyond the
   seat the corpus says only "loudly" — no form, no wording, no channel, no exit code. Nothing further
   is aimed at.
6. **Whether a showing at walk start covers the whole walk.** "At the moment the walk is run" reads
   naturally as one moment, and the recorded walk ran 4,100,625 orderings, which is not a moment.
   Whether the showing is owed at the start, at both ends, or throughout is unstated.

And two adjacencies, carried in the same condition the identity carries them in:

7. **The boundary owed against a maker-duty identity, should one be minted from `S2-solvable_battle`.**
   The adjacency is real and close and is owed **in both directions**; it cannot be written from one
   side while the neighbour does not exist, and writing it now would be invention. Nothing derived
   from this goal may foreclose that row's settlement in any direction.
8. **The boundary against `CLAUSE_SUPERSESSION`, provisional in one direction.** That concept is at
   declaration stage with no meaning fixed, so it was adjudicated against its declared subject rather
   than against a meaning. Whoever fixes that meaning should check this boundary rather than assume
   it; this goal does not fix it in advance.

These are not holes in the goal. What it aims at is fully determined without them: a showing, made at
walk time, whose absence or failure occupies the result's seat. They are **bounds on what anything
derived from this goal may fix.** A task under this goal may require that a showing be performed at
walk time and that its result be recorded with any divergence named; it may not specify what
constitutes a showing, nor supply the enumeration of the battle's state that "everything" would range
over, nor rule on surplus, nor decide whether a derived index is a carrier, nor prescribe the form or
channel of the loud stop beyond its seat, nor fix whether one showing spans a whole walk. Where a
derived stage needs one of these to proceed, the honest move is to record it as unrun or unsettled —
never to close it with a plausible clause, because a checker built against an invented clause enforces
something the corpus never said.

## Chain position

← definesGoal — [CARRIER_CURRENCY](../_identity/CARRIER_CURRENCY.md)
→ requiresTask — [carrier_currency_task](../_task/carrier_currency_task.md)

That forward pointer names the destination the **task** step of this run derives. The file is **not on
disk at the time this goal was written** — `_task/carrier_currency_task.md` is absent from the `_task/`
listing — and this step did not create it. Writing it belongs to the next step, not to this one.
