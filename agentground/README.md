[← Rondo hub](../README.md)

# Agentground

**From Claude to your own agent.** An English guide for Claude users who ask how to build their own agent: start with a brief in chat, set up a workspace in Claude Code, complete a real task, then organize knowledge, decisions, preferences and processes in readable files, with a private GitHub repository in your own account. Read, work, review, save and reuse the memory with a compatible agent. Tools and automation are optional.

**Plan et avancement v2 (20 oct. 2026) : [docs/plan-v2.md](docs/plan-v2.md).** Protocole de test utilisateur : [docs/user-test.md](docs/user-test.md).

**Historique v1 : [cadrage, corrections utilisateur et état livré](docs/brief.md).**

- Agent-runnable setup skill: [SKILL.md](SKILL.md) (`business-agent-setup`).
- Site: [agentground.netlify.app](https://agentground.netlify.app).
- Pages: home `/`, the memory architecture `/how-it-works/`, the guide `/guide/`, knowledge and process examples `/examples/`, `/faq/` with official sources. Public summaries: `/llms.txt` and identical `/llm.txt`. Other v1 URLs redirect (`netlify.toml`).
- Stack: Astro 7, TypeScript, local fonts, native interactions; static Netlify hosting.
- No account, backend, analytics SDK or visitor data storage.

## Develop and verify

Requires Node.js 22.22+ (Node 24 used for deployment).

```sh
npm ci
npm run dev
npm run check
npm run build
npm test
```

Playwright tests (desktop 1440 px and mobile 390 px) cover every page, no horizontal scroll at 320 px, the guide's four core steps and four options, prompt order, prompt length and safety rules, the home demo and its reduced-motion fallback, copy by mouse and keyboard with the clipboard fallback, real screenshot loading and zoom, the engine switch, the file explorer, FAQ anchors, official source hosts, v1 redirects, and private-name leaks. For a clean CI machine, install Chromium with `npx playwright install --with-deps chromium`. If another checkout already serves port 4321, run `PORT=4392 npm test`.

Earlier prompt versions were exercised on 20 October 2026 in a test folder for a fictional company: see [the test run](docs/research.md#v2-test-run--20-october-2026). The FAQ entry “How was this guide tested?” states what was tested and what was not. The 21 October prompt rewrite has not been run end to end.

Eleven real screenshots illustrate the brief, Code navigation, folder, the bar under the message box, permission request, GitHub sign-in and repository, file tree, skill, local routine form and GitHub history. Eight were captured through native Mac control, three through Aside. The routine form was cancelled without saving. Consent guidance and a verified fresh-session Codex retrieval result replace the final two planned screenshot slots. There are no unfinished placeholders. See [capture provenance and limits](docs/research.md#native-screenshot-capture--20-october-2026). Website tests verify image loading, zoom, closing and keyboard focus.

## Deploy

```sh
npm run check
npm run build
netlify deploy --dir dist --no-build --site <your-netlify-site-id>
```

This is a preview deploy and it prints a draft URL. Replace `<your-netlify-site-id>` with the site or project configured by the maintainer. Use an existing authorized Netlify login and keep credentials outside the repository. Production deployment follows the project review policy.

## Edit

- `src/styles/global.css`: design tokens, typography, reusable controls.
- `src/layouts/Layout.astro`: navigation, metadata, footer, copy behavior.
- `src/components/`: `Step`, `Prompt`, `Shot` (real screenshot or a labelled "Screenshot coming" slot), `Checklist`, `EngineSwap`, `RepoExplorer`, `MemoryDemo` (the animated home demo; static without JavaScript or with reduced motion).
- `src/data/prompts.ts`: the single source of every prompt (English, numbered steps, 350 words max; Git rules live once in the “Saving changes” section that the backup prompt adds to AGENTS.md).
- `src/data/guide.ts`, `shots.ts`, `engines.ts`, `examples.ts`: the four core steps and four options (also shown on the home page), screenshots, tools, example agents.
- `src/data/test-run.ts`: real outputs and the "what we tested" lines shown in the FAQ. Replace only with another real run.
- `src/pages/`: home, how it works, guide, examples, FAQ, 404, sitemap.

Before changing product claims, check the official source and record it in `docs/research.md`. Never show a mockup as a real screenshot. No private company data, names or accounts.

[Architecture](docs/architecture.md) · [Sources and adjacent projects](docs/research.md) · [Design and naming](docs/design.md)
