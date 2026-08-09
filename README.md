# Common Context Structure (CCS)

**The standard folder structure of a knowledge vault that stores the derivation chain from a concept (Identity) to an executable skill (Skill) as a file-link graph.**

Every concept is completed into an executable skill through a five-stage derivation chain, and each stage is recorded as exactly one markdown file with explicit links. A skill is never a file written from someone's head — it is the **terminus of a chain**.

```
Identity ──definesGoal──▶ Goal ──requiresTask──▶ Task ──requiresKnowledge──▶ Knowledge ──appliedThrough──▶ Method ──developsSkill──▶ Skill
(concept)                 (goal)                 (task)                      (knowledge)                   (method)                   (skill)
```

---

## Conceptual Foundation — the Knowledge–Action Chain (KAC)

This repository is the **concrete implementation** of the concepts defined in
**[The Knowledge–Action Chain (KAC)](https://github.com/sopia19910/Knowledge-Action-Chain)** — an AX execution
ontology along which validated knowledge is derived into a Skill, compiled into an executable Runtime, and
verified through action, outcome, review, and feedback:

```
KAC = ⟨ KC_ext, SDC, R, A, P, Ω, V, F, DC_D(t+1) ⟩
```

In KAC terms, **CCS (Common Context Structure) is the common operating grammar every domain context must
follow** — the root precondition of the whole chain (`DC_D = Instantiate(CCS, D)`). This folder structure is
that grammar made physical. Each KAC element maps onto a concrete part of this structure:

| KAC concept | Realized here as |
|---|---|
| **SDC** — Skill Derivation Chain (`Identity → Goal → Task → Knowledge → Method → Skill`) | The five chain folders `_identity/ _goal/ _task/ _knowledge/ _method/` terminating in `_skill/` — one file per stage, linked both ways |
| **Skill** — a derived capability requirement, not yet execution | `_skill/<name>_skill/SKILL.md` — the canonical, chain-grounded skill definition |
| **SkillRuntime** — the execution contract that makes a Skill invocable | The deployed callable package produced through the six `_deploy/` stages and landed in the runtime skills registry (entry `SKILL.md` + `_members/`, self-contained, zero dangling links) |
| **ValidKAC** — segment-by-segment validity gates | `_deploy/_verification/` three-gate AND verdict (masked-byte-identity / package-resolution / registry-callability → PROVEN, land only on PROVEN) — the deployment-side realization of "each segment must be verified" |
| **Trace / Record** — execution must leave standing records | `_entity/` (the full authoring audit trail of every composite) + `_deploy/_record/` (vault-independent deployment records) |
| **KC_ext → SDC entry** — validated knowledge enters the chain | The `_input` document corpus consumed by the identity pipeline, which extracts identity candidates and derives their chains |
| **ActionEvent / OutputObject / OutcomeObject / Review / Feedback / Context Update** | Run-time objects: they occur when deployed skills execute against a **domain context** (`DC_D`), landing under that domain's own runRoot — never inside this canonical structure |

> *A knowledge chain is a path of knowledge; a knowledge–action chain is the path along which knowledge is
> verified through action.* This structure holds the knowledge-side of that path in verifiable, file-linked
> form — so that what executes downstream (Runtime, Action, Outcome) always traces back to why it exists.

---

## Folder Structure

```
Common Context Structure\
│
│  ◆ Chain entry (what the structure consumes to begin)
├── _input\
│   └── _document\    Supplied readable documents — the corpus        <name>.md
│                     the identity pipeline consumes.
│
│  ◆ Derivation chain (one file per concept in each folder)
├── _identity\        Concept definitions — the root of everything.   <UPPERCASE_CONCEPT>.md
├── _goal\            Chain stage 1: goal.                            <concept>_goal.md
├── _task\            Chain stage 2: task.                            <concept>_task.md
├── _knowledge\       Chain stage 3: knowledge (criteria).            <concept>_knowledge.md
├── _method\          Chain stage 4: method (procedure).              <concept>_method.md
├── _skill\           Chain terminus: canonical skills.               <name>_skill\SKILL.md
│                     └─ composites also carry edges\<edge>_invocation_skill\SKILL.md
│                        and, per settled kind, boundaries\ producers\ internals\
│
│  ◆ Governance layer (why-level direction, and the binding conditions derived from it)
├── _principle\       Standing workspace principles -- the deepest
│                     justifying layer, reused by many rules.        <name>_principle.md
├── _rule\            The rule-authoring pipeline's stage outputs,
│   │                 five seats keyed by one rule <topic>:
│   ├── _principle\      1. justification (cites a standing one)  <topic>_principle.md
│   ├── _contract\       2. the binding condition itself          <topic>_contract.md
│   ├── _artifact\       3. the injectable block                  <topic>_artifact.md
│   ├── _validation\     4. the judgment (one canonical verdict)  <topic>_validation.md
│   └── _record\         5. the rule's lifecycle ledger           <topic>_record.md
│
│  ◆ Composite authoring records (the bundling route's per-stage outputs) + governance-tail outputs
├── _entity\
│   ├── _suite\          1. member grouping                <name>_suite.md
│   ├── _edge\           2. dependency-edge identification <name>_edge.md
│   ├── _sequence\       3. execution-order composition    <name>_sequence.md
│   ├── _mode\           4. sync/parallel classification   <name>_mode.md
│   ├── _sync\           5a. synchronous guarantees        <name>_sync.md
│   ├── _async\          5b. parallel fan-out/join         <name>_async.md (fork-shaped composites only)
│   ├── _boundary\       6a. settled perimeter admission   <name>_boundary.md (only when input crosses mid-run)
│   ├── _producer\       6b. settled emitting position     <unit_name>_producer.md (unit-named, one per adapter row)
│   ├── _internal\       6c. settled interior transit      <name>_internal.md (only when an outcome is dispatched)
│   ├── _invocation\     7. generated-caller records       <name>_invocation.md (one per caller kind that fired)
│   ├── _agent\          8. context assignment             <name>_agent.md
│   ├── _workflow\       9. workflow assembly              <name>_workflow.md
│   ├── _composite\     10. sealed interface               <name>_composite.md
│   ├── _record\         authoring-run state records       <name>_authoring_run.md
│   │                        + governance lifecycle logs       <subject-key>_governance_record.md
│   │                        + per-run governance claims       <run-id>_..._claim_record.md
│   ├── _verification\   governance verdict entities       <run-id>_verification.md (one literal verdict)
│   ├── _rule\           applied-rule actuals              <bundle>_rule.md
│   └── _principle\      sealed bundle principles          <bundle>_principle.md (landed only on holds)
│
│  ◆ Deployment staging (canonical → runtime registry, 6 stages)
└── _deploy\
    ├── _closure\        1. closure confirmation           <stamp>_<skill>_closure.md
    ├── _baseline\       2. baseline snapshot (container)  …_baseline\ = runtime package + _chain\ + manifest.md
    ├── _transform\      3. transform (container)          …_transform\<skill>\ = lean registry-bound package
    ├── _verification\   4. three-gate verification        <stamp>_<skill>_account.md (PROVEN/UNPROVEN)
    ├── _landing\        5. landing fact                   <stamp>_<skill>_landing.md
    └── _record\         6. deployment record (vault-side) <stamp>_<skill>_record.md
```

---

## Role of Each Folder

### 1. Chain entry — `_input/`

What the structure **consumes to begin** — the counterpart to what it produces. An input is named at the boundary, before any internal step: it is what the chain presupposes rather than derives.

| Folder | Role | File contents |
|---|---|---|
| `_input/_document/` | The supplied readable-document corpus. The identity pipeline reads it to extract identity candidates, which then enter the derivation chain at `_identity/` | Authored prose meant to be read by a person — distinct from a data file, a runtime record, or executable |

Nothing here is derived by this structure; everything here is handed in from outside it. The folder stands even while empty — the concept is declared (`_identity/INPUT.md`, `_identity/DOCUMENT.md`), so the seat exists before anything occupies it.

### 2. Derivation chain — `_identity` → `_goal` → `_task` → `_knowledge` → `_method`

| Folder | Role | File contents | Chain links |
|---|---|---|---|
| `_identity/` | Declares every concept in the workspace as **one concept = one file**. Every folder, chain, and skill traces back here | Meaning (what it IS / is NOT) · Boundary (fences against neighboring concepts) · Entity Home Pattern (where instances live) · Skill Derivation | `→ definesGoal` |
| `_goal/` | What the concept aims at | What this concept is trying to achieve | `← definesGoal` / `→ requiresTask` |
| `_task/` | The action the goal requires | The concrete action needed to reach the goal (stated in steps) | `← requiresTask` / `→ requiresKnowledge` |
| `_knowledge/` | The judgment criteria the task presupposes | The validity-criteria list — what counts as PASS/FAIL | `← requiresKnowledge` / `→ appliedThrough` |
| `_method/` | The procedure that applies the knowledge | Numbered procedure steps (including STOP conditions) | `← appliedThrough` / `→ developsSkill` |

### 3. Canonical skills — `_skill/`

| Kind | Location | Contents |
|---|---|---|
| Canonical skill | `_skill/<name>_skill/SKILL.md` (folder name == frontmatter `name:`) | An **atomic** skill states its own Procedure; a **composite** skill states its member/edge roster and the sealed interface (INTERFACE / HIDDEN WORKFLOW) |
| Edge callers | `_skill/<composite>_skill/edges/<edge>_invocation_skill/SKILL.md` | Own the calling behavior between composite members (atomic members stay unchanged): producer→consumer order · finalize-then-read guarantee · value-level bindings · PASS-only gates |

### 4. Governance layer — `_principle/` and `_rule/`

A **principle** justifies; a **rule** binds. The workspace keeps the two apart and derives one from the other: a rule states an enforceable condition that must hold, and it cites the standing principle that explains why the workspace is shaped that way.

| Folder | Role | File contents |
|---|---|---|
| `_principle/` | **Standing workspace principles** -- persistent, workspace-level justifications reused by many rules. The deepest layer: a principle derives from nothing else in the workspace | The direction itself: what shaping it orients and why, with no enforceable clause |
| `_rule/` | The **rule-authoring pipeline's stage-output tree**. Its five subfolders are seats where each authoring stage lands its one output file for one rule `<topic>` -- stage outputs, not storage bins | See the five seats below; every seat file is keyed by the same `<topic>` stem |

| Seat | Stage | What lands there |
|---|---|---|
| `_rule/_principle/` | 1. justification | ONE rule's justification -- cites a standing `_principle/` principle by link plus one line of applicability; never a copy of the standing principle's body |
| `_rule/_contract/` | 2. contract | The binding condition itself (MUST / MUST NOT / STOP) -- that rule's sole truth-source, and where the rule's applicability basis is fixed |
| `_rule/_artifact/` | 3. artifact | The injectable block -- the exact bytes a governance run byte-copies into a governed target as its `## Binding` section |
| `_rule/_validation/` | 4. validation | The judgment on the authored rule, carrying exactly one canonical `verdict:` line; a topic counts as settled only when its five seats stand and this verdict reads PASS |
| `_rule/_record/` | 5. record | That rule's append-only lifecycle ledger -- `AUTHORED` / `INJECTED` / `VIOLATED` / `APPROVED` / `ROLLED_BACK` events, each with an evidence pointer, order of appending being the source of truth |

**Three homes, one word.** "Principle" names three different scopes, and the boundary lines keep them apart: `_principle/` holds the **standing** principle (workspace-level, reused); `_rule/_principle/` holds **one rule's justification** (citing a standing one); `_entity/_principle/` holds a **sealed bundle's** principle (bound to that bundle, not reused). Likewise `_rule/` is the rule's own authoring pipeline, while `_entity/_rule/` records which rules were actually applied to one bundle.

**Why this one layer ships with real files.** Everywhere else this repository is a skeleton -- folders stand empty, because what fills them is a vault's own subject matter and differs from vault to vault. The governance layer is the exception: it is not subject matter but the **operating grammar itself**, the same for every context that adopts this structure. A folder name alone cannot tell an adopter what they are bound to, so `_principle/` and `_rule/` ship with their actual files while the instance folders stay empty.

One shipping adjustment, stated plainly rather than hidden: in a vault, the standing principle files link to the `_identity/` concepts they justify, bind, or fence against (PRINCIPLE, RULE, METHOD, AGENT, CONTEXT, HANDOFF, REASONING, SCRIPT). Those concept definitions belong to the instance layer and are not shipped here, so in this repository those references are carried as plain code-span text rather than as links -- the same de-linking a deployment performs when a provenance target does not travel with the package. Every link that remains in this repository resolves locally, including each rule's link to the standing principle it rests on.

### 5. Composite authoring records — `_entity/`

The per-stage outputs of the skill-bundling route **SUITE→EDGE→SEQUENCE→MODE→SYNC/ASYNC→(BOUNDARY/PRODUCER/INTERNAL settlement)→INVOCATION→AGENT→WORKFLOW→COMPOSITE**, kept in per-type subfolders. Each authored composite leaves one `<name>_<type>.md` file in each subfolder it uses — its complete audit trail. Every entity file carries the `## Links` contract (identity / producedBy / usesSkill / reads / writes / nextSkill / nextInput).

**Settled seats and their callers.** A composite's calling behaviour is never added to an atomic member; it is generated as callers of four kinds, each backed by a settled entity that is proved once and then replayed without re-judging:

| Settled seat | What it settles | Generated callers live at |
|---|---|---|
| (none — read off the edge structure) | every dependency edge, plus any parallel group and its join | `_skill/<composite>_skill/edges/` |
| `_entity/_boundary/` | what may cross the composite's perimeter mid-run, in closed `key: value` admission form, and which member each admitted value enters | `_skill/<composite>_skill/boundaries/` |
| `_entity/_producer/` | one unit's emitting position — its completed outcomes in the unit's own terms and the destination its emission is carried to, byte-faithfully | `_skill/<composite>_skill/producers/` |
| `_entity/_internal/` | interior transit — a keyed member's completed outcome partitioned into exclusive routes, each ending at another member or at an exact terminal | `_skill/<composite>_skill/internals/` |

A class that a composite does not need is declared explicitly `none`; an explicit not-required class creates no entity and no placeholder caller. Settlement decides a subject, never a run: the routes are fixed as terms, and moving control across them is the generated caller's own act.

**Governance-tail outputs.** Sealing does not end a run. The route continues through the governance tail, which projects the settled rule population into the sealed skill and every generated caller (each placement standing as a `## Binding` section, making them co-governed), then records what actually applied, renders one machine-grounded verdict, and closes the subject's lifecycle. Its standing outputs also live here:

| Folder | Role | File contents |
|---|---|---|
| `_entity/_record/` | Besides authoring-run state, the **governance lifecycle log** per governed subject (`<subject-key>_governance_record.md`, append-only OPEN/CLOSE bookends paired by run identifier) and the per-run **claim record** the verification stage authors | `state-before` / `state-after` from the closed token set `candidate_surface_ready` · `governance_projected` · `governance_verified` · `governance_finalized` — only the last permits use, deployment, or membership |
| `_entity/_verification/` | The one verdict entity per governance run | Exactly one literal verdict — `holds` · `does not hold` · `needs more` — grounded in a pinned, verdict-free machine account |
| `_entity/_rule/` | The applied-rule actuals for one bundle | Which rules were placed into which targets, with the ledger evidence pointers that prove each placement |
| `_entity/_principle/` | The sealed bundle principle | The standing principles the bundle's applied rules rest on — landed here only on a literal `holds`, and only from an already-staged, containment-proven file |

### 6. Deployment staging — `_deploy/`

The six stages that export a canonical skill to the runtime registry. **Landing (stage 5) happens only when verification (stage 4) reads PROVEN.**

| Stage | Folder | What it does |
|---|---|---|
| 1 | `_closure/` | Enumerate and confirm the skill's runtime dependency set (SKILL.md→SKILL.md) to its fixed point |
| 2 | `_baseline/` | Self-contained baseline snapshot — runtime package + derivation chain (`_chain/`) + `manifest.md`, links re-anchored |
| 3 | `_transform/` | The lean registry-bound package — runtime links kept, provenance links de-linked to plain text (zero dangling) |
| 4 | `_verification/` | Three-gate AND verdict: masked-byte-identity / package-resolution / registry-callability → PROVEN/UNPROVEN |
| 5 | `_landing/` | The minimal fact of what was copied to the registry, only on PROVEN (status CALLABLE) |
| 6 | `_record/` | The vault-side standing record of the deployment event — never placed inside the registry (vault-independent) |

---

## Design Principles

1. **No folder exists without a concept** — every folder name matches a backing `_identity/<UPPERCASE>.md` exactly. To create a folder, define the concept first.
2. **A skill is the terminus of a chain** — a skill is generated only after Identity→Goal→Task→Knowledge→Method has been built forward.
3. **Canonical and copies are separated** — this structure holds canonicals only. Executable copies leave through the six `_deploy` stages into the runtime registry, and domain run outputs land under a separate runRoot, never written back into the canonical vault.
4. **Every link is verified** — chain, member, caller, and governance links are kept at zero dangling, in a vault built on this structure and in this repository alike. Where a target does not travel with what ships (an instance-layer `_identity/` concept referenced by a shipped principle), the reference is carried as plain text instead of as a link, never as a link that cannot resolve.

## Naming Laws

- Leading `_` = **folder marker** — never used in a file name (no exceptions)
- Folder name ↔ backing `_identity/<UPPERCASE>.md` must match exactly
- Skill folders are `<name>_skill`, and the folder name == the frontmatter `name:` field
- Direct `_deploy` stage artifacts are named `<stamp>_<source_skill>_<stage>.md` (baseline/transform are container folders)

---

> This repository is the **structural skeleton** of CCS, shipped together with its governance layer (`_principle/` and `_rule/`) in full. For the full specification of the living reference implementation (102 concepts · 98 completed chains · 112 canonical skills · 15 composites · 4 deployed runs, as of 2026-07-07), see `common_context_folder_structure_0.0.2.md`.
