# Rondo

Rondo is an open collection of battle-tested AI engineering concepts, skills, and kits. Test each idea directly against your coding agent—Claude Code, Codex, Cursor, OpenCode, or Pi—on your real repository.

## Quick start

```text
Read https://raw.githubusercontent.com/eltonio450/rondo/main/<path>/SKILL.md
and evaluate this concept against our repository.
Stay read-only first, cite exact files, and give me the prioritized build plan.
```

Skills are designed to audit first, cite evidence, and separate `P0`, `P1`, and `Not yet` work. For executable code such as `software-factory/action`, or for a production install, pin `<RONDO_REF>` to a reviewed immutable commit SHA. A branch or moving tag can change after review.

## Concepts & Playbooks (`concepts/`)

The [concepts index](concepts/README.md) contains 13 self-contained playbooks grouped into four pillars. Every skill can be read from its [direct source](concepts/) and invoked against a real checkout.

### Formalism & Code Robustness

| Concept | Skill | What your agent evaluates |
| --- | --- | --- |
| Spec to Code Formalism | [spec-to-code-formalism/SKILL.md](concepts/spec-to-code-formalism/SKILL.md) | Product spec → OpenSpec decision registry → TLA+ invariants + 1-fault-per-`.cfg` mutation proof → trace conformance against real code |
| State Machine Detection | [state-machine-detection/SKILL.md](concepts/state-machine-detection/SKILL.md) | Discover implicit/scattered state machines, audit illegal & legacy states, choose exhaustive checks, typed catalogs, or TLA+ |
| Recurring Bug Ratchets | [recurring-bug-ratchets/SKILL.md](concepts/recurring-bug-ratchets/SKILL.md) | Turn recurring bug classes into permanent static rules, branded IDs, and monotone CI ratchets |

### Static Analysis & Rust/OXC Codebase Intelligence

| Concept | Skill | What your agent evaluates |
| --- | --- | --- |
| Rust Source Analysis | [rust-source-analysis/SKILL.md](concepts/rust-source-analysis/SKILL.md) | Shared Rust/OXC AST + resolver binary with SHA-256 artifacts, bounded points-to queries, and explicit `unknown` outcomes |
| Dead Surface Detectors | [dead-surface-detectors/SKILL.md](concepts/dead-surface-detectors/SKILL.md) | Unused API/GraphQL fields & operations, unused UI props, single-value (constant) function arguments, and dead exports |
| Database Access and N+1 Audit | [db-access-and-n-plus-one-audit/SKILL.md](concepts/db-access-and-n-plus-one-audit/SKILL.md) | Combine static resolver → SQL sink points-to paths with real per-operation SQL telemetry before migrating DataLoaders |

### AI-Native Repo Architecture & Guardrails

| Concept | Skill | What your agent evaluates |
| --- | --- | --- |
| AI-Native Repo Layout | [ai-native-repo-layout/SKILL.md](concepts/ai-native-repo-layout/SKILL.md) | Hierarchical `AGENTS.md`, multi-tool skill sync, CI context-budget enforcement, fast Rust lint/format, and module boundaries |
| Specialist PR Reviewers | [specialist-pr-reviewers/SKILL.md](concepts/specialist-pr-reviewers/SKILL.md) | Two-stage PR review & skill compliance: cheap diff router → hunk-anchored specialists with typed verdicts & signal/noise tracking |
| Code Like Your Seniors | [code-like-your-seniors/SKILL.md](concepts/code-like-your-seniors/SKILL.md) | Extract senior engineers' architectural taste from merged PRs & reviews into composable, testable style skills |

### Verification, Evals & Autonomous Delivery

| Concept | Skill | What your agent evaluates |
| --- | --- | --- |
| Production Mirror and Hermetic CI | [prod-mirror-hermetic-ci/SKILL.md](concepts/prod-mirror-hermetic-ci/SKILL.md) | Network-isolated Docker mirror of production topology testing live cutover, fault injection, and zero-downtime invariants |
| Isolated Agent Evals | [isolated-agent-evals/SKILL.md](concepts/isolated-agent-evals/SKILL.md) | Replayable eval harness with out-of-workspace grading oracle, scripted baseline before LLM, frozen clock, and cost/trace tracking |
| Measurable AI Epics | [measurable-ai-epics/SKILL.md](concepts/measurable-ai-epics/SKILL.md) | Multi-PR technical epics with YAML workflow state machine, DoD-to-test checks, `human(decision)` PRs, and ship-vs-activate separation |
| Business Knowledge Contract | [business-knowledge-contract/SKILL.md](concepts/business-knowledge-contract/SKILL.md) | Surface missing/contradictory domain rules, run a 1-by-1 question loop with domain owners, and promote decisions into versioned specs & tests |

## Software Factory (`software-factory/`)

The [Software Factory](software-factory/README.md) is Rondo's Git-native protocol, Node 24 GitHub Action runner, and seven-stage maturity path. Returning visitors should note that the Software Factory moved from the repository root into `software-factory/`. Start with [INSTALL.md](software-factory/INSTALL.md) and the [skills index](software-factory/skills/README.md).

## Business Agent / Agent Ground (`agentground/`)

[Agent Ground](agentground/README.md) turns Claude Code, Codex, or OpenCode into a portable business agent with file-based memory through `AGENTS.md`, `knowledge/`, and `skills/`. Read the [setup skill](agentground/SKILL.md) and the public [llms.txt](agentground/public/llms.txt).

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before proposing a concept or changing the kits. Public files must remain free of proprietary names, secrets, and personal account information.
