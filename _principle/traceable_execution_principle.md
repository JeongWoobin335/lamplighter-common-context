---
name: traceable_execution_principle
description: "Standing root workspace principle: the purpose of execution discipline in this workspace is to minimize untracked errors, not to optimize speed or agent count -- execution is trustworthy only to the extent that a later reader can reconstruct from durable evidence how a result was reached and where context-held state, dependency crossings, judgment, and mechanical execution shaped it; agent assignment, execution flow, and step behavior expose different sources of this risk, and collapsing them obscures where an error entered. Hidden state can disappear at a context boundary or silently propagate within a continuing context, omitted parallel work can look like a complete result, and judgment presented as deterministic execution can look verified when it is not. Traceability does not prove correctness; it preserves the evidence needed for later verification, recovery, and responsibility attribution. This why orients workspace executions whose results are relied upon, resumed, composed, or passed onward -- atomic and composite skill runs, agent and context assignment, serial and parallel orchestration, judgment-bearing reasoning, machine-executed scripts, and dependent handoffs between steps -- and rules and contracts governing those activities may cite it as their justification. Root: no upstream workspace principle, rule, or contract sits above it; its content is a settled human decision by the workspace designer, finalized on 2026-07-21."
---

# Traceable Execution

The purpose of execution discipline in this workspace is to minimize untracked errors, not to optimize speed or agent count. Execution is trustworthy only to the extent that a later reader can reconstruct from durable evidence how a result was reached and where context-held state, dependency crossings, judgment, and mechanical execution shaped it. This is a standing `PRINCIPLE`: a persistent, workspace-level *why* that orients how execution in this workspace is shaped. It guides and justifies; it does not bind like a `RULE` and prescribes no procedure like a `METHOD`.

## Principle Meaning

The purpose of execution discipline in this workspace is to minimize untracked errors, not to optimize speed or agent count.

Execution is trustworthy only to the extent that a later reader can reconstruct from durable evidence how a result was reached and where `CONTEXT`-held state, dependency crossings, judgment, and mechanical execution shaped it. `AGENT` assignment, execution flow, and step behavior expose different sources of this risk; collapsing them obscures where an error entered.

Hidden state can disappear at a context boundary or silently propagate within a continuing context. Omitted parallel work can look like a complete result, and judgment presented as deterministic execution can look verified when it is not.

Traceability does not prove correctness. It preserves the evidence needed for later verification, recovery, and responsibility attribution.

## Applicability

This principle orients workspace executions whose results are relied upon, resumed, composed, or passed onward, including atomic and composite skill runs, agent and context assignment, serial and parallel orchestration, judgment-bearing `REASONING`, machine-executed `SCRIPT`, and dependent `HANDOFF` between steps. Rules and contracts governing those activities may cite this why as their justification.

## Provenance

The authoritative content of this principle is carried from outside the authoring act itself: it is a settled human decision by the workspace designer, finalized on 2026-07-21. External AI review informed the settlement; the authority is the human decision alone. Being *root* means no upstream workspace principle, rule, or contract sits above it; it does not mean it has no source.
