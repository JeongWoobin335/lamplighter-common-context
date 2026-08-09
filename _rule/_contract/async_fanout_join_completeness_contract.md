## Binding

MUST fix the run identity - the bound runRoot and its run record - and the exact declared member identity set before the run begins, admitting results only against that fixed binding, never against a set inferred from what arrived.
MUST gate the join on THIS run's own FINALIZED, read-back results - dispatch independently, wait for all declared members, then combine.
MUST verify every declared member is accounted for before combining - the declared membership is the expected set the join checks against.
MUST treat a repeated attempt as a NEW run, never a second result inside the same run.
MUST admit at the join exactly ONE finalized result per declared member, from the run it is joining.
STOP the join when any declared member's result is missing, failed, from another run, or fails admission against its pre-fixed form.
STOP on an EXTRA result whose identity matches no declared member - the joined result identity-set must EQUAL the declared member set, an id match, never a bare count.
STOP when more than one finalized result stands for the same declared member in the run being joined - the join never picks between duplicates.
