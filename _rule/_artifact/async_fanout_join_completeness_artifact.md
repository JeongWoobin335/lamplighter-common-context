## Binding

MUST fix the run identity - the bound runRoot and its run record - and the exact declared member identity set before the run begins, admitting results only against that fixed binding, never against a set inferred from what arrived.
  why -> omitted parallel work can look like a complete result, so this traceable-execution why applies to every join that combines independently dispatched parallel results into one outcome
MUST gate the join on THIS run's own FINALIZED, read-back results - dispatch independently, wait for all declared members, then combine.
  why -> omitted parallel work can look like a complete result, so this traceable-execution why applies to every join that combines independently dispatched parallel results into one outcome
MUST verify every declared member is accounted for before combining - the declared membership is the expected set the join checks against.
  why -> omitted parallel work can look like a complete result, so this traceable-execution why applies to every join that combines independently dispatched parallel results into one outcome
MUST treat a repeated attempt as a NEW run, never a second result inside the same run.
  why -> omitted parallel work can look like a complete result, so this traceable-execution why applies to every join that combines independently dispatched parallel results into one outcome
MUST admit at the join exactly ONE finalized result per declared member, from the run it is joining.
  why -> omitted parallel work can look like a complete result, so this traceable-execution why applies to every join that combines independently dispatched parallel results into one outcome
STOP the join when any declared member's result is missing, failed, from another run, or fails admission against its pre-fixed form.
  why -> omitted parallel work can look like a complete result, so this traceable-execution why applies to every join that combines independently dispatched parallel results into one outcome
STOP on an EXTRA result whose identity matches no declared member - the joined result identity-set must EQUAL the declared member set, an id match, never a bare count.
  why -> omitted parallel work can look like a complete result, so this traceable-execution why applies to every join that combines independently dispatched parallel results into one outcome
STOP when more than one finalized result stands for the same declared member in the run being joined - the join never picks between duplicates.
  why -> omitted parallel work can look like a complete result, so this traceable-execution why applies to every join that combines independently dispatched parallel results into one outcome
contract: async_fanout_join_completeness_contract
