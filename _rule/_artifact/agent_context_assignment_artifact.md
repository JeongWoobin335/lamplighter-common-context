## Binding

MUST default to agent-per-step - each step carried by a FRESH agent context of its own, never an agent reused from any other step, the next step a new agent reading from disk - choosing it only where every dependent step can continue from finalized artifacts alone - required state completely externalized and verified.
  why -> agent assignment exposes its own source of untracked error, so this traceable-execution why applies to every run whose steps are assigned to owning contexts before execution under a declared execution policy
MUST NOT choose agent-per-run except where essential accumulated state cannot be completely externalized and is genuinely required - never a speed or convenience choice.
  why -> agent assignment exposes its own source of untracked error, so this traceable-execution why applies to every run whose steps are assigned to owning contexts before execution under a declared execution policy
MUST NOT equate the context assignment with the execution flow or with a step's execution way - the three axes stay distinct judgments.
  why -> agent assignment exposes its own source of untracked error, so this traceable-execution why applies to every run whose steps are assigned to owning contexts before execution under a declared execution policy
MUST inform the assignment judgment with dependency structure and state-transfer requirements - independent work may fan out, and a serial data-dependency stays within one context unless every crossed edge carries a complete pre-fixed payload contract and an enforced finalize-read-admit sync handoff guarantee with the required accumulated state completely externalized and verified; where that completeness cannot be shown, the chain is not split.
  why -> agent assignment exposes its own source of untracked error, so this traceable-execution why applies to every run whose steps are assigned to owning contexts before execution under a declared execution policy
MUST express a run whose parts genuinely need different assignments as nested sub-executions, each nested scope declaring exactly one of the two assignments for its own extent - never a third assignment mode.
  why -> agent assignment exposes its own source of untracked error, so this traceable-execution why applies to every run whose steps are assigned to owning contexts before execution under a declared execution policy
MUST settle each step's owning context before execution and write the declared policy and each step's planned owner - directly, or by derivation from a declared run-level assignment - into the run's declared plan before the first step runs.
  why -> agent assignment exposes its own source of untracked error, so this traceable-execution why applies to every run whose steps are assigned to owning contexts before execution under a declared execution policy
MUST NOT present the declared policy or a planned owner as evidence of actual execution - who executed is observed at the run record's observed seat.
  why -> agent assignment exposes its own source of untracked error, so this traceable-execution why applies to every run whose steps are assigned to owning contexts before execution under a declared execution policy
MUST treat a run carried whole in one single owning context as a complete context assignment - the declared single context IS the assignment for every member, each step's planned owner DERIVING from that run-level declaration with no separate per-member authoring owed.
  why -> agent assignment exposes its own source of untracked error, so this traceable-execution why applies to every run whose steps are assigned to owning contexts before execution under a declared execution policy
STOP when neither assignment can be justified before execution - the execution design is incomplete.
  why -> agent assignment exposes its own source of untracked error, so this traceable-execution why applies to every run whose steps are assigned to owning contexts before execution under a declared execution policy
contract: agent_context_assignment_contract
