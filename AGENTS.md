# AGENTS.md

Rondo is a public collection of AI engineering concepts, a Git-native Software Factory, and the Agent Ground business-agent kit. Keep every contribution portable, evidence-based, and safe to publish.

## Repository map

- `concepts/` contains 13 self-contained audit and playbook skills.
- `software-factory/` contains the Git-native protocol, Node 24 Action, install guides, and seven maturity skills.
- `agentground/` contains the portable business-agent tutorial and public site.
- `scripts/` contains dependency-free repository checks.
- `SECURITY.md` documents the project security model.

## Public contribution rules

- Never commit proprietary company or client names, internal product names, personal account information, credentials, tokens, private keys, or production data.
- Keep skills read-only by default, cite exact evidence, and mark unknowns instead of guessing.
- Preserve immutable reviewed commit SHA pinning for executable examples and third-party Actions.
- Keep `AGENTS.md` and `CLAUDE.md` identical wherever both exist.

## Verification

```bash
find . \( -name node_modules -o -name dist -o -name .astro \) -prune -o -name '*.mjs' -print0 | xargs -0 -n1 node --check
cd software-factory/action && npm run test:coverage
cd ../..
node scripts/check-repo.mjs
cd agentground && npm ci && npm run check && npm run build
```
