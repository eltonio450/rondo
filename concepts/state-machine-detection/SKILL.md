---
name: state-machine-detection
description: Discover implicit state machines across code, data, and workflows, then choose mechanical transition checks proportionate to risk.
---

# State Machine Detection

AI-generated changes often spread lifecycle rules across enums, booleans, nullable timestamps, database rows, and event handlers. A status branch may look exhaustive while a flag combination or legacy database value creates an illegal path. This concept finds the distributed machine, names its reachable states, and installs the smallest deterministic proof that prevents drift.

## Guardrails

- Begin with a read-only audit of schemas, migrations, code, tests, fixtures, event consumers, and sanitized production values.
- Cite exact `file:line` evidence and commands. Never infer reachability from a type declaration alone.
- Preserve domain honesty. If a state is observed in stored data but its producer is unknown, record it as `legacy_checked_unlinked` and keep it in the audit model.
- Separate detection from remediation. Do not rewrite transition logic until illegal paths and owners are evidenced.
- Do not print secrets or mutate live data during discovery.

## What to audit (read-only discovery)

1. Search for status and phase enums, string unions, literal comparisons, transition verbs, and event names.
2. Search for boolean pairs and triples whose combinations encode lifecycle state, such as `isActive`, `isArchived`, and `deletedAt`.
3. Search for nullable timestamps, approval actors, external IDs, and error fields that gate transitions.
4. Inspect database enums, unconstrained text columns, JSON workflow definitions, and migration history.
5. Extract distinct persisted values from sanitized snapshots. Classify each as linked, legacy, orphan, or unknown.
6. Build a transition table from every write site, command handler, job, webhook, and retry path.
7. Compare every branch with the state catalog. Find missing literals, default branches, duplicated guards, and contradictory side effects.
8. Look for cross-service transitions where one service writes a state another service assumes is impossible.
9. Check concurrency and replay behavior. Identify compare-and-swap keys, transaction boundaries, idempotency keys, and stale event handling.
10. Run existing exhaustive-branch, typecheck, migration, and replay checks. Save exact exit codes and artifacts.
11. Mark unknown producers and unreachable-looking values as evidence gaps, never as proof of dead code.

## Reference architecture

Use a catalog that is explicit about provenance and append-only identity.

```text
state-catalog/<domain>/
  states.yaml
  transitions.yaml
  event-contracts.yaml
  scripts/check-transitions.mjs
  scripts/check-exhaustive-branches.mjs
  tests/replay-transitions.test.ts
  fixtures/legacy-states.json
```

`states.yaml` records `id`, `meaning`, `stored_values`, `introduced_at`, `retired_at`, `producers`, `consumers`, and `provenance`. Observed values without a linked producer use `legacy_checked_unlinked`. IDs are append-only. Retiring a state removes it from active selection while preserving its historical definition.

`transitions.yaml` has `from`, `event`, `guard`, `to`, `side_effects`, `authorization`, `transaction`, `idempotency_key`, and `failure`. Require one owner for each transition and reject duplicate `(from,event)` pairs unless an explicit priority rule exists.

Choose a decision ladder.

1. Use an exhaustive literal-branch check when the machine is a closed TypeScript union and state is carried in one value. The check must reject a default branch that hides a new literal and return exit `1` with `file:line` diagnostics.
2. Use a typed state/workflow catalog with append-only IDs and double replay when state is persisted, assembled from flags, or crossed by events. Replay the same command twice and replay events in delivery order and duplicate order. Assert identical final state and event effects.
3. Use TLA+ when concurrency, retries, compensation, authorization, or cross-resource invariants make local checks insufficient. Include legacy values in `Init` and prove one-fault mutations fail.

The exhaustive checker scans the TypeScript program rather than text alone. It resolves the union declaration, enumerates literal members, finds switch and branch sites, and reports a missing case or unsafe default. It should emit JSON for CI and human-readable diagnostics for local runs.

The catalog checker verifies that every stored value maps to a state, every transition target exists, every event has a schema version, and every producer and consumer path exists. It reports `legacy_checked_unlinked` as a review item rather than deleting it.

`tests/replay-transitions.test.ts` runs valid, invalid, retry, duplicate, stale-event, and legacy-start scenarios through the public command boundary. Assert authorization, persisted fields, emitted events, and idempotency. A transition is not covered merely because its target enum appears in a unit test.

A CI sequence runs catalog checks, exhaustive checks, typecheck, migration validation, and replay tests. Exit `0` means all checks pass. Exit `1` means a missing case, illegal transition, orphan value, or replay mismatch. Keep a machine-readable report with counts for discovered states, transitions, orphan values, and duplicate guards.

## Output format

### Scorecard

| Dimension | Status (Ready / Partial / Missing / N/A) | Evidence | Gap / Risk |
|---|---|---|---|
| State inventory | Missing | `state-catalog/<domain>/states.yaml:1` | Persisted values may be absent from code types. |
| Transition table | Partial | `transitions.yaml:1-60` | Duplicate and cross-service writes need proof. |
| Legacy/orphan handling | Missing | `fixtures/legacy-states.json:1` | Old rows can enter an illegal branch. |
| Exhaustive branches | Partial | `scripts/check-exhaustive-branches.mjs:1` | Default branches may hide new literals. |
| Replay semantics | Missing | `tests/replay-transitions.test.ts:1` | Retries and duplicates can diverge. |
| Concurrency proof | N/A | No concurrent invariant identified | Escalate if shared resources or compensation appear. |

### Recommended design

- Inventory states from types, writes, schemas, and sanitized stored data.
- Give every state a stable append-only catalog ID and provenance.
- Preserve observed unlinked values as `legacy_checked_unlinked` review items.
- Describe each transition with guards, authorization, side effects, and failures.
- Reject duplicate `(from,event)` rules without an explicit deterministic priority.
- Use exhaustive literal checking for closed single-value unions.
- Use catalog validation and double replay for persisted or distributed workflows.
- Escalate to TLA+ for concurrency, retries, compensation, or cross-resource invariants.
- Test legacy starts, invalid transitions, duplicate commands, and duplicate events.
- Report exact `file:line`, exit code, and artifact for every detected gap.

### What to do next

#### P0 — Prove now

- **Target:** `state-catalog/<domain>/states.yaml`. **Action:** Enumerate code values, database values, and legacy fixture values. **Verify:** The catalog checker exits `0` with no unexplained stored value.
- **Target:** `transitions.yaml`. **Action:** Record every write site and event route with guard and owner. **Verify:** No duplicate `(from,event)` pair lacks a priority rule.
- **Target:** `scripts/check-exhaustive-branches.mjs`. **Action:** Check the highest-risk closed unions. **Verify:** A temporary missing literal produces exit `1` and an exact diagnostic.
- **Target:** `tests/replay-transitions.test.ts`. **Action:** Add legacy-start and double-replay scenarios. **Verify:** Replayed commands and events yield identical state and effects.

#### P1 — High-impact hardening

- Add schema compatibility checks to event producers and consumers.
- Add compare-and-swap or transaction assertions for shared resources.
- Export a nightly count of orphan values and duplicated transition guards.

#### Not yet — Skip for now

- Do not replace every enum with a formal model before detecting the machine.
- Do not delete an unlinked stored value because no current producer is found.
- Do not rely on branch coverage as proof of transition legality.

### Exit gate

1. Every persisted value maps to a catalog state with provenance.
2. Every transition has one owner, one guard, and a deterministic replay result.
3. Exhaustive checks fail on an injected missing literal.
4. Legacy, invalid, duplicate, and stale-event replays pass with no state drift.

I can scaffold the P0 state catalog, exhaustive checker, and replay fixtures on a branch without mutating the working tree yet.
