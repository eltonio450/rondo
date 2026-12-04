---
name: db-access-and-n-plus-one-audit
description: Audit resolver and controller database access by combining static points-to reachability with per-operation SQL telemetry, proving N+1 impact before recommending batching or DataLoader migrations.
---

# Database Access and N+1 Audit

Static raw-repository or ORM access findings identify possible coupling, not runtime N+1 behavior. A resolver may call one aggregate query while a batched-looking helper fans out under variable filters. This concept combines static resolver/controller-to-sink points-to analysis with real per-operation SQL telemetry and conservative unknown verdicts. It prioritizes migrations only when nested attribution, cache isolation, and impact are proven.

## Guardrails

- **Audit read-only first.** Inspect resolver/controller code, repository and ORM wrappers, schema execution, request context, counters, logs, tests, and allowlists without changing production code or policy.
- Cite exact file:line evidence and exact commands or telemetry queries. Never infer query behavior from a helper name, static match, or one log line.
- sqlQueryCount > dbCallCount alone is **not proof of N+1**. Confirm nested-scope attribution, operation identity, key cardinality, batching windows, cache scope, and query shape.
- Treat wrappers, dynamic dispatch, raw SQL, reflection, transactions, missing context propagation, and unmodeled libraries as unknown. Unknown paths cannot justify a safe migration or allowlist change.
- Never log SQL parameters, credentials, or user payloads. Aggregate query shape and counts, redact identifiers, and respect retention.
- Preserve authorization, ordering, duplicate keys, missing-row semantics, transaction boundaries, errors, and per-request cache isolation when proposing batching.
- Keep runtime guards and exceptions during diagnosis. A finding is a lead to validate, not permission to suppress a guard or add an exception.
- Do not claim production impact from synthetic fixtures alone. State traffic window, sample size, operation names, and attribution limits.

## What to audit (read-only discovery)

1. Map resolvers/controllers to services, repositories, ORM methods, raw SQL, transactions, and configured sinks.
2. Inventory wrappers and decorators that alter batching, caching, authorization, retries, pagination, or transaction scope.
3. Identify request and nested contexts. Record operation name/type, request ID, parent-child scopes, concurrency, and errors.
4. Locate SQL counters and logs. Determine whether counts include transactions, retries, raw SQL, failed queries, and nested scopes.
5. Verify how dbCallCount is defined: loader batches, cache hits, successful calls, or helper invocations.
6. Capture query-shape fingerprints without parameters. Distinguish an aggregate query from repeated point queries.
7. Sample list-parent operations. Record cardinality, distinct keys, duplicates, empty sets, and viewer/tenant scope.
8. Test cache isolation between requests, operations, users, and authorization contexts. Check mutations separately.
9. Inspect allowlists and exemptions and locate tests or runtime evidence for each.
10. Define a baseline window and fixture correlating resolver spans, SQL events, and final summaries.

## Reference architecture

Run static and runtime evidence separately, then join by stable resolver and operation identifiers.

### Static path analysis

    ./source-analysis build --config analysis.json --out artifact.json
    ./source-analysis graphql-db-access --config db-access.json --out static-report.json

- **lower** extracts roots, calls, imports, aliases, wrapper edges, and SQL/ORM sinks. Every edge carries span and provenance.
- **solve** propagates constraints with limits for files, nodes, edges, call depth, alias fan-out, iterations, and wall time. Model approved wrappers and loader boundaries explicitly.
- **report** emits reachable, not_proven, or unknown. not_proven means the bounded model found no path, not that runtime cannot access the database. Dynamic or exhausted paths are unknown.
- Version roots and sinks. A new wrapper or ORM adapter requires a fixture and review before it is trusted.

A static positive path proves possible sink reachability. It does not establish one query per parent, multiplicity, or user-visible impact.

### Runtime per-operation telemetry

Verify a summary record with operation_id, operation_type, operation_name, request_id, parent_scope_id, sql_query_count, db_call_count, batch_keys, query_shapes, duration_ms, errors, and cache_scope.

Aggregate by operation and nested scope. Link child SQL events to the request tree. Count retries and failed SQL consistently. Never include SQL literals or parameters.

Require all checks before labeling N+1.

1. Attribute the operation and nested field across the full request tree.
2. Join SQL events to the correct request and parent scope, including concurrent scopes.
3. Show repeated point lookups or equivalent per-item reads, not an aggregate, transaction, retry, or unrelated child.
4. Show query count growing with parent cardinality while batch size stays bounded or absent.
5. Prove per-request cache isolation and key isolation across tenants or viewers.
6. Compare current and equivalent batched behavior while preserving ordering, duplicates, omissions, errors, authorization, and transaction boundaries.

### Decision matrix

- **Proven N+1:** static path and runtime pattern agree, impact scales with cardinality, and a focused fixture reproduces it. Recommend a narrow batch or DataLoader change.
- **Static-only access:** observe at runtime. Do not prioritize migration from reachability alone.
- **Runtime excess with unknown attribution:** keep unknown and fix correlation first.
- **sqlQueryCount > dbCallCount without shape and scope proof:** report a counter mismatch, never an N+1 verdict.
- **No excess in the measured window:** record window and coverage. Do not claim universal absence.

### Verification harness

Use list sizes 0, 1, 2, and large, repeated and distinct keys, missing rows, authorization boundaries, nested scopes, concurrency, cache hits, rollback, and SQL errors. Assert business results and counts.

    ./scripts/run-db-fixture.sh --mode current --out current.json
    ./scripts/run-db-fixture.sh --mode batched --out batched.json
    ./scripts/compare-db-evidence.ts current.json batched.json

The comparator fails on result, permission, order, duplicate, error, attribution, or cache-isolation differences. Use telemetry windows for prioritization and fixtures for causal proof.

## Output format

### Scorecard

| Dimension | Status (Ready / Partial / Missing / N/A) | Evidence | Gap / Risk |
|---|---|---|---|
| Resolver/controller-to-sink map | <status> | <static report and file:line> | <unmodeled wrapper risk> |
| Bounded points-to analysis | <status> | <lower/solve/report limits> | <false negative risk> |
| Operation and scope attribution | <status> | <correlation fields and trace> | <nested misattribution> |
| SQL shape and cardinality evidence | <status> | <aggregate telemetry query> | <counter-only conclusion> |
| Cache and authorization isolation | <status> | <fixture or runtime proof> | <leakage or stale cache> |
| Current-vs-batched parity | <status> | <replay command and comparator> | <semantic regression> |
| Guard and allowlist discipline | <status> | <guard tests and exceptions> | <unsafe suppression> |

### Recommended design

1. Keep static reachability and runtime telemetry as separate evidence streams.
2. Version roots, wrappers, sinks, and propagation budgets.
3. Preserve provenance and spans on every static edge.
4. Emit unknown for wrappers, dynamic calls, missing scopes, and exhausted budgets.
5. Correlate SQL events to operation, request, and nested parent scopes.
6. Record query shapes and cardinality without parameters or payloads.
7. Require repeated point-query growth before an N+1 verdict.
8. Prove request-local cache isolation across users and tenants.
9. Compare current and batched modes on result and count invariants.
10. Prioritize only proven impact with a reproducible fixture.
11. Keep runtime guards and allowlists unchanged during diagnosis.
12. Re-measure after migration using the same operation and traffic window.

### What to do next

#### P0 — Prove now

- **Establish trustworthy operation attribution**
  - **Target:** <request context, SQL counter, and telemetry summary>
  - **Action:** Trace nested and concurrent scopes to one operation ID, count retries and errors consistently, and redact query values.
  - **Verify:** Run nested, concurrent, cache-hit, rollback, and SQL-failure fixtures. The final summary matches child events exactly.

- **Prove one candidate N+1**
  - **Target:** <resolver/controller, sink path, and representative operation>
  - **Action:** Join bounded static reachability with query-shape and cardinality telemetry. Keep unknown paths visible.
  - **Verify:** Parent sizes 0, 1, 2, and large show repeated point queries, a batched comparator preserves semantics, and the result is reproducible.

#### P1 — High-impact hardening

- Add wrapper and ORM fixtures for aliases, transactions, retries, raw SQL, and dynamic dispatch.
- Add cache-isolation tests across users, tenants, mutations, and concurrent operations.
- Add dashboards for query count, batch count, cardinality slope, unknown rate, and attribution failures.
- Review exceptions against current static and runtime evidence without broadening them.

#### Not yet — Skip for now

- Migrating every raw repository call to a DataLoader based on a static inventory.
- Treating a lower SQL-to-loader ratio as proof of batching or N+1 absence.
- Removing guards, changing allowlists, or logging SQL parameters to improve diagnosis.

### Exit gate

- A representative operation has complete resolver, nested-scope, SQL-shape, and cardinality attribution.
- sqlQueryCount > dbCallCount is never used alone as an N+1 verdict.
- Current and batched fixtures preserve results, permissions, order, duplicates, errors, transactions, and cache isolation.
- Only proven-impact candidates receive migration recommendations, while all unknown paths remain visible.

Offer to scaffold the P0 attribution fixture, bounded static report, and current-vs-batched comparator on a branch without changing runtime guards or allowlists yet.

