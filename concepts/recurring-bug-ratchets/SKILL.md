---
name: recurring-bug-ratchets
description: Convert recurring incidents and review findings into permanent mechanical checks whose baseline only improves.
---

# Recurring Bug Ratchets

AI-heavy teams repeatedly rediscover the same defects because an incident fix lives in one patch, one reviewer memory, or one prompt. Mixed identifiers, missing authorization, unsafe migrations, null omissions, and leaky boundaries return under new names. This concept mines evidence, defines bug classes, and installs ratchets that make recurrence mechanically harder while allowing the baseline to improve only monotonically.

## Guardrails

- Audit incidents, bug-fix changes, review findings, tests, and CI in read-only mode before proposing a rule.
- Cite exact `file:line`, issue or incident artifact path, and command output. Never fabricate a recurrence count or claim a clean baseline without running the checker.
- Use sanitized data and never print secrets. Review findings are evidence of a risk pattern, not proof that every similar line is defective.
- Scope each rule to a concrete failure mechanism. A ratchet must explain its false-positive escape hatch and its owner.
- Preserve domain honesty. If a class cannot be detected mechanically yet, label it `Partial` and retain a regression scenario while researching a detector.

## What to audit (read-only discovery)

1. Collect recent incidents, bug-fix pull requests, reverted changes, escaped regressions, and agent review findings.
2. Normalize each finding into trigger, violated invariant, affected boundary, failure impact, and detection opportunity.
3. Cluster recurring classes such as mixed IDs, missing authorization guards, unsafe migrations, null or omission handling, and boundary leaks.
4. Count independent occurrences and record the time window, affected paths, test coverage, and whether an existing check missed them.
5. Inspect type definitions, AST utilities, lint configuration, migration scripts, CI invariants, and regression suites.
6. Establish a baseline artifact with a schema version, commit identifier, detector version, findings, and allowlist rationale.
7. Run detectors against the baseline and current tree. Capture counts and exact diagnostics.
8. Inject one representative defect per class in a disposable fixture. Verify the detector fails for the right reason.
9. Check that fixes reduce the count and that adding new findings cannot silently raise an accepted baseline.
10. Review every allowlist entry for owner, expiry, exact path or symbol, and a linked regression test.

## Reference architecture

Use a dedicated ratchet directory with stable machine-readable output.

```text
quality/ratchets/
  manifest.yaml
  baselines/<detector>-baseline.json
  detectors/brand-ids.mjs
  detectors/auth-guards.mjs
  detectors/migrations.mjs
  detectors/null-boundaries.mjs
  detectors/leaky-boundaries.mjs
  fixtures/<class>/*.ts
  tests/ratchets.test.ts
  scripts/run-ratchets.mjs
```

`manifest.yaml` defines detector name, class, owner, scope, command, baseline path, severity, allowlist policy, and required regression fixture. Each baseline stores `detector_version`, `schema_version`, `base_revision`, `count`, and findings with stable fingerprints.

The monotone rule is simple. Let `current_count` be the detector count and `baseline_count` the accepted count. CI passes when `current_count <= baseline_count`, and the command exits `1` when the count increases or a new fingerprint appears. A deliberate cleanup may lower the baseline in the same change. A baseline cannot be raised to hide a regression. Exit `0` means no increase, exit `1` means ratchet violation, and exit `2` means detector or baseline corruption.

For mixed identifiers, define nominal types such as `UserId`, `OrderId`, and `ResourceId` at the boundary. The AST detector flags raw strings crossing a branded boundary, unsafe casts, and comparisons between incompatible brands. It permits parsing and explicit conversion functions whose names and return types are declared in the manifest.

For missing authorization, identify protected commands and require a guard before mutation. The detector resolves call graphs where practical and otherwise enforces a narrow annotation plus a test fixture. It must report the protected symbol and the missing guard at `file:line`.

For unsafe migrations, inspect migration AST and SQL for destructive operations, missing backfills, non-null additions without defaults, and irreversible transforms. Require a staged expand, backfill, contract pattern or an explicit human-owned exception with rollback evidence.

For null and omission bugs, inspect schemas, serializers, DTOs, and merge logic for optional fields whose omission changes meaning. Require explicit tri-state handling where `missing`, `null`, and a value differ. Regression fixtures must cover each case.

For boundary leaks, detect internal model types or unvalidated input crossing API, persistence, or event boundaries. Require a parser, schema validation, or documented adapter. Keep the detector focused on data flow and avoid style-only warnings.

`tests/ratchets.test.ts` runs every detector on clean fixtures and one-fault fixtures. It verifies that the clean fixture passes, the injected defect fails with a stable fingerprint, the remediation lowers the count, and an attempted baseline increase exits `1`. Store reports as CI artifacts.

Run ratchets on changed paths for fast feedback and on the complete scope in CI. A scheduled full run catches drift from generated code or dependency upgrades. Baselines are reviewed as code, with an owner and expiry on every exception.

## Output format

### Scorecard

| Dimension | Status (Ready / Partial / Missing / N/A) | Evidence | Gap / Risk |
|---|---|---|---|
| Incident mining | Partial | `quality/ratchets/manifest.yaml:1` | Classes may be based on anecdotes rather than a normalized corpus. |
| Stable detectors | Missing | `quality/ratchets/detectors/:1` | Recurrence remains dependent on reviewer memory. |
| Monotone baselines | Missing | `baselines/*-baseline.json:1` | CI could hide new findings by raising the baseline. |
| Regression fixtures | Partial | `fixtures/:1` | Some classes lack a one-fault proof. |
| Exception governance | Missing | `manifest.yaml:1` | Allowlists can become permanent blind spots. |
| CI enforcement | Partial | `scripts/run-ratchets.mjs:1` | Exit-code and artifact handling need verification. |

### Recommended design

- Mine incidents and review findings into invariant-based bug classes.
- Start with mixed IDs, authorization, migrations, null semantics, and boundary leaks.
- Give every detector a scope, owner, version, severity, and fixture.
- Store stable fingerprints so moved code does not erase recurrence history.
- Pass only when current findings are less than or equal to the baseline.
- Lower baselines with cleanup evidence, never raise them to silence failures.
- Make detector failures actionable with exact `file:line` and failure mechanism.
- Use nominal ID brands and explicit conversion functions at boundaries.
- Require protected-command guards and migration safety patterns.
- Test missing, null, and value states where omission has meaning.
- Review allowlists with owner and expiry, then delete them when fixed.
- Run fast changed-path checks and a complete scheduled sweep.

### What to do next

#### P0 — Prove now

- **Target:** `quality/ratchets/manifest.yaml` and the incident corpus. **Action:** Classify the five most frequent concrete bug mechanisms and assign owners. **Verify:** Each class has at least two independent evidence records or is marked `Partial`.
- **Target:** `detectors/brand-ids.mjs` and `fixtures/mixed-ids/`. **Action:** Detect one incompatible identifier crossing a boundary. **Verify:** The clean fixture exits `0`, the injected defect exits `1`, and the diagnostic names `file:line`.
- **Target:** `scripts/run-ratchets.mjs` and one baseline. **Action:** Enforce `current_count <= baseline_count` and stable fingerprints. **Verify:** An artificial new finding exits `1`; a cleanup lowers the baseline without changing scope.
- **Target:** `tests/ratchets.test.ts`. **Action:** Add one regression fixture for each selected class. **Verify:** Every fixture fails before the fix and passes after it.

#### P1 — High-impact hardening

- Add authorization, migration, null-semantics, and boundary detectors behind the same contract.
- Require CI artifact retention for baseline diffs and detector reports.
- Add expiry checks that fail on stale allowlists.

#### Not yet — Skip for now

- Do not install dozens of broad lint rules before proving recurrence and signal.
- Do not raise a baseline to unblock a build without a documented cleanup.
- Do not replace a detector with a prompt that has no deterministic failure signal.

### Exit gate

1. Each selected bug class has a normalized evidence record, owner, detector, and regression fixture.
2. CI fails on any new fingerprint or count increase and exits `0` after a verified cleanup.
3. One-fault fixtures fail for the intended reason and remediation removes the finding.
4. Every exception has exact scope, owner, expiry, and a passing regression test.

I can scaffold the P0 manifest, first detector, baseline schema, and regression fixtures on a branch without mutating the working tree yet.
