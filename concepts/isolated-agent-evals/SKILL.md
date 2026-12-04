---
name: isolated-agent-evals
description: Audit or build a replayable agent evaluation harness with an isolated grading oracle, deterministic baselines, mocked tools, and CI tracking for score, cost, latency, and trace regressions.
---

# Isolated agent evaluation harness

AI-heavy teams can mistake a plausible transcript for a correct result, especially when an agent can inspect the answer key or call live systems. This concept separates the agent workspace from the grading oracle and makes each episode replayable. It establishes a cheap scripted baseline before model calls and treats quality, cost, latency, and traces as versioned CI evidence.

## Guardrails

- Begin with read-only discovery of tasks, fixtures, tools, runners, and CI. Do not alter production data or invoke live customer systems.
- The agent process must never read the oracle, hidden labels, grader code, or out-of-workspace fixtures. Enforce this with separate mounts, identities, and permissions.
- Use synthetic or explicitly sanitized data only. Freeze clocks, randomness, network responses, and tool outputs where the test requires determinism.
- Cite exact `file:line` and commands. Never fabricate a score, trace, token count, or latency.
- Scores are evidence for the tested task distribution. Report coverage, oracle limitations, and any nondeterministic cases.

## What to audit (read-only discovery)

1. Inventory task specifications, public fixtures, hidden answer keys, environment setup, runner entry points, and result schemas.
2. Trace the agent process permissions, working directory, mounts, environment variables, subprocesses, and network access.
3. Locate the grading oracle and verify it is outside the agent workspace and inaccessible through path traversal, logs, or tool responses.
4. Identify tool adapters and whether they implement deterministic `reset`, `step`, and `reward`-compatible semantics.
5. Find scripted or heuristic baselines and measure their runtime before any LLM call.
6. Locate clock, random seed, retry, model, temperature, token, and external API controls.
7. Inspect CI jobs for replay commands, shard behavior, score and cost artifacts, latency budgets, and trace retention.
8. Check for leakage tests, malformed-action tests, timeout handling, and safe cleanup between episodes.

## Reference architecture

- Define an episode package containing a public task, private oracle, reset state, action schema, and deterministic expected transitions.
- Launch the agent in a disposable workspace with a dedicated low-privilege identity. Mount only public task files and writable scratch space.
- Keep the oracle in a separate process or volume that accepts structured submissions and returns only score and allowed diagnostics.
- Run a scripted baseline first. Skip model calls when the baseline already proves the target or when a budget policy says so.
- Mock external tools behind adapters with fixed responses, frozen time, controlled failures, and explicit call logs.
- Record task version, code revision, model identifier, seed, score, token or cost estimate, wall time, action trace hash, and failure category.
- Replay the same episode across baseline, candidate, and held-out cases. Compare score, cost, p50/p95 latency, and trace shape with thresholds.
- Publish redacted artifacts and fail CI on oracle access, leakage, score regression, cost overrun, or latency regression.

## Output format

### Scorecard

| Dimension | Status (Ready / Partial / Missing / N/A) | Evidence | Gap / Risk |
|---|---|---|---|
| Workspace/oracle separation |  |  |  |
| Replay determinism |  |  |  |
| Scripted baseline |  |  |  |
| Tool and clock mocks |  |  |  |
| Leakage resistance |  |  |  |
| Metrics and traces |  |  |  |
| CI enforcement |  |  |  |

### Recommended design

- Version public tasks and hidden oracles independently.
- Run every episode through a resettable deterministic environment.
- Mount the agent workspace with no oracle path, secret, or live network.
- Expose tools through mocks with recorded request and response schemas.
- Execute the scripted baseline before allocating model tokens.
- Use fixed seeds, clock, model settings, and retry policy for replay lanes.
- Return only structured reward and safe diagnostics from the grader.
- Hash action traces and retain redacted per-step logs.
- Compare score, cost, p50/p95 latency, and failure categories in CI.
- Keep a small deterministic smoke suite on every PR.
- Run a larger held-out suite on schedule or release candidates.
- Quarantine flaky cases with an owner and expiry date.

### What to do next

#### P0 — Prove now

- **Target:** evaluation runner and fixture layout. **Action:** create one task with separate public workspace and oracle process, plus a scripted baseline. **Verify:** the agent completes the task while an access probe cannot read the oracle.
- **Target:** CI job. **Action:** freeze clock and tool responses, then emit score, cost, latency, and trace hash. **Verify:** replay twice and compare identical results.

#### P1 — High-impact hardening

- Add fault cases, held-out tasks, leakage probes, budget thresholds, and trace diff reporting.
- Add a zero-live-data policy check and retain only redacted artifacts.
- Require review for oracle or task-distribution changes.

#### Not yet — Skip for now

- Do not benchmark large models or live integrations before isolation and deterministic replay are proven.

### Exit gate

- The agent cannot access the oracle under normal paths, traversal probes, or tool outputs.
- Two replays with the same revision and seed produce identical score and trace hash.
- The scripted baseline runs first and its cost is recorded as zero model tokens.
- CI rejects a known score regression, cost overrun, and latency over budget.

I can scaffold the P0 episode format, isolated runner, and non-blocking CI replay on a branch without mutating the default branch.
