## Binding

MUST classify every step with exactly one status from the exhaustive vocabulary - executed as succeeded, or executed as failed (failed = reached, attempted, and failed), versus not-executed as not-reached (never attempted), or not-executed as skipped (deliberately not attempted under a declared guard condition, the skip itself recorded).
  why -> execution is trustworthy only to the extent a later reader can reconstruct how a result was reached, so this traceable-execution why applies to every run record that accounts for a declared plan's execution
MUST ground each step's status with a resolvable pointer to durable evidence under the bound run, distinct from the run record's own assertions - never asserted bare, and never grounded by the record citing itself.
  why -> execution is trustworthy only to the extent a later reader can reconstruct how a result was reached, so this traceable-execution why applies to every run record that accounts for a declared plan's execution
MUST ground an executed-as-succeeded status by evidence proving successful completion - the step's verified finalized file, its success exit account, or a log recording the completed step - a partial output proves an attempt, never a completion, and never grounds succeeded.
  why -> execution is trustworthy only to the extent a later reader can reconstruct how a result was reached, so this traceable-execution why applies to every run record that accounts for a declared plan's execution
MUST ground an executed-as-failed status by evidence proving the step was reached, attempted, AND failed - the failure log, the failing exit account, or the attempt's partial output paired with the failure that ended it.
  why -> execution is trustworthy only to the extent a later reader can reconstruct how a result was reached, so this traceable-execution why applies to every run record that accounts for a declared plan's execution
MUST ground a skipped status by its declared guard and that guard's recorded evaluation, and a not-reached status by the predecessor failure or stop that ended the attempt line.
  why -> execution is trustworthy only to the extent a later reader can reconstruct how a result was reached, so this traceable-execution why applies to every run record that accounts for a declared plan's execution
MUST judge completeness by comparing the declared step set against the observed record by step identity - an id match, never a bare count.
  why -> execution is trustworthy only to the extent a later reader can reconstruct how a result was reached, so this traceable-execution why applies to every run record that accounts for a declared plan's execution
STOP when any declared step lacks a grounded observed status, or when the declared and observed identity sets mismatch - record the absence as the result, never fill it from expectation.
  why -> execution is trustworthy only to the extent a later reader can reconstruct how a result was reached, so this traceable-execution why applies to every run record that accounts for a declared plan's execution
contract: execution_run_record_completeness_contract
