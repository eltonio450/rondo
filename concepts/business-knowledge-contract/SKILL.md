---
name: business-knowledge-contract
description: Discover missing or contradictory business rules before an AI-heavy epic, obtain answers from the real domain owner, and promote sourced decisions into versioned contracts and traced tests.
---

# Business knowledge contract

AI coding agents can implement a coherent rule that is still wrong for the business. The gap appears when domain knowledge is implicit, contradictory, or trapped in conversations. This concept scans the planned work against documentation and code, asks a small set of plain-language questions to the real owner, and turns sourced answers into versioned contracts and tests.

## Guardrails

- Start with read-only discovery of the epic, docs, code paths, tests, and existing decisions.
- Never guess an unanswered business rule. Mark it unknown and route it to the real domain owner.
- Ask 5–15 short questions one at a time or through an approved async handoff. Record owner, source, date, and scope for every answer.
- Cite exact `file:line`, command, document, or owner response. Never present an inference as a decision.
- Keep contracts free of credentials and unnecessary personal or customer data. State conflicts and stale sources explicitly.

## What to audit (read-only discovery)

1. Read the epic objective, acceptance criteria, affected modules, data model, and existing tests.
2. Search documentation, schemas, validation code, feature flags, policies, and operational procedures for the relevant terms and rules.
3. Build a rule matrix with source, date, owner, scope, implementation location, and confidence.
4. Identify missing definitions, contradictory thresholds, exceptions, precedence, time zones, actors, and lifecycle states.
5. Compare the rule matrix with current behavior and test coverage. Record mismatches with exact evidence.
6. Draft 5–15 plain-language questions, ordered by implementation risk and answerability.
7. Route each question to the domain owner, recording the response without paraphrasing away conditions.
8. Mark decisions, facts, preferences, and procedures separately, then propose contract and test updates.

## Reference architecture

- Keep an epic knowledge brief with scope, terms, open questions, and a rule matrix.
- Store each resolved rule as a versioned contract with stable identifier, owner, source, effective date, examples, exceptions, and superseded version.
- Link contract identifiers from implementation comments, validation code, fixtures, and tests.
- Encode executable examples for normal, boundary, exception, and conflicting-input cases.
- Add a contradiction check that flags two active rules with overlapping scope and incompatible outcomes.
- Require owner review when a contract changes. Preserve history rather than overwriting the prior decision.
- Keep unanswered questions as explicit blockers or human escalations in the epic state.
- Re-run the scan when scope, policy, data model, or owner changes.

## Output format

### Scorecard

| Dimension | Status (Ready / Partial / Missing / N/A) | Evidence | Gap / Risk |
|---|---|---|---|
| Source inventory |  |  |  |
| Rule matrix |  |  |  |
| Owner answers |  |  |  |
| Contradiction handling |  |  |  |
| Versioned contracts |  |  |  |
| Traced tests |  |  |  |
| Change governance |  |  |  |

### Recommended design

- Scan the epic before implementation begins.
- Use a stable vocabulary and identify ambiguous terms.
- Record every rule with source, owner, date, and scope.
- Ask only the highest-risk unanswered questions first.
- Preserve the owner’s conditions and examples verbatim where useful.
- Separate facts, decisions, preferences, and procedures.
- Give each contract a stable identifier and version.
- Link contracts to code, fixtures, and tests.
- Test normal, boundary, exception, and conflict cases.
- Detect overlapping active rules automatically.
- Keep unresolved questions visible in workflow state.
- Re-audit when a contract or scope changes.

### What to do next

#### P0 — Prove now

- **Target:** the next technical epic and its source corpus. **Action:** build a rule matrix and draft 5–15 owner questions. **Verify:** every affected rule is marked sourced, contradictory, or unanswered.
- **Target:** one high-risk rule. **Action:** record the owner answer as a versioned contract and add traced executable examples. **Verify:** tests fail when the contract example is intentionally violated.

#### P1 — High-impact hardening

- Add contradiction linting, contract review ownership, effective dates, and supersession links.
- Add a recurring scan for changed terms, policies, schemas, and uncovered contract identifiers.
- Report unresolved rules as explicit blockers in the epic workflow.

#### Not yet — Skip for now

- Do not let the agent fill gaps from intuition, broad web searches, or a single ambiguous comment.

### Exit gate

- Every in-scope rule has a source and owner or is an explicit unanswered blocker.
- Contradictions are resolved, scoped, or represented as a documented decision.
- High-risk contracts have executable examples linked to passing tests.
- A fresh scan reports no unowned rule changed by the implementation.

I can scaffold the P0 rule matrix, question set, contract template, and traced-test pilot on a branch without mutating the default branch.
