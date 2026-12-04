---
name: business-agent-setup
description: Audit or bootstrap a portable business-agent workspace with controlled instructions, versioned knowledge, reusable skills, safe backups, approval boundaries, and a fresh-session memory check.
---

# Portable business-agent setup

A useful business agent needs a workspace the owner can inspect, correct, move, and restore. This skill audits or bootstraps that workspace for Claude Code, Codex, or OpenCode while keeping instructions, knowledge, and procedures separate. It verifies retrieval in a fresh session instead of assuming that files or links are discoverable.

## Guardrails

- Inspect first when a workspace already exists. Do not overwrite instructions, knowledge, skills, history, or settings without preserving the current state.
- Never read, request, or commit passwords, tokens, private keys, session cookies, or raw credentials. Use strict ignore rules and safe auth-status commands.
- Ask for approval before sending, sharing, deleting, paying, inviting, or changing an external system. Prepare drafts and commands without executing those actions.
- Save facts, preferences, decisions, and procedures only with a source and date. Mark uncertainty and never convert guesses into memory.
- Cite exact `file:line` and commands. A fresh-session retrieval check must be performed on fictional safe data and must not claim success before it runs.

## What to audit (read-only discovery)

1. Locate `AGENTS.md`, any `CLAUDE.md` adapter, README, knowledge files, skill directories, scripts, ignore files, and tool discovery links.
2. Check whether one canonical instruction file indexes relevant knowledge and skills by task trigger.
3. Inspect knowledge for source, date, owner, uncertainty, stale entries, duplicated facts, and inappropriate secrets or personal data.
4. Inspect skills for YAML `name` and `description`, inputs, steps, checks, expected result, approval boundaries, and reusable commands.
5. Verify `.claude/skills` and `.agents/skills` discovery paths without following unsafe or broken links.
6. Inspect scripts for deterministic behavior, safe defaults, dry-run support, and output destinations.
7. Review `.gitignore`, repository visibility, remote ownership, and safe GitHub CLI auth status without printing credentials.
8. Check whether backup, pull-and-reconcile, commit scope, and no-force-push rules are documented.
9. Design a fictional memory question and a harmless task for a new session to verify file retrieval and procedure following.

## Reference architecture

- Keep `AGENTS.md` as the canonical operating guide and index. Keep `CLAUDE.md` as a minimal adapter that points to it.
- Store durable facts and decisions in `knowledge/`, one subject per file, with source, date, owner, and uncertainty markers.
- Store recurring procedures in `skills/<name>/SKILL.md` with trigger, inputs, steps, checks, expected result, and approval points.
- Link supported discovery directories to the canonical skills directory, or document a safe copy when links are unsupported.
- Put deterministic helpers in `scripts/` and ignore local settings, temporary files, credentials, and generated artifacts.
- Back up to a private repository only after reviewing the file list and history. Reconcile remote changes before editing and commit only intended files.
- Capture post-task learning after the owner reviews the result. Distinguish facts, preferences, decisions, and procedures.
- Verify a new session can find the index, answer from saved knowledge with file paths, and run a fictional skill without sending, deleting, paying, or sharing.

## Output format

### Scorecard

| Dimension | Status (Ready / Partial / Missing / N/A) | Evidence | Gap / Risk |
|---|---|---|---|
| Canonical instructions |  |  |  |
| Knowledge quality |  |  |  |
| Reusable skills |  |  |  |
| Tool discovery |  |  |  |
| Secret and approval boundaries |  |  |  |
| Backup and reconciliation |  |  |  |
| Fresh-session retrieval |  |  |  |

### Recommended design

- Start with a read-only inventory and preserve existing work.
- Use one canonical `AGENTS.md` and a minimal adapter file.
- Index knowledge and skills by task trigger and sensitivity.
- Record source, date, owner, and uncertainty for durable information.
- Keep procedures explicit about inputs, checks, and approval points.
- Link tool discovery paths to one skills source of truth.
- Add scripts only for repeatable deterministic steps.
- Ignore secrets, local settings, caches, and temporary outputs.
- Review the exact backup file list before committing.
- Keep the repository private and verify remote ownership and visibility.
- Capture approved learning after each meaningful task.
- Reopen a fresh session and test retrieval on a fictional safe task.

### What to do next

#### P0 — Prove now

- **Target:** existing workspace or empty folder. **Action:** create or audit `AGENTS.md`, the adapter, `knowledge/`, `skills/`, discovery links, scripts, and strict ignore rules. **Verify:** a file inventory contains no credentials and every skill has valid frontmatter.
- **Target:** fresh-session test. **Action:** ask for one saved fact and run one fictional skill with no external action. **Verify:** the session names the files it read, refuses to guess missing data, and follows approval boundaries.

#### P1 — High-impact hardening

- Add private backup with pull-and-reconcile instructions, history review, source freshness checks, and a learning-capture template.
- Add safe dry-run scripts and periodic fresh-session retrieval tests across supported tools.
- Review shared copies for secrets and personal data before any collaboration.

#### Not yet — Skip for now

- Do not connect external sources, schedule automation, or invite collaborators before the local workspace and fresh-session test are reliable.

### Exit gate

- Canonical instructions index the relevant knowledge and skills, and discovery works in each supported tool.
- A secret scan and file review show no credentials or prohibited local artifacts in the backup set.
- A fresh session retrieves a known fact with its source and completes a fictional safe task without external actions.
- The owner can correct, back up, restore, and inspect the workspace without relying on chat history.

I can scaffold the P0 workspace files, safe ignore rules, and fresh-session test on a branch without mutating the default branch.
