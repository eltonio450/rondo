# Contributing to Rondo

Rondo collects portable, battle-tested AI engineering concepts and kits. Contributions should help another coding agent evaluate a real repository with concrete evidence.

## Propose or improve a concept skill

1. Start with a focused problem that can be audited in read-only mode.
2. Put the skill in `concepts/<slug>/SKILL.md` with YAML frontmatter containing a non-empty `name` matching `<slug>` and a non-empty `description`.
3. Make the file self-contained. Do not use relative Markdown links inside a skill. Explain the audit, evidence, scorecard, `P0`/`P1`/`Not yet` plan, guardrails, and verification path.
4. Cite exact files, lines, commands, and measured results. Mark missing evidence as unknown.
5. Keep examples generic and public. Never include proprietary company or client names, secrets, personal account information, or production data.
6. Add the skill to both `README.md` and `concepts/README.md` under the appropriate pillar.
7. Run the repository checks before opening a change.

The Software Factory and Agent Ground have the same public-confidentiality expectations. Preserve their local contracts and keep executable examples pinned to reviewed immutable commit SHAs.

## Required verification

```bash
node scripts/check-repo.mjs
```

The check must finish with zero errors. It validates skill count and frontmatter, self-contained links, documentation links, concept index coverage, and a privacy scan across tracked and untracked non-ignored files.
