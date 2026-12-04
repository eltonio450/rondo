---
name: spec-to-code-formalism
description: Turn a product decision registry into executable specifications, mutation proofs, completeness checks, and trace conformance tests.
---

# Spec to Code Formalism

AI-heavy teams routinely turn an ambiguous product note into plausible code while silently dropping a decision, a legacy state, or a cross-domain event. Reviewers then verify syntax and examples instead of the behavior contract. This concept makes decisions explicit, gives each decision a formal and executable witness, and exposes disagreement between the model and production code. It is designed for SaaS domains such as orders, invoices, accounts, and resource workflows.

## Guardrails

- Start with a read-only audit. Inspect the decision registry, implementation, tests, database fixtures, CI scripts, and production-state exports before editing anything.
- Cite exact `file:line` evidence and the commands that produced it. Never claim a model check, trace replay, or completeness result that was not run.
- Keep model consistency separate from production-code conformance. TLC can prove that a TLA+ model satisfies its invariants while the implementation still diverges.
- Treat domain knowledge as bounded. Mark assumptions, unresolved decisions, and unknown legacy states explicitly. Do not invent business policy to make a model complete.
- Do not print secrets or use live writes during discovery. Use sanitized snapshots and read-only database access.

## What to audit (read-only discovery)

1. Locate product specifications, decision tables, status definitions, migrations, event schemas, handlers, and tests. Record exact paths and line numbers.
2. Inventory every decision as a stable identifier. Capture owner, source requirement, alternatives rejected, current state, and code and test paths.
3. Compare `decided` entries with `to_decide` entries. Flag decisions that have code but no recorded rationale, or rationale but no executable check.
4. Enumerate cross-domain events and their producers, consumers, payload versions, retry semantics, and idempotency keys.
5. Enumerate all persisted states from schemas and sanitized production data. Include legacy and orphan values that are still reachable.
6. Identify the implementation boundary for each transition and calculation. Record validation, authorization, transaction, and retry behavior.
7. Run the existing checker and tests in read-only mode. Capture command, exit code, duration, and artifact paths.
8. Check whether model traces can be replayed against real code using the same inputs, including legacy states.
9. Inspect CI for deterministic TLC versions, mutation jobs, trace tests, and failure artifact retention.
10. Stop and label the audit `Partial` when a required domain fact cannot be established from evidence.

## Reference architecture

Use a small, reviewable tree inside the owning domain.

```text
specs/<domain>/
  domain.yaml
  spec.md
  formal/<Domain>.tla
  formal/<domain>-clean.cfg
  formal/mutations/<decision-id>-break.cfg
  formal/traces/*.json
  scripts/check-spec.mjs
  scripts/run-tla.mjs
  tests/traceConformance.test.ts
```

`domain.yaml` is the decision registry. Every entry has a stable ID, an owner, a status of `decided` or `to_decide`, a normative statement, and explicit `code_paths` and `test_paths`. Cross-domain events list producer, consumer, schema version, and compatibility rule.

```yaml
name: invoice-authority
version: 1
entries:
  - id: IAM-001
    status: decided
    owner: billing
    rule: An issued invoice amount is immutable after payment.
    code_paths: [src/invoice/issue.ts, src/invoice/payment.ts]
    test_paths: [tests/invoice-authority.test.ts]
  - id: IAM-002
    status: to_decide
    owner: billing
    question: May a legacy draft be reissued after a currency change?
    code_paths: [src/invoice/reissue.ts]
    test_paths: [tests/invoice-reissue.test.ts]
events:
  - name: InvoiceIssued
    producer: invoice-service
    consumer: ledger-service
    schema_version: 2
    compatibility: additive-only
```

`spec.md` contains a decision matrix with columns `ID`, `Given`, `When`, `Then`, `Forbidden`, `Legacy states`, `Code path`, and `Test path`. Every row links to a registry ID. Keep examples representative and include invalid and retry cases.

The TLA+ model defines state variables, `Init`, actions, and invariants. Annotate each invariant with a machine-readable rule marker such as `\\* @rule IAM-001`. Keep transition guards and side effects explicit. Include legacy states in `Init` when sanitized production data proves they exist.

The clean configuration must check all invariants and require a minimum state floor. A mutation configuration changes exactly one guard, action, or invariant-relevant expression. Each mutation must fail with TLC exit code `12`; a clean run must exit `0` and report at least the declared distinct-state floor.

```text
# formal/invoice-authority-clean.cfg
INIT Init
NEXT Next
INVARIANTS TypeOK AmountImmutable CurrencyStable
CONSTANTS MaxInvoices = 3
PROPERTY DistinctStateFloor
```

`scripts/run-tla.mjs` pins the TLC version, runs clean and mutation configurations, preserves stdout and stderr, and returns nonzero on any unexpected exit code. It verifies clean `0`, mutation `12`, and the minimum distinct-state count parsed from a stable TLC summary. It must reject a mutation that changes more than one designated fault.

`scripts/check-spec.mjs` mechanically verifies that every registry ID appears in `spec.md`, has a model annotation, has at least one code path and test path, and has a mutation configuration when `status: decided`. It also rejects duplicate IDs, dangling paths, unknown event versions, and `to_decide` entries presented as settled behavior.

`tests/traceConformance.test.ts` loads model witness traces and replays each action through the production boundary. Assert observable state after every step, error class, emitted event, and idempotency result. Include traces that start from legacy database states. These tests answer whether production conforms to the model. They do not replace TLC model checking.

A CI job runs `node scripts/check-spec.mjs`, then the pinned clean TLC run, then every mutation, then trace conformance. Persist the failing trace and model output as artifacts. Exit codes are `0` for all proofs, `1` for completeness or conformance failure, and `12` only for an intentionally failing mutation process. The wrapper must translate an unexpected raw `12` from a clean run to `1`.

## Output format

### Scorecard

| Dimension | Status (Ready / Partial / Missing / N/A) | Evidence | Gap / Risk |
|---|---|---|---|
| Decision registry | Missing | `specs/<domain>/domain.yaml:1` | Decisions can disappear between prose and code. |
| Decision matrix | Partial | `spec.md:1-40` | Invalid and legacy cases are under-specified. |
| Formal model | Missing | `formal/<Domain>.tla:1` | No executable safety argument exists. |
| One-fault mutations | Missing | `formal/mutations/` | Vacuous or weak invariants may pass. |
| Completeness checker | Missing | `scripts/check-spec.mjs:1` | Registry drift is found manually. |
| Trace conformance | Missing | `tests/traceConformance.test.ts:1` | Model and implementation can silently diverge. |
| CI evidence | Partial | `.github/workflows/spec.yml:1` | Exit-code and artifact policy needs proof. |

### Recommended design

- Make `domain.yaml` the append-only registry of decisions and event contracts.
- Give every decision a matrix row, model rule, code path, test path, and owner.
- Put proven legacy states in `Init`, with a source and sampling date.
- Keep one clean configuration and one single-fault mutation per decided rule.
- Require clean TLC exit `0`, mutation exit `12`, and a distinct-state floor.
- Pin the TLC distribution and record its version in CI artifacts.
- Make `check-spec` fail on missing links, duplicate IDs, and unresolved claims.
- Replay model traces through the same public boundary used by production callers.
- Assert events, errors, retries, and persisted state after every replay step.
- Run model consistency and production conformance as separate CI stages.
- Publish a compact scorecard with exact evidence for human review.

### What to do next

#### P0 — Prove now

- **Target:** `specs/<domain>/domain.yaml`, `spec.md`, and a sanitized legacy fixture. **Action:** Register the five highest-risk decisions and every observed persisted state. **Verify:** `node scripts/check-spec.mjs` reports zero dangling IDs.
- **Target:** `formal/<Domain>.tla` and `formal/<domain>-clean.cfg`. **Action:** Encode types, transitions, and three safety invariants with `@rule` markers. **Verify:** `node scripts/run-tla.mjs --config formal/<domain>-clean.cfg` exits `0` and meets the state floor.
- **Target:** `formal/mutations/` and `scripts/run-tla.mjs`. **Action:** Add one deliberate fault per decided rule. **Verify:** Each mutation exits `12`, while the clean configuration remains `0`.
- **Target:** `tests/traceConformance.test.ts`. **Action:** Replay clean and legacy-start traces through production code. **Verify:** State, events, errors, and retries match at every step.

#### P1 — High-impact hardening

- Add event schema compatibility checks and idempotency traces.
- Retain TLC and conformance artifacts for every pull request.
- Add a review rule requiring owners to resolve every `to_decide` entry before release.

#### Not yet — Skip for now

- Do not model the entire product before proving one bounded domain.
- Do not treat a green TLC run as proof that production code conforms.
- Do not add abstract invariants without a failing one-fault mutation.

### Exit gate

1. `check-spec` exits `0` with no missing IDs, paths, or event contracts.
2. The clean model exits `0` and meets its declared distinct-state floor.
3. Every one-fault mutation exits `12` and identifies the violated rule.
4. Trace conformance passes for current and legacy-start traces against the production boundary.

I can scaffold the P0 registry, model wrapper, mutation set, and trace harness on a branch without mutating the working tree yet.
