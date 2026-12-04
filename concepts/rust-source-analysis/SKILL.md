---
name: rust-source-analysis
description: Design and audit a deterministic Rust and oxc source-analysis binary with bounded semantic artifacts, points-to analysis, and explicit unknown verdicts.
---

# Rust Source Analysis

AI-heavy teams accumulate fragmented JavaScript, Babel, and TypeScript AST scripts that disagree on parsing, module resolution, scope, and type assumptions. Slow duplicated checkers create false-green results that agents trust. This concept defines a shared Rust/oxc binary with stable artifacts and bounded whole-program reasoning. A parity harness proves equivalence before CI replacement.

## Guardrails

- **Audit read-only first.** Inspect parser scripts, resolver configuration, CI jobs, fixtures, and generated artifacts before changing code or replacing a checker.
- Cite exact file:line evidence and exact commands run, such as rg -n, cargo test, or a fixture replay. Never present an unrun command or inferred behavior as proof.
- Never print, request, or persist secrets, credentials, production data, or full user payloads.
- Parser diagnostics, unresolved modules, dynamic imports, reflection, generated code, unsupported syntax, and exhausted budgets emit unknown with a reason and span. Never convert uncertainty to safe or unused.
- Pin Rust, oxc, oxc_resolver, serialization, profiles, and schemas. A changed input hash or profile invalidates cached artifacts.
- Keep this advisory until parity and calibration pass. State limits plainly. A successful parse does not prove runtime reachability.

## What to audit (read-only discovery)

1. Inventory JavaScript, TypeScript, Babel, and framework checkers, entry points, lockfiles, runtime versions, and CI consumers.
2. Record source type, JSX/TS syntax, path aliases, package exports, resolver conditions, symlinks, generated files, and declaration handling.
3. Identify duplicated scopes, symbols, imports, exports, literals, call edges, type-only references, and diagnostics.
4. Sample syntax errors, re-exports, cycles, conditional exports, dynamic imports, decorators, JSX, declarations, generated sources, and monorepo boundaries.
5. Measure wall time, peak memory, cache hits, artifact size, and failure behavior on a fixed corpus.
6. Locate every CI gate and its input representation.
7. Verify stable file identity using canonical paths, profile, source SHA-256, tool version, and config digest.
8. Separate parser, resolver, semantic, and policy gaps in known false positives and negatives.
9. Define an offline corpus requiring no network or production credentials.

## Reference architecture

Expose narrow versioned commands.

    cargo run --release -- build --config analysis.json --out artifact.json
    cargo run --release -- query --artifact artifact.json --file src/module.ts
    cargo run --release -- resolve --issuer src/module.ts --specifier @pkg/core --out receipt.json

Build loads a tracked filesystem inventory, rejects output paths overlapping inputs, parses with oxc, records diagnostics, resolves runtime imports with oxc_resolver under explicit conditions, and publishes canonical artifacts atomically after rechecking inputs. Include tool version, profile, config SHA-256, identity SHA-256, per-file SHA-256, diagnostics, and completeness counters. Sort semantically unordered records.

Separate phases.

- **lower** creates a bounded IR of functions, calls, import edges, aliases, property accesses, known literals, and configured sinks. Every fact has file, span, provenance, and precision.
- **solve** propagates inclusion constraints to a fixed point or limits for files, nodes, edges, iterations, call depth, alias fan-out, and wall time. Record the stopping budget.
- **report** emits proven findings and unknown for unresolved, unsupported, ambiguous, or budget-limited paths. Absence of a proven path is not safety when unknown exists.

Use records for FileRecord, Edge, and Unknown. Cache by profile, config SHA-256, file SHA-256, and tool version. Never reuse after a resolver-policy change.

Run parity before CI replacement.

    ./scripts/legacy-check.sh > legacy.json
    ./target/release/source-analysis build --config analysis.json --out new.json
    ./scripts/compare-analysis.ts legacy.json new.json --allow-order-only

Replay clean, defect, parser-error, generated-code, dynamic-import, and held-out fixtures. Compare findings, spans, reasons, exit codes, runtime, and unknown counts. Every mismatch needs a fixture and disposition.

## Output format

### Scorecard

| Dimension | Status (Ready / Partial / Missing / N/A) | Evidence | Gap / Risk |
|---|---|---|---|
| Shared parser and semantic model | <status> | <exact file:line and command> | <duplicate or unsupported behavior> |
| Deterministic identity and artifacts | <status> | <hash/profile/schema evidence> | <stale-cache risk> |
| Resolver coverage | <status> | <resolver config and fixture command> | <unresolved edges> |
| Bounded lower → solve → report | <status> | <IR, limits, and report evidence> | <nontermination risk> |
| Unknown propagation | <status> | <diagnostic/unknown fixture> | <false-green risk> |
| Legacy parity harness | <status> | <replay command and diff> | <unsafe replacement> |
| Performance budgets | <status> | <timings/memory command> | <CI cost> |

### Recommended design

1. Pin Rust, oxc, resolver, serde, and the profile schema.
2. Expose build, query, and resolve with stable JSON contracts.
3. Track canonical input paths and SHA-256 hashes.
4. Preserve parse and semantic diagnostics.
5. Resolve imports under named conditions and record ambiguity.
6. Lower modeled constructs into provenance-rich IR.
7. Solve with node, edge, depth, iteration, and time limits.
8. Emit unknown for dynamic indirection and exhausted budgets.
9. Sort output and publish atomically after input revalidation.
10. Keep legacy and new checkers side by side during parity.
11. Gate CI only after parity and unknown calibration.
12. Invalidate caches on tool or profile changes.

### What to do next

#### P0 — Prove now

- **Create a bounded artifact pilot**
  - **Target:** <binary entry point, profile, and fixture corpus>
  - **Action:** Implement parse, semantic indexing, resolver receipts, hashes, diagnostics, and unknown records without changing CI.
  - **Verify:** Run twice on clean workspaces and compare hashes, diagnostics, and unknown reasons byte-for-byte.

- **Run legacy parity**
  - **Target:** <legacy checker scripts and CI job>
  - **Action:** Compare findings, spans, exit codes, and uncertainty.
  - **Verify:** Run clean, defect, syntax-error, dynamic-import, and generated-code fixtures. Disposition every mismatch.

#### P1 — High-impact hardening

- Add bounded call-graph and points-to solving with phase telemetry.
- Add resolver fixtures for aliases, export conditions, cycles, declarations, and symlinks.
- Add schema versioning and cache invalidation tests.
- Run a held-out sample in shadow mode and measure precision, recall, runtime, and unknown rate.

#### Not yet — Skip for now

- Replacing all CI checkers before parity, calibration, and rollback are proven.
- Treating unresolved imports or budget exhaustion as no finding.
- Accepting unbounded interprocedural propagation.

### Exit gate

- Two clean runs yield identical artifact identity and stable records.
- Parity shows no unexplained finding, span, exit-code, or diagnostic mismatch.
- Every unsupported or budget-limited path emits unknown with span and reason.
- Shadow runs meet runtime and memory budgets without reducing legacy defect recall.

Offer to scaffold the P0 pilot, comparator, and shadow CI job on a branch without mutating production policy yet.

