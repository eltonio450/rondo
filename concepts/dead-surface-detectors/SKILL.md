---
name: dead-surface-detectors
description: Audit and design high-signal detectors for unused API fields and operations, UI props, single-value arguments, dead files, and dead exports with typecheck parity and explicit unknown reporting.
---

# Dead-Surface Detectors

AI-generated code leaves information-free surfaces that enlarge agent context and maintenance cost. Unused schema fields, operations, UI props, and exports can look dead while serving generated clients, reflection, or runtime registration. This concept combines static evidence with typecheck and consumer parity, reports uncertainty, and retires public surfaces only after runtime usage is checked.

## Guardrails

- **Audit read-only first.** Inspect schema definitions, generated clients, component call sites, exports, build manifests, typecheck configuration, and runtime instrumentation before changing or deleting a surface.
- Cite exact file:line evidence and commands such as rg -n, typecheck invocations, fixture replays, and telemetry queries. Never fabricate a consumer, absence, or successful check.
- A static candidate is not proof of safe removal. Generated code, reflection, string lookup, plugins, external clients, persisted documents, and runtime registration escape static discovery.
- Emit unknown when parsing, type checking, consumer discovery, generated artifacts, or runtime coverage is incomplete. An unknown public consumer blocks automatic deletion.
- Keep API and schema changes reversible. Require runtime observation and owner acceptance before removing a public field or operation.
- Never widen ignore lists without a reason, scope, owner, and regression fixture. Do not print secrets or user payloads.

## What to audit (read-only discovery)

1. Map schema/API definitions, generated types and clients, persisted documents, routes, and compatibility policy.
2. Inventory operations, fragments, inline fragments, aliases, variables, directives, introspection, and gateway boundaries.
3. Locate authoritative typecheck and code-generation commands and whether detector input is pre- or post-generation.
4. For UI components, enumerate prop declarations, defaults, spreads, HOCs, wrappers, slots, render props, and dynamic forwarding.
5. For functions, find declarations and every caller. Identify parameters always passed the same literal, including omitted/defaulted and aliased calls.
6. For files and exports, inspect package entry points, re-export barrels, dynamic imports, manifests, tests, registries, and side effects.
7. Separate source-only candidates from generated, external, runtime-observed, and unknown consumers.
8. Capture baseline counts, runtime, typecheck status, and known false positives on a fixed corpus.
9. Preserve source spans, consumer evidence, and a reason for every candidate or unknown.
10. Verify removal proposals have rollback, compatibility window, and owner sign-off.

## Reference architecture

Use one immutable syntax, scope, import/export, type, and consumer artifact with independent detector passes.

### Unused API or schema fields and operations

Parse definitions and all operation documents with the same grammar, validation, typecheck, and generation rules as CI. Resolve fragments, aliases, inline fragments, variables, directives, and generated documents before counting references. A candidate requires complete definition, static, generated, and runtime-observed sets. Emit unknown for external clients, introspection, dynamic documents, missing generation, invalid documents, or incomplete runtime windows. Deprecate and observe public surfaces before removal.

### Unused UI component props

Track declarations to actual reads after wrappers and spreads. A candidate requires no supported read, destructuring, rest spread, callback forwarding, or type-level contract. Dynamic spreads and untyped consumers produce unknown with declaration and search spans.

### Single-value function arguments

Collect all reachable call sites, defaults, omitted arguments, overloads, callbacks, and higher-order aliases. A candidate requires the same literal at every known call site and no dynamic or external caller. Distinguish a literal from an equivalent expression. Report caller spans and normalized literal before suggesting inlining.

### Dead files and exports

Combine static reachability with package entry points, manifests, side-effect imports, dynamic registries, and runtime observation. A knip-style report is a candidate inventory, not deletion authority. Unknown side effects or external importers remain unknown.

### Report pipeline

    ./detector build --config detector.json --out facts.json
    ./detector check --facts facts.json --typecheck-command '<repository command>' --out report.json
    ./detector diff --before baseline.json --after report.json

Each result contains surface, kind, status (candidate, used, unknown), definition, consumers, generated_inputs, runtime_window, reason, and remediation. Distinguish no static consumer found from no consumer exists.

## Output format

### Scorecard

| Dimension | Status (Ready / Partial / Missing / N/A) | Evidence | Gap / Risk |
|---|---|---|---|
| API/schema consumer discovery | <status> | <exact file:line and command> | <generated/external gap> |
| Typecheck and generation parity | <status> | <typecheck/codegen evidence> | <input mismatch> |
| UI prop and wrapper modeling | <status> | <declaration/consumer evidence> | <spread uncertainty> |
| Single-value argument proof | <status> | <caller inventory> | <dynamic caller risk> |
| File/export reachability | <status> | <entrypoint/registry evidence> | <side-effect risk> |
| Runtime observation and unknowns | <status> | <telemetry window/report> | <false deletion confidence> |
| Retirement and rollback discipline | <status> | <deprecation/owner/rollback evidence> | <compatibility impact> |

### Recommended design

1. Build detectors from one immutable source artifact.
2. Feed API analysis the exact documents used by typecheck and generation.
3. Resolve fragments, aliases, directives, wrappers, spreads, and re-exports.
4. Track source, generated, external, and runtime consumers separately.
5. Require complete evidence before labeling a public surface a candidate.
6. Emit unknown for dynamic documents, reflection, missing telemetry, and unsupported syntax.
7. Preserve definition and consumer spans.
8. Keep candidate, used, and unknown distinct in CI output.
9. Treat single-value arguments as abstraction candidates, not edits.
10. Combine reachability with manifests, registries, and side effects.
11. Deprecate and observe public fields before removal.
12. Keep fixtures for every prior false positive.

### What to do next

#### P0 — Prove now

- **Build a parity-backed API detector**
  - **Target:** <schema/operation inputs, generator, and typecheck job>
  - **Action:** Parse the same documents as typecheck, resolve fragments and generated clients, and emit candidate, used, and unknown records.
  - **Verify:** Replay valid, invalid, aliased, fragmented, generated, and dynamic-document fixtures. Compare with typecheck and runtime observations.

- **Create a safe candidate inventory**
  - **Target:** <detector report and removal workflow>
  - **Action:** Produce a ranked report with definition span, consumers, completeness, and rollback step. Make no deletion.
  - **Verify:** Two reviewers trace each top candidate and explain every unknown.

#### P1 — High-impact hardening

- Model wrappers, rest spreads, callback props, HOCs, registries, and package side effects.
- Add single-value argument fixtures for omitted/defaulted and higher-order calls.
- Add runtime observation joins with explicit windows and redacted identifiers.
- Add a knip-style dead-file/export pass after entry points and dynamic imports are inventoried.

#### Not yet — Skip for now

- Deleting public API or schema fields from a static-only report.
- Calling a missing static reference proof when external clients or runtime registration are unknown.
- Adding broad suppressions or ignore-all-spreads rules to reduce counts.

### Exit gate

- Typecheck and generation consume the same operation corpus as the detector.
- Every removal candidate has static evidence, runtime observation, and a reversible compatibility plan.
- Unknown cases remain visible and are not safe candidates.
- A held-out fixture set reproduces prior false positives with no silent regression.

Offer to scaffold the P0 parity detector and candidate-only report on a branch without deleting or deprecating anything yet.

