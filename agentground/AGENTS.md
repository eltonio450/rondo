# Agentground in `eltonio450/rondo/agentground`

- English educational Astro site. Public output; never include private company data.
- Canonical source: `src/`; editorial references and architecture in `docs/`.
- Use the shared design system. Keep pages responsive and keyboard accessible.
- Verify vendor claims against official documentation. Cowork is agentic; explain tradeoffs accurately.
- Memory-workspace tutorial uses shared `main`, without PRs, with conflict handling and selective commits.
- Access external services using CLI/API from the terminal.
- Run `npm run check`, `npm run build`, and relevant Playwright journeys before deployment.
- Keep changes within `eltonio450/rondo/agentground/`; deploy with the Netlify CLI only when requested.
## Human–agent collaboration

- Start by stating the expected outcome and an observable review criterion; work autonomously through verification and ask only when blocked or when a material decision is required.
- Separate verified facts, assumptions, and proposals. Adapt effort to uncertainty; parallelize only independent work and preserve unrelated local changes.
- In the handoff, lead with the verified result and rationale. Put the initial context immediately before the final action or question; end with one precise question or next action, not a progress log.
- For visual work, inspect the actual target size and interaction. Preserve machine-readable formats, schemas, and user-supplied structure exactly.
