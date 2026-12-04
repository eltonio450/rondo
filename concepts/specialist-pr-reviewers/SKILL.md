---
name: specialist-pr-reviewers
description: Design and audit a two-stage, evidence-backed specialist pull-request review system with deterministic routing, typed verdicts, and measured signal quality.
---

# Specialist pull-request reviewers

Generic AI review treats a permission change, a migration, and a documentation edit as if they had the same failure modes.
That creates noisy comments, misses domain defects, and teaches engineers to ignore the bot.
This concept routes only relevant diffs to narrow specialists, anchors every finding to code, and verifies the result with a second deterministic pass called Skill Police.
It also makes reviewer quality a measured product through historical replay, fix rate, and false-positive tracking.

## Guardrails

- Audit read-only first. Inspect workflows, routing tables, prompts, permissions, report schemas, and historical review artifacts before posting comments or changing branch protection. This follows `software-factory/skills/rondo-review-gate/SKILL.md:14-20`; use `rg -n 'review|route|specialist|pull_request' .github scripts` and `cat` the matched files.
- Require a fresh reviewer context separate from the authoring session. Cite the workflow job, model invocation boundary, and permission scope as `file:line`; do not claim independence from a shared process description alone.
- Stage 1 is a cheap broad router. It selects applicable skills and risk domains from changed paths and added or removed lines. Context lines alone must not trigger a specialist. Record every route reason and every missing-key skip.
- Stage 2 is a deterministic hunk-anchored verifier. It may confirm only a rule break with a quoted rule and `file:line` evidence. It must support exactly `confirmed_fix_code`, `confirmed_rewrite_skill`, `confirmed_exception`, and `rejected`.
- Never fabricate proof. If the file, hunk, rule quote, or runtime evidence is missing, mark coverage incomplete and list the unchecked item. A malformed or stale report is incomplete, not clean.
- Keep review credentials read-only and out of the reviewer runtime's merge path. Never read or print secret values. Use separate budget and telemetry accounting per specialist.
- Do not make an uncalibrated specialist a required blocker. Start in shadow mode, benchmark on historical pull requests, and measure signal before changing merge policy. The review-gate contract requires this in `software-factory/skills/rondo-review-gate/SKILL.md:16-20`.

## What to audit (read-only discovery)

1. Locate review workflows and confirm the trigger, checkout source, token permissions, and whether untrusted pull-request text can influence privileged commands.
2. Read the Stage 1 router and list path rules, added/removed-line rules, ignored paths, maximum route reasons, and behavior when a specialist key is absent.
3. Check that the router is deterministic by running it twice against the same `changed-files.tsv` and diff and comparing JSON output.
4. Inventory specialist domains such as authorization, API contracts, data migrations, security, and skill compliance. Confirm each domain has a narrow prompt and explicit out-of-scope rule.
5. Inspect the specialist input contract. Confirm it includes merge base, head SHA, full diff, changed paths, repository rules, and enough surrounding code to verify a hunk.
6. Inspect Stage 2 validation for exact head-SHA matching, valid path and line anchors, severity or decision enums, duplicate handling, and incomplete coverage.
7. Verify that every confirmed finding includes a contiguous rule quote, an added-line `file:line`, the failure mechanism, and a minimal change.
8. Inspect aggregation behavior. Confirm one updated summary comment, stable markers, bounded body size, no obsolete inline-thread pileup, and no merge permission.
9. Check that a new commit invalidates previous results and that stale verdicts cannot be consumed by a merge gate.
10. Find historical replay fixtures containing real regressions and clean pull requests. Record sample size, domain labels, expected outcomes, and held-out evaluation rules.
11. Find telemetry for specialist selection, finding count, accepted fixes, rejected findings, latency, cost, and escaped regressions.
12. Inspect the pilot dashboard or report for fix rate and false-positive rate over at least one week. A count of comments alone is insufficient.
13. Confirm noisy rules have an owner and a rewrite or removal path. Do not add specialists because a single anecdote was interesting.

## Reference architecture

Implement two stages with a typed artifact boundary.

1. **Inputs.** Materialize `changed-files.tsv`, `pr.diff`, `review-range.json`, and a sanitized pull-request description. Pin the merge base and head SHA in every artifact.
2. **Stage 1 router.** Apply path and added/removed-line predicates from a versioned registry. Ignore generated files, lockfiles, fixtures, and the router's own code where appropriate. Emit `routing.json` with specialists, reasons, and skipped-for-missing-key entries.
3. **Specialist jobs.** Run one least-privilege job per selected domain with independent budgets and a domain prompt. Each writes one JSON report containing `commit_id`, `coverage`, `summary`, and findings with `path`, `line`, `severity`, `title`, and `body`.
4. **Stage 2 verifier.** Read the full skill at merge base, the changed file at head, enclosing functions, callers, and applicable scoped instructions. Emit one typed decision per candidate and add verifier-origin findings only for clear missed breaks in the same skill.
5. **Aggregator.** Reject reports for another SHA, normalize malformed findings, sort by severity, cap output length, and publish one summary comment in observation mode. Include the head SHA and coverage in the body and artifact.
6. **Signal loop.** Replay historical pull requests before gating. During a pilot week, label whether each finding led to a code fix, skill rewrite, documented exception, or rejection. Track fix rate, false-positive rate, escaped regressions, latency, and cost per pull request.
7. **Policy boundary.** Keep the reviewer advisory. A separate policy job may consume a complete, current, typed verdict, but it must not treat incomplete coverage as approval.

## Output format

### Scorecard

| Dimension | Status (Ready / Partial / Missing / N/A) | Evidence | Gap / Risk |
|---|---|---|---|
| Independent reviewer context |  |  |  |
| Stage 1 deterministic routing |  |  |  |
| Stage 2 hunk-anchored verification |  |  |  |
| Typed verdict and SHA binding |  |  |  |
| Noise-safe aggregation |  |  |  |
| Historical calibration |  |  |  |
| Fix and false-positive measurement |  |  |  |

### Recommended design

Write 10–15 lines covering the trigger safety, router predicates, specialist prompts, report schema, verifier proof rules, stale-SHA handling, single-comment behavior, observation-mode rollout, and telemetry. Name exact files and commands for each line.

### What to do next

#### P0 — Prove now

1. **Replay the router**
   - **Target:** Stage 1 route script and `routing.json`
   - **Action:** Add deterministic path and added/removed-line routing with explicit ignored paths and missing-key reporting.
   - **Verify:** Run the router twice on 8 historical diffs and compare canonical JSON plus expected domain labels.
2. **Enforce proof-bearing verdicts**
   - **Target:** Stage 2 verifier and report schema
   - **Action:** Reject stale SHAs, missing rule quotes, missing `file:line`, invalid decisions, and unbounded findings. Preserve incomplete coverage.
   - **Verify:** Run fixtures for each typed decision, a stale SHA, a malformed finding, and an unlocated hunk.
3. **Measure signal**
   - **Target:** observation workflow and evaluation report
   - **Action:** Replay clean and regression pull requests, then record fixes, false positives, latency, and cost for a one-week pilot.
   - **Verify:** Publish a report with denominators, held-out results, and a rule-by-rule rewrite or removal decision.

#### P1 — High-impact hardening

- Add domain-owner review for router changes and prompt changes.
- Keep one stable summary comment per pull request and mark prior SHA results stale.
- Add prompt-injection fixtures containing hostile diff text and pull-request descriptions.

#### Not yet — Skip for now

- Do not launch many specialists, make them blocking, or auto-merge before the pilot has measured signal.
- Do not count comments, model confidence, or route frequency as proof of correctness.

### Exit gate

- The same diff produces byte-equivalent routing output twice and every selected specialist has a recorded reason.
- Every published finding is tied to the current head SHA, a valid hunk line, and a typed decision with proof or an explicit incomplete state.
- Historical replay reports fix rate, false-positive rate, latency, cost, and escaped regressions with denominators.
- A one-week observation pilot identifies noisy rules and records whether each is removed, rewritten, or retained before any blocking policy changes.

Offer to scaffold the P0 pilot on a branch in observation mode, without mutating merge policy yet.
