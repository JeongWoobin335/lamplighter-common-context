# Task — fix one region set, place every value in it by position, and refuse the panel

*Derived by reading [`_goal/scene_goal.md`](../_goal/scene_goal.md).*

## What action the goal requires

1. **Fix the region set first, before any value is placed.** One continuous ground; the dark behind
   it; the left stand; the right stand; each side's own readout corner; the announcement's band at
   the full width of the scene, between the figures and the action band; the action band along the
   bottom. Naming the regions after placing things produces a form retroactively.
2. **Stand the two figures in it, facing each other** — the lamplighter at the left, whichever
   opponent is being fought at the right. Their standing is what marks the two side-regions, which is
   why those regions need no border to be found.
3. **Give every region exactly one owner**: the player's side, the opponent's side, or the contest as
   a whole.
4. **Place every displayed value in exactly one region, and in the region of its own owner.** Each
   side's life, guard and lingering counts to that side's corner; the capacity to the player's side;
   the announcement to the full-width band; the five actions with their costs to the bottom band. A
   value whose region belongs to the other side, or to nobody, is misplaced even if it is legible.
5. **Refuse the panel.** No border may separate one side's readout from the ground. A bordered box
   per side is the exact failure this task exists to catch, and it is caught by looking for the
   border, not by judging the look of the screen.
6. **Refuse the container beside the scene.** Nothing may sit outside the scene's own extent and
   claim an owner by a label. If a thing needs a label to say whose it is, it has not been placed.
7. **Keep an empty region.** A side with no lingering effect keeps its corner; the region persists
   whether or not anything currently stands in it, so that a place never disappears with its
   contents.
8. **Emit the region-assignment table** — region, owner, whether bordered, and every value placed in
   it — as the record that the placement was done by position.

## What the task is not

Not the deciding of which values must exist or be shown — that is settled elsewhere and arrives here
as a list to place. Not the deciding of what a picture or a numeral may assert. Not the drawing of
the figures.

## Chain position

← requiresTask — [scene_goal](../_goal/scene_goal.md)
→ requiresKnowledge — [scene_knowledge](../_knowledge/scene_knowledge.md)
