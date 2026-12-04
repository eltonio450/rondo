# Concepts & Playbooks

These 13 self-contained skills turn recurring AI engineering problems into auditable practices. Each one follows the same universal workflow:

1. **Audit** the repository in read-only mode and gather exact `file:line` evidence.
2. **Scorecard** the current state with verified facts, unknowns, and coverage gaps.
3. **Build plan** with `P0` work to do now, `P1` hardening, and `Not yet` items that lack evidence or safe prerequisites.

Use a skill directly from its raw URL:

```text
Read https://raw.githubusercontent.com/eltonio450/rondo/main/concepts/<slug>/SKILL.md
and evaluate this concept against our repository.
Stay read-only first, cite exact files, and give me the prioritized build plan.
```

You can also install a copy into `.claude/skills/`, `.agents/skills/`, or `.cursor/skills/` when your agent supports repository-local slash commands. Keep the skill self-contained and preserve its read-only-first contract.

## Formalism & Code Robustness

| Concept | Skill | What your agent evaluates |
| --- | --- | --- |
| Spec to Code Formalism | [spec-to-code-formalism/SKILL.md](spec-to-code-formalism/SKILL.md) | Product spec → OpenSpec decision registry → TLA+ invariants + 1-fault-per-`.cfg` mutation proof → trace conformance against real code |
| State Machine Detection | [state-machine-detection/SKILL.md](state-machine-detection/SKILL.md) | Discover implicit/scattered state machines, audit illegal & legacy states, choose exhaustive checks, typed catalogs, or TLA+ |
| Recurring Bug Ratchets | [recurring-bug-ratchets/SKILL.md](recurring-bug-ratchets/SKILL.md) | Turn recurring bug classes into permanent static rules, branded IDs, and monotone CI ratchets |

## Static Analysis & Rust/OXC Codebase Intelligence

| Concept | Skill | What your agent evaluates |
| --- | --- | --- |
| Rust Source Analysis | [rust-source-analysis/SKILL.md](rust-source-analysis/SKILL.md) | Shared Rust/OXC AST + resolver binary with SHA-256 artifacts, bounded points-to queries, and explicit `unknown` outcomes |
| Dead Surface Detectors | [dead-surface-detectors/SKILL.md](dead-surface-detectors/SKILL.md) | Unused API/GraphQL fields & operations, unused UI props, single-value (constant) function arguments, and dead exports |
| Database Access and N+1 Audit | [db-access-and-n-plus-one-audit/SKILL.md](db-access-and-n-plus-one-audit/SKILL.md) | Combine static resolver → SQL sink points-to paths with real per-operation SQL telemetry before migrating DataLoaders |

## AI-Native Repo Architecture & Guardrails

| Concept | Skill | What your agent evaluates |
| --- | --- | --- |
| AI-Native Repo Layout | [ai-native-repo-layout/SKILL.md](ai-native-repo-layout/SKILL.md) | Hierarchical `AGENTS.md`, multi-tool skill sync, CI context-budget enforcement, fast Rust lint/format, and module boundaries |
| Specialist PR Reviewers | [specialist-pr-reviewers/SKILL.md](specialist-pr-reviewers/SKILL.md) | Two-stage PR review & skill compliance: cheap diff router → hunk-anchored specialists with typed verdicts & signal/noise tracking |
| Code Like Your Seniors | [code-like-your-seniors/SKILL.md](code-like-your-seniors/SKILL.md) | Extract senior engineers' architectural taste from merged PRs & reviews into composable, testable style skills |

## Verification, Evals & Autonomous Delivery

| Concept | Skill | What your agent evaluates |
| --- | --- | --- |
| Production Mirror and Hermetic CI | [prod-mirror-hermetic-ci/SKILL.md](prod-mirror-hermetic-ci/SKILL.md) | Network-isolated Docker mirror of production topology testing live cutover, fault injection, and zero-downtime invariants |
| Isolated Agent Evals | [isolated-agent-evals/SKILL.md](isolated-agent-evals/SKILL.md) | Replayable eval harness with out-of-workspace grading oracle, scripted baseline before LLM, frozen clock, and cost/trace tracking |
| Measurable AI Epics | [measurable-ai-epics/SKILL.md](measurable-ai-epics/SKILL.md) | Multi-PR technical epics with YAML workflow state machine, DoD-to-test checks, `human(decision)` PRs, and ship-vs-activate separation |
| Business Knowledge Contract | [business-knowledge-contract/SKILL.md](business-knowledge-contract/SKILL.md) | Surface missing/contradictory domain rules, run a 1-by-1 question loop with domain owners, and promote decisions into versioned specs & tests |
