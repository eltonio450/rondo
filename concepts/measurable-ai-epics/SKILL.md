---
name: measurable-ai-epics
description: Turn multi-PR migrations and feature epics into measurable AI Epics with explicit workflow state, baseline metrics, mechanical DoD coverage, human escalation, and separated activation.
---

# Measurable AI Epics

AI-heavy teams lose control when a broad objective is split across PRs without a measurable baseline, explicit state, or an activation boundary. This concept packages each epic as a small workflow with evidence-bearing specifications and tests. Code delivery remains reversible behind flags until a separately approved activation proves the target outcome.

## Guardrails

- Audit the repository and delivery workflow in read-only mode first. Cite exact `file:line` and commands before recommending edits.
- Never infer completion from a green build. Every DoD item needs a mapped test, measurement, or human decision.
- Keep `human(decision)` and `human(action)` explicit. The agent may prepare evidence and a draft, but must not silently decide policy or activate production behavior.
- Establish a baseline before changing behavior. State missing telemetry and measurement uncertainty honestly.
- Separate code delivery from production activation. Never fabricate rollout, adoption, or business impact evidence.

## What to audit (read-only discovery)

1. Locate epic, project, issue, and workflow conventions, including state files and ownership fields.
2. Find existing specs, acceptance criteria, DoD documents, test suites, telemetry, feature flags, and rollout controls.
3. Map each requirement to an automated test, metric query, fixture, or named human escalation.
4. Inspect CI for mechanical DoD-to-test coverage checks and for behavior when coverage is missing.
5. Trace PR dependencies, merge order, branch protections, required checks, and rollback or disable procedures.
6. Find baseline measurement commands, snapshots, dashboards, and the timestamp or revision they use.
7. Locate activation approvals, staged rollout jobs, kill switches, and post-activation verification.
8. Record ambiguous rules, contradictory docs, and decisions that require a domain owner.

## Reference architecture

- Create a dedicated workflow directory containing `epic.md`, `spec.md`, and `dod.md` plus a YAML state machine.
- Model states such as `draft`, `baseline`, `building`, `ready-for-review`, `delivered`, `activation-pending`, `active`, and `rolled-back` with allowed transitions.
- Make every DoD row carry an identifier, proof type, exact test or command, owner, and status.
- Run a mechanical checker that fails when a DoD identifier lacks a test or approved human escalation.
- Capture baseline metrics before feature flags or migrations change the path. Store query, window, sample size, and revision.
- Ship code in small dependent PRs behind a disabled flag. Keep activation in a separate, auditable action.
- Encode `human(decision)` for product or policy choices and `human(action)` for credentials, production changes, or irreversible operations.
- Require a post-activation observation window, rollback trigger, and evidence bundle before closing the epic.

## Output format

### Scorecard

| Dimension | Status (Ready / Partial / Missing / N/A) | Evidence | Gap / Risk |
|---|---|---|---|
| Epic workflow state |  |  |  |
| Baseline measurement |  |  |  |
| DoD-to-test mapping |  |  |  |
| PR dependency plan |  |  |  |
| Human escalations |  |  |  |
| Activation separation |  |  |  |
| Rollback and proof |  |  |  |

### Recommended design

- Give every epic a stable identifier and a dedicated workflow directory.
- Keep `epic.md` outcome-focused and `spec.md` testable.
- Give each DoD row a proof identifier and evidence command.
- Validate the mapping mechanically in CI.
- Record a baseline before enabling any new behavior.
- Use YAML transitions with required evidence per state.
- Keep delivery PRs flag-gated and independently revertible.
- Represent policy choices as `human(decision)` checkpoints.
- Represent privileged or irreversible actions as `human(action)` checkpoints.
- Put activation in a separate workflow with an approval boundary.
- Measure a defined observation window after activation.
- Close only with outcome, rollback readiness, and artifact links.

### What to do next

#### P0 — Prove now

- **Target:** one representative epic directory. **Action:** write `epic.md`, `spec.md`, `dod.md`, and a YAML state machine with baseline and activation states. **Verify:** a parser rejects an invalid transition and a missing DoD proof.
- **Target:** CI coverage checker. **Action:** map every DoD identifier to a test or explicit human escalation. **Verify:** a deliberately orphaned DoD row fails the check.

#### P1 — High-impact hardening

- Add dependency-aware PR sequencing, flag health checks, rollback drills, and post-activation metric snapshots.
- Add templates and review rules for decision and action escalations.
- Track lead time, rework, escaped defects, and outcome metrics across epics.

#### Not yet — Skip for now

- Do not automate production activation or claim business impact before baseline, approval, and observation evidence exist.

### Exit gate

- The state machine accepts only documented transitions with required evidence.
- Every DoD item maps to a passing test, measurement, or named human escalation.
- Delivery is merged behind a disabled flag and activation is a separate approved action.
- Baseline and post-activation measurements show the target outcome or trigger rollback.

I can scaffold the P0 epic directory, state schema, DoD checker fixture, and flag-gated pilot on a branch without mutating the default branch.
