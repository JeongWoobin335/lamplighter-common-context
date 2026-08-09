## Binding

MUST resume by reading the run record, then, for EVERY pending step, every verified finalized file that step depends on - on a serial line the last verified finalized file, at a pending join the last verified finalized file of every feeding branch, across parallel branches each pending step's own feeding files - then each pending step's own inputs, and continue only if all required input links still exist.
  why -> results that are resumed must be reconstructable from durable evidence, so this traceable-execution why applies to every resumption of a stopped run from its persisted record and finalized files
MUST NOT restart from memory - the resume frontier is the applicable set of last verified finalized files for the pending step or steps, never remembered conversation state.
  why -> results that are resumed must be reconstructable from durable evidence, so this traceable-execution why applies to every resumption of a stopped run from its persisted record and finalized files
STOP when a source entity this run consumed no longer matches the durable content reference this run recorded when consuming it - a recorded content hash or a byte-faithful snapshot, content compared against content - stop and ask whether to recompute from the earliest affected step or branch instead of resuming onto stale ground.
  why -> results that are resumed must be reconstructable from durable evidence, so this traceable-execution why applies to every resumption of a stopped run from its persisted record and finalized files
STOP when no consumption-time durable content reference exists for a consumed source or the comparison cannot complete - a modification time or any other mutable metadata can signal that change may have occurred but can never establish unchanged, and absent content-bound evidence is never read as unchanged; stop and ask on the same terms as a shown change.
  why -> results that are resumed must be reconstructable from durable evidence, so this traceable-execution why applies to every resumption of a stopped run from its persisted record and finalized files
MUST treat a run that cannot be resumed on these terms as ended - any further attempt is a NEW run with its own run identity and record, never a continuation of the stopped one.
  why -> results that are resumed must be reconstructable from durable evidence, so this traceable-execution why applies to every resumption of a stopped run from its persisted record and finalized files
contract: durable_run_state_resumption_contract
