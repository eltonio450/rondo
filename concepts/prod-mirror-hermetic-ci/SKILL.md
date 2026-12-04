---
name: prod-mirror-hermetic-ci
description: Design and audit a hermetic, network-isolated production mirror that exercises service cutovers, injected faults, and delivery SLOs before promotion to a required CI check.
---

# Production mirror and hermetic delivery

AI-heavy teams often validate only individual containers or happy-path tests while production failures emerge at topology boundaries, during rollouts, or when dependencies disappear. This concept builds a repeatable mirror of the real service graph inside an egress-blocked environment. It turns cutover behavior, message durability, and downtime into evidence that can gate changes.

## Guardrails

- Start with a read-only audit. Inspect manifests, workflows, service contracts, fixtures, and scripts before editing or running destructive scenarios.
- Cite exact `file:line` locations and commands. Never claim a rollout, latency result, or fault test that was not actually run.
- Keep all test data synthetic. Never copy customer records, production credentials, tokens, or unrestricted production network access into the mirror.
- Make egress denial observable and fail closed. Explicitly document any allowlisted package mirror or artifact registry.
- A mirror is evidence, not proof of every production property. State topology, data, timing, and dependency gaps honestly.

## What to audit (read-only discovery)

1. Inventory deploy manifests, container images, runtime versions, reverse proxy rules, worker and scheduler definitions, database migrations, queues, and browser E2E entry points.
2. Compare the declared production topology with the local or CI topology. Record missing processes, ports, health checks, persistence, and startup ordering with exact paths.
3. Find network policy, Docker or container runtime configuration, DNS behavior, package and image caches, and any unbounded egress.
4. Identify version cutover controls, readiness and drain signals, rollback commands, and the observable request and message identifiers.
5. Locate fault-injection seams for database unavailability, queue delay or loss, worker crash, proxy restart, stale image, and partial rollout.
6. Locate synthetic seed data, reset scripts, browser probes, load generators, and artifact retention rules.
7. Find current CI jobs, required checks, concurrency limits, timeouts, and published metrics. Verify whether failures block promotion.
8. Record a baseline for HTTP errors, message loss or duplication, recovery time, and total downtime using a fixed scenario and sample size.

## Reference architecture

- Build a versioned Compose, Kubernetes-in-container, or equivalent topology with app, database, reverse proxy, workers, scheduler, queue, browser probe, and metrics collector.
- Use pinned images and a preloaded artifact cache. Set default-deny egress at the network namespace and assert it in a startup test.
- Seed only deterministic fixtures. Give every request and message a correlation ID and persist an append-only outcome ledger.
- Run a scripted blue/green or rolling cutover. Gate traffic on readiness, drain old instances, and retain an explicit rollback action.
- Inject faults through controlled toggles that can be reset between cases. Cover proxy restart, database pause, queue delay, worker termination, and dependency timeout.
- Measure per-scenario HTTP 4xx/5xx and network errors, accepted-versus-delivered messages, duplicates, first and last failed request, recovery time, and downtime budget.
- Store raw logs, probe traces, manifests, image digests, scenario parameters, and a machine-readable scorecard as CI artifacts.
- Begin in non-blocking observation mode. Promote the job to a required PR check only after repeated green runs and a reviewed failure policy.

## Output format

### Scorecard

| Dimension | Status (Ready / Partial / Missing / N/A) | Evidence | Gap / Risk |
|---|---|---|---|
| Topology fidelity |  |  |  |
| Egress isolation |  |  |  |
| Deterministic fixtures |  |  |  |
| Cutover and rollback |  |  |  |
| Fault injection |  |  |  |
| SLO measurements |  |  |  |
| CI promotion gate |  |  |  |

### Recommended design

- Pin every image, runtime, schema, and browser version.
- Construct the complete service graph in an isolated network.
- Assert that unexpected DNS and outbound connections fail.
- Reset the database, queue, clock, and fault toggles for every scenario.
- Exercise one normal request and one durable message before cutover.
- Cut over traffic while probes run at a fixed rate.
- Inject one fault at a time and record the recovery contract.
- Compare new and old versions by correlation ID and digest.
- Fail on HTTP error, lost message, duplicate outside policy, or downtime budget.
- Upload evidence with scenario, commit, image digests, and timestamps.
- Run shadow mode on a representative PR sample before blocking.
- Make the required check policy depend on the machine-readable scorecard.

### What to do next

#### P0 — Prove now

- **Target:** deployment manifests and CI workflow. **Action:** assemble one pinned, egress-blocked mirror with synthetic seed and a browser probe. **Verify:** run a normal request, one message, one cutover, and save logs plus digests.
- **Target:** cutover script. **Action:** add a resettable proxy or worker fault. **Verify:** inject the fault and show HTTP error rate, message outcome, and downtime against explicit budgets.

#### P1 — High-impact hardening

- Add database and queue failure cases, deterministic time, artifact retention, and rollback rehearsal.
- Calibrate thresholds against repeated runs and publish trend data for latency, loss, and downtime.
- Promote the check from advisory to required only after the exit gate is met.

#### Not yet — Skip for now

- Do not add a large-scale load farm, live customer data, or unrestricted external dependencies before the small mirror is deterministic.

### Exit gate

- Three consecutive runs use identical manifests and pass the egress-denial assertion.
- A cutover run records zero unaccounted message loss and stays within the documented downtime budget.
- Each injected fault produces a deterministic failure signature and a verified recovery or rollback.
- The CI check publishes machine-readable evidence and blocks a deliberately failing fixture.

I can scaffold the P0 mirror, scenario manifest, and non-blocking CI job on a branch without mutating the default branch.
