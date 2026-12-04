# Research notes

## Prompt sanity runs — 21 October 2026

The `claude` CLI could not run (expired sign-in), so fresh Claude Code subagents stood in for a beginner's session, in empty temporary folders, with a fictional brief (Fournil & Co, 6 bakeries) and no Git, network or installs.

- **Create, first wording:** all files and both relative links created. Notes: no home for open questions, unclear dates, empty `scripts/` lost by Git, no link fallback, "check that Claude Code lists them" impossible in the same session. All five fixed in `prompts.ts`.
- **Create, revised wording:** 11 files, `knowledge/open-questions.md`, `scripts/.gitkeep`, both links, and a 4-step check of skills in a new session. Remaining minor ambiguities: where the first task goes, company facts vs `AGENTS.md`, per-file vs per-fact dates (fixed: "each fact").
- **Recall, in a separate session with no history:** answered from `knowledge/weekly-sales-report.md`, cited each file, listed gaps without guessing, followed the skill on invented data. Note: "harmless example" clashed with the skill's "never guess numbers"; now "a small made-up example, labelled as a sample".
- Not run: backup (Git/GitHub), first task, extras, the real desktop app.

## Native screenshot capture — 20 October 2026

Eleven real screenshots are in `public/shots/`, referenced by `src/data/shots.ts`.
Eight were captured through native computer control in Claude **2.42304.2** and Finder; GitHub sign-in, the demo repository and its commit history were captured with **Aside**.
Captures are cropped, resized and encoded as WebP. At the user’s request, the two GitHub views were recaptured with temporary display-only privacy styles: the owner’s avatar is hidden and the username covered by an opaque grey block. File names, commit messages, hashes and results are unchanged; no GitHub account or repository data was modified. No generative image editing was used.

| File | Actual evidence | Limit |
| --- | --- | --- |
| `brief.webp` | Beginning of an Agent brief generated in Claude Chat with the current prompt and a fictional scenario | Excerpt, not an export of personal chat history; long lines scroll horizontally in Claude's code block |
| `code-tab.webp` | Actual sidebar navigation with the `</>` Code button selected | Cropped before the session list |
| `folder.webp` | Trust dialog for the empty `<temp-dir>/my-agent` folder | Temporary demo path, not the recommended permanent storage location |
| `paste-bar.webp` | Bottom bar of Claude Code’s composer, showing **This computer** and the `my-agent` folder. Cropped on 21 October 2026 from the earlier `create-pasted.webp`, which showed a prompt wording since replaced | Shows where to check the folder before sending, not the prompt itself |
| `permission-request.webp` | Actual permission request to make demo scripts executable and create the `.claude/skills` and `.agents/skills` links | Captured before approval; **Allow once** was then selected from the dropdown |
| `github-login.webp` | Actual GitHub sign-in page in Aside, with empty fields | No successful authentication or device-code approval demonstrated |
| `github-repo-anonymous.webp` | The existing fictional-company private repository at `902efe4`, including its Private badge and files | Captured after the user signed into Aside; not a newly created repository |
| `github-history-anonymous.webp` | Six commits visible in that repository’s GitHub history | Viewing history only; no restore action performed |
| `tree.webp` | Finder view of the existing fictional-company test repository, cloned as `currency-agent`, revision `902efe4` | Captures existing files, not a new execution of the revised prompt |
| `skill.webp` | `weekly-currency-note/SKILL.md` created in the new local demo, open in Claude's file viewer | Shows the saved file, not a fresh-session invocation; distinct from the earlier `currency-note` example |
| `schedule.webp` | Filled local weekly routine form with a demo folder | Cancelled and discarded; no routine created or scheduled run verified |

Public crops exclude personal sidebars, email addresses, the account menu and real company data. The GitHub captures conceal the owner’s handle and avatar. The nine other images were inspected again and contain no visible personal identity. New asset filenames prevent reuse of previously cached image URLs. All eleven published screenshot slots now contain real images. Service consent uses a clearly labelled explanatory panel; the other-engine section uses a summary of the real read-only Codex check below. Neither is presented as a screenshot.

Aside initially had no GitHub browser sign-in (the private test repository returned an unauthenticated 404); the GitHub CLI could read and clone it. The user then completed sign-in in Aside, allowing the repository and history captures. No CLI credentials were transferred into the browser. The CLI independently confirmed private visibility, branch `main`, HEAD `902efe47b9157b1f25ee446fede86f7f122e79de` and the root file list. Native capture resumed after the user unlocked the Mac. Native access to iTerm and OpenWork was rejected by the computer-control tool; neither interface was captured.

The revised creation prompt ran in `<temp-dir>/my-agent`, with an explicit local-only override: no external accounts, installation, repository creation, push, messages, invitations, payments or scheduling. Claude created 11 files, fixed a macOS shell issue in its generated checker, reported 24 memory checks passing and detected the new skill in the same session. The resulting files and two skill links were observed. Git initialization, commits and GitHub publishing were excluded from that creation run. A separate fresh-session Codex retrieval check followed, as recorded below. The current brief prompt was separately run in Claude Chat with only the supplied fictional context. These limited runs do not establish an end-to-end pass of the revised workflow.

## Final publication — 20 October 2026

Original release: source `<initial-commit>`, published with the user’s authorization; that deployment was subsequently removed for privacy. Astro check: zero errors/warnings/hints; build passed. Playwright: 48 passed, two desktop-only keyboard cases intentionally skipped on mobile. Independent review and Aside visual check passed. All nine checked routes and eleven WebP files returned HTTP 200 with SHA-256 hashes identical to the tested build.

## Screenshot anonymization — 20 October 2026

At the user’s request, source `<release-commit>` replaces both GitHub images with fresh privacy-masked captures and labels that treatment in their captions. Independent visual review confirms no user avatar or username remains; all nine other images were checked too. Astro check/build passed and all four screenshot tests passed on desktop/mobile.

[Anonymized production](https://<anonymized-preview>--agentground.netlify.app/guide/) (`<anonymized-preview>`): all nine checked routes and eleven images match the tested build. Old image paths return 404. The previous unmasked deployment `<previous-deploy>` was removed through the Netlify CLI; its guide and both original image URLs now return 404. The source history remains unchanged.

## Fresh-session memory retrieval — 20 October 2026

- **Runtime:** Codex CLI `0.163.0-alpha.10.2`, default model `gpt-6.1-sol`; `codex exec --ignore-user-config --ephemeral --sandbox read-only --skip-git-repo-check --cd <temp-dir>/my-agent`. Existing authenticated account; no new connection configured.
- **Task:** read only this fictional folder, identify company/team/currencies, preferences, weekly process and permission boundary; distinguish session-listed skills from filesystem-only discoveries. No file changes, external-service queries or process execution requested.
- **Observed:** exit 0; the agent used local `rg`, `cat` and `ls` only. It read `AGENTS.md`, the routed knowledge files and `skills/weekly-currency-note/SKILL.md`. It correctly reported a kitchen-equipment importer, three-person operations team (whether the user is included remains unknown), USD/CNY purchases, concise English, four-decimal rates and a draft-only weekly process. It retained the recorded uncertainties.
- **Discovery:** the response explicitly reported `weekly-currency-note` in its session skill catalog; both `.agents/skills` and `.claude/skills` resolve to `skills/`. The [official skills documentation](https://learn.chatgpt.com/docs/build-skills), fetched again for this check, confirms `.agents/skills` discovery and symlink support.
- **Limits:** this proves retrieval and skill discovery in a fresh CLI session. No revised currency-note execution, desktop-engine capture, Google consent or complete revised end-to-end workflow was tested. Model processing still uses the provider; “read-only” describes local actions.

Selected actual response excerpts:

> **Response style:** concise English; exchange rates to four decimals. (`AGENTS.md`)
>
> **Project skills available to this session:** “weekly-currency-note” is explicitly listed in the session’s skill catalog; its local declared name matches. (`skills/weekly-currency-note/SKILL.md`)

## Second content audit — 20 October 2026

Official pages re-read with `curl`; narrow corrections to the FAQ, guide and copyable prompts:

- **Scheduling:** local catch-up covers the latest missed run within seven days. The local form has two layouts: **Only on this computer** under **Advanced settings**, or at the top. Cloud recurring schedules have a one-hour minimum interval; API and GitHub triggers are separate. Prompts now verify the working folder and test the saved task through **Run now**. [Local tasks](https://code.claude.com/docs/en/desktop-scheduled-tasks), [cloud tasks](https://code.claude.com/docs/en/routines).
- **Windows:** opening a local Code session does not require Git, but this guide's versioned-memory workflow does; step 3 installs it. [Desktop quickstart](https://code.claude.com/docs/en/desktop-quickstart).
- **Observed desktop labels:** Code is in the sidebar beside a combined Chat and Cowork mode. The local environment reads **This computer**, and the folder menu reads **Folder: Choose folder…** → **Open folder…**. Guide copy now accommodates this UI and the documented **Local** label.
- **Observed scheduling UI (Claude 2.42304.2):** **More navigation items → Routines → New routine → Local** opens **New local routine**, with Name, Description, Instructions, Permissions (Manual), Model (Default), Folder and Manual/Hourly/Daily/Weekdays/Weekly/Custom scheduling. The form says the computer must be awake and online and describes a randomized delay of several minutes. Guide and FAQ preserve the older documented **Scheduled → New task** paths. This observation is of an unsaved form: no persistent routine was created and scheduled execution was not verified.
- **Portable setup:** require skill `name` and `description`, with a lowercase-hyphen name matching its folder; add `.gitignore` before committing; check any existing remote's owner and visibility. A colleague reopens the cloned repository in a new session to load its instructions. [Codex skills](https://learn.chatgpt.com/docs/build-skills), [OpenCode skills](https://opencode.ai/v2/docs/skills), [Claude memory](https://code.claude.com/docs/en/memory).
- **Codex:** Free and Go desktop access is subject to rollout; added the qualifier. Current app/platform and paid-price claims confirmed. [Pricing](https://learn.chatgpt.com/docs/pricing), [desktop app](https://learn.chatgpt.com/docs/app).
- **OpenCode:** documented OpenAI subscription sign-in is Plus/Pro. Free-model data policies differ: some permit improvement use, others state no training. Replaced blanket wording. Anthropic subscription access through third-party apps remains prohibited. [Providers](https://opencode.ai/docs/providers), [hosted-model privacy](https://opencode.ai/docs/zen), [Anthropic authentication rules](https://code.claude.com/docs/en/legal-and-compliance).
- **GitHub recovery:** describe Desktop's revert as a new reversing commit, then push; removed the overbroad website “no restore button” claim. [Revert a commit](https://docs.github.com/en/desktop/managing-commits/reverting-a-commit-in-github-desktop).
- **Reconfirmed:** Claude paid-plan inclusion and displayed prices; supported desktop platforms; GitHub Free private repositories. [Claude pricing](https://claude.com/pricing), [installation](https://support.claude.com/en/articles/10065433-installing-claude-desktop), [GitHub plans](https://docs.github.com/en/get-started/learning-about-github/githubs-plans).
- **ECB example:** the 9/16 October USD and CNY rates, percentage changes, purchase-cost effects and Friday's largest daily moves match the [official 90-day XML](https://www.ecb.europa.eu/stats/eurofxref/eurofxref-hist-90d.xml). That rolling source will eventually stop containing these dates.

Home, memory explanation, illustrative workspaces and `llms.txt` were consistent. Removed duplicated test-limit wording from the guide. This audit does **not** establish an end-to-end pass of the revised prompts; original-run evidence below remains distinct.

Password recovery now requires changing the exposed password and inspecting known saved copies, without promising erasure from every history. The setup prompt remains below the existing 200-word limit.

Validation with the first eight images: `npm run check` (0 errors, warnings or hints), `npm run build`, and Playwright (48 passed, two intentional mobile keyboard skips). After adding GitHub sign-in as the ninth image, check/build and the four desktop/mobile screenshot tests passed again. Those tests check loading, zoom, closing and desktop focus restoration. Aside also rendered the guide and its Code screenshot dialog correctly.

[Review preview](https://<preview-deploy>--agentground.netlify.app/guide/), source `<review-commit>`: nine deployed routes and nine image files returned HTTP 200 and matched the local build byte for byte. Preview verification used Aside. Production was not changed.

## Memory-first revision — 20 October 2026

Rechecked official sources with HTTP requests for the ownership and memory explanation:

- [Claude Code memory](https://code.claude.com/docs/en/memory) (`.md` endpoint): instruction loading is distinct from arbitrary knowledge files; instructions are context, not guaranteed enforcement. Route to relevant files and test retrieval in a new session.
- [Claude Code data usage](https://code.claude.com/docs/en/data-usage#local-claude-code-data-flow-and-dependencies): local execution still sends context to the model over the network. File ownership does not mean offline inference; handling depends on the provider/account.
- [Git version control](https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control), [recording changes](https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository), [GitHub repositories](https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories): selected commits constitute history; private remotes belong to personal or organization accounts. Push/pull synchronizes copies, not live editing.
- [Removing sensitive data](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository): deleting a current file is not history erasure. Provider conversations are a separate storage mechanism.
- [Codex app](https://learn.chatgpt.com/docs/app) rechecked: current docs place ChatGPT and Codex in the same desktop app. Do not replace this with older app assumptions.
- [llmstxt proposal](https://llmstxt.org/index.md): H1, summary blockquote, context, H2 sections with link lists. Added `/llms.txt`, an identical `/llm.txt` alias, and a `rel="describedby"` link. This is a public information convention, not a crawling, security or training control.

Guide/prompts revised for knowledge capture, maintenance and fresh-session retrieval. **No new end-to-end agent setup run**: the real outputs below belong to the earlier wording. Website checks validate the site and interactions only.

## v2 fact check — 20 October 2026

Official pages fetched on **20 October 2026** with `curl` (help.openai.com through search extracts; it blocks scripts). Facts that changed the v2 plan are marked **changed**.

### Anthropic

- **Code tab**: Chat, Cowork and Code tabs in the desktop app; Code needs no terminal and no Node. Open a folder: environment menu → **Local** → folder control → **Open folder…**; first session in a folder shows a trust dialog. Apps older than 2.37337.0 show these controls above the prompt box. Environments: Local, Cloud, SSH, WSL. [Quickstart](https://code.claude.com/docs/en/desktop-quickstart), [Desktop](https://code.claude.com/docs/en/desktop)
- **Plans**: no Claude Code on Free. Pro $20/month ($17 billed yearly); Max $100 or $200; Team Standard $25 ($20 yearly), Premium $125 ($100 yearly), Claude Code in every Team seat; Enterprise $20/seat/month yearly, 20 seats minimum, plus usage. Same usage limits as chat and Cowork. [Pricing](https://claude.com/pricing), [Team](https://support.claude.com/en/articles/9266767-what-is-the-team-plan)
- **Platforms** (**changed**): macOS 13+ (Intel and Apple silicon), Windows 10+ (x64, ARM64), Linux beta. Git for Windows is only needed for worktree sessions since desktop 1.49585.0. [Install](https://support.claude.com/en/articles/10065433-installing-claude-desktop)
- **Local scheduled tasks** (**changed**): Code → **Scheduled** → **New task**; the form defaults to cloud: **Advanced settings** → **Only on this computer** → local folder. Can also be created by asking in a session. Runs only while the app is open and the computer awake; one catch-up run after sleep (latest miss within 7 days). Active/Paused switch and Delete button. Advice: click **Run now** once and choose always allow. [Scheduled tasks](https://code.claude.com/docs/en/desktop-scheduled-tasks)
- **Cloud scheduled tasks**: formerly "routines", research preview, Pro/Max/Team/Enterprise, need GitHub access (Claude GitHub App or `/web-setup`), minimum interval 1 hour. [Routines](https://code.claude.com/docs/en/routines)
- **Cowork** (**changed**): scheduled tasks run remotely since 6 October 2026 on Pro/Max; Anthropic points on-computer tasks to Claude Code. Chat and Cowork merge into one Claude since 16 September; the Code tab stays. [Cowork tasks](https://support.claude.com/en/articles/15520349), [Cowork is now Claude](https://claude.com/resources/articles/cowork-is-now-claude)
- **AGENTS.md** (**changed**): read natively since Claude Code 2.1.277 (18 September). If a `CLAUDE.md` exists, only `CLAUDE.md` is read unless it imports `@AGENTS.md` (documented pattern). Nothing under `.agents/` is read. [Memory](https://code.claude.com/docs/en/memory)
- **Skills**: `.claude/skills/<name>/SKILL.md`; each entry may be a symlink; a symlinked `.claude/skills` folder is not documented (see test below). Only `description` recommended. Invoked by relevance or `/name`. Skills enabled on claude.ai also load in the Code tab. [Skills](https://code.claude.com/docs/en/skills)
- **Permission modes** (**changed**): Manual, Accept edits, Plan, Auto, Bypass permissions (formerly Ask permissions, Auto accept edits, Plan mode). Accept edits still asks before other commands. Button labels for command prompts are not documented. [Permission modes](https://code.claude.com/docs/en/permission-modes)
- **Connectors**: claude.ai connectors are available in desktop local sessions; mail and Calendar must be connected on claude.ai. [MCP](https://code.claude.com/docs/en/mcp)
- **GitHub**: `gh` needed for pull requests; no doc says the app creates a repository. [Desktop](https://code.claude.com/docs/en/desktop)

### OpenAI (Codex)

- **No separate Codex app** (**changed**): Codex is a mode of the ChatGPT desktop app (macOS, Windows, Linux) and can open a folder. Docs moved to learn.chatgpt.com. [App](https://learn.chatgpt.com/docs/app)
- **Plans** (**changed**): included in Free and Go ($8) in the desktop app with limits, subject to rollout, no Codex Cloud; Plus $20; Pro $100/$200/$500; Business $20/user yearly, $25 monthly. [Pricing](https://learn.chatgpt.com/docs/pricing), [Help](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan)
- **Instructions**: `AGENTS.md` (and `AGENTS.override.md`), never `CLAUDE.md`; 32 KB total by default. `/import` converts Claude Code instructions and skills. [AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md), [Import](https://learn.chatgpt.com/docs/import)
- **Skills**: `.agents/skills` (project, up to the repo root) and `~/.agents/skills`; `name` and `description` required; follows symlinked skill folders; `$skill` or `/skills`, or implicit. [Skills](https://learn.chatgpt.com/docs/build-skills)
- **Scheduled tasks** (renamed from automations): desktop app, computer on and app running for local files. [Scheduled tasks](https://learn.chatgpt.com/docs/automations)

### OpenCode

- **Two versions** (**changed**): v2 (2.0.32, released 11 September) promoted by the site; v1.19.3 is GitHub's "latest"; they can't be installed side by side; v2 has no Windows package manager. Desktop app exists. [v2 docs](https://opencode.ai/v2/docs), [Releases](https://github.com/anomalyco/opencode/releases)
- **Instructions**: v2 reads `AGENTS.md` only; v1 falls back to `CLAUDE.md` when there is no `AGENTS.md`. [v2 instructions](https://opencode.ai/v2/docs/instructions), [v1 rules](https://opencode.ai/docs/rules)
- **Skills**: `.opencode/skills`, `.claude/skills`, `.agents/skills` and home equivalents; v1 requires a lowercase-hyphen `name` equal to the folder name. [Skills](https://opencode.ai/v2/docs/skills)
- **Providers** (**changed**): a Claude Pro/Max subscription can't be used (Anthropic API key, pay per use); a ChatGPT subscription can; free models are temporary and may use your data; OpenCode Go $10/month. [Providers](https://opencode.ai/docs/providers), [Anthropic terms](https://code.claude.com/docs/en/legal-and-compliance)

### GitHub

- Free plan: unlimited private repositories and collaborators. [Plans](https://docs.github.com/en/get-started/learning-about-github/githubs-plans)
- `gh auth login` uses a browser flow with a one-time code; `gh repo create NAME --private --source=. --push` works; invitation through `gh api repos/OWNER/REPO/collaborators/USER -X PUT`, accepted by email. [gh auth](https://cli.github.com/manual/gh_auth_login), [gh repo create](https://cli.github.com/manual/gh_repo_create)
- **No restore button** on the website (**changed**), except reverting a merged pull request; use `git revert` or GitHub Desktop. [GitHub Desktop](https://docs.github.com/en/desktop/managing-commits/reverting-a-commit-in-github-desktop)

## v2 test run — 20 October 2026

Prompts of `src/data/prompts.ts` run on **20 October 2026**, on a Mac already set up (Git, `gh` signed in), in a fresh folder for a fictional operations coordinator, with public data only (European Central Bank rates). Private test repository: `<private-test-repo>` (to delete once reviewed).

| Step | How it was run | Result | Not tested |
| --- | --- | --- | --- |
| 1 Brief | Short written brief | Brief produced | A brief drawn from a real Claude history |
| 2 Folder | — | — | Whole step (desktop app screens) |
| 3 Create | Claude Code agent session (desktop app 2.1.299) | `AGENTS.md`, one-line `CLAUDE.md`, `skills/` + two folder links, private repo, push | Permission prompts, installing Git/`gh`, first GitHub sign-in |
| 4 Connect | Same | ECB rates script + skill, secrets rule in `.gitignore` | Any sign-in (Google consent) |
| 5 First skill | Same, two rounds of corrections | Real note, `currency-note` skill + script | — |
| 6 Automate | Scheduled-task tools of the desktop app | Task created, run once, deleted | A full run of the skill on schedule |
| 7 Share | Claude Code agent session | Personal profile in git-ignored `AGENTS.local.md`, blank template, README | Invitation (needs a second account); colleague install |
| 8 Other tool | Prepare in Claude Code; then `codex exec` 0.163.0 (ChatGPT account) and `opencode run` 1.18.16 (Kimi K3) | Both read `AGENTS.md`, described the user, listed both skills, ran the currency note; Codex pushed a new note | ChatGPT desktop app, OpenCode 2, Windows symlinks |

Findings that changed the site:

- **Skills through a folder link work in Claude Code.** CLI 2.1.304 debug log: two project skills loaded through `.claude/skills -> ../skills`. Codex (`codex debug prompt-input`) and OpenCode (`opencode debug skill`) list both skills once through `.agents/skills`.
- **Scheduled task created by the agent** keeps the folder the session started in, even after changing folder; runs start in the default permission mode. The guide adds the manual path (Advanced settings → Only on this computer → Run now, always allow).
- **Personal vs shared**: the agent chose a git-ignored `AGENTS.local.md`. Claude Code loads it through `@AGENTS.local.md`, OpenCode through `opencode.json` `instructions`; Codex has no include and relies on a sentence in `AGENTS.md` (it did open the file). Trade-off shown in step 7: the personal file is not backed up.
- **Personal GitHub accounts** give every collaborator read and write access; finer roles need an organization. Added to step 7.
- **README written for developers** (terminal, `gh repo clone`). The share prompt now asks for a no-terminal install (open an empty folder, ask the tool to clone); this new wording is not tested.
- **OpenCode with DeepSeek** stopped on "Insufficient Balance": paid providers need credit. Kimi worked.
- Codex also loaded the tester's own global skills (`~/.codex/skills`): global settings mix with the folder's.

Not tested at all: a brand-new computer, Windows, the desktop app's screens, the `unblock` prompt. No real screenshot taken: the desktop app shows the tester's private sessions, the test browser had no GitHub sign-in, and there is no Google test account.

## v1 notes — 17 October 2026

Verified **17 October 2026**. Product claims checked against public primary sources fetched through HTTP from the terminal. The architecture is a generic repository-and-runtime pattern; no private source, configuration or data is published. Product features and labels change quickly. These findings support the guide; they are not a comparative performance benchmark.

## Positioning

Teach the move from Cowork to an agent program running in a Git repository: installed tools, reusable skills and scripts, versioned instructions and knowledge, shared changes and real scheduled execution. Do not claim that other assistants lack agency or memory. Control over the execution environment and reusable files is the advantage; automatic portability of tools, credentials, permissions, scheduling, or chat history is not promised.

- **Claude / Cowork is agentic.** Current documentation describes code and shell execution in a managed environment, cloud execution, parallel subtasks, project memory, local file access through the desktop app, and scheduled tasks that run without a device online. Chat and Cowork are being unified under Claude; controls differ during rollout. [Source](https://support.claude.com/en/articles/13345190-getting-started-with-cowork).
- **Some Claude plugins carry across chat, Cowork and Code.** Check which account integrations remain available instead of asserting every connection must be rebuilt. [Source](https://support.claude.com/en/articles/13345190-getting-started-with-cowork).
- **Claude Code is usable through a graphical interface.** Its desktop Code experience includes the agent; users do not need a separate CLI or Node installation just to start. Local, cloud, SSH, and Windows WSL environments have different execution boundaries. [Source](https://code.claude.com/docs/en/desktop-quickstart).
- **Codex and Work overlap.** Current OpenAI documentation calls the enclosing product the ChatGPT desktop app. Work offers Codex's core capabilities with an everyday-work interface. Avoid hard-coding an old app name or presenting non-code work as an unsupported trick. [Desktop](https://learn.chatgpt.com/docs/app), [Work](https://learn.chatgpt.com/docs/get-started-with-work).
- **OpenCode 2 is current.** It supports terminal, desktop, and web interfaces and multiple model providers. v1 and v2 share the `opencode` command; do not mix `opencode-ai` v1 installation instructions with the v2 `@opencode/cli` package. Windows users should use the current v2 download guidance. [v2 setup](https://opencode.ai/v2/docs/), [v1 notice](https://opencode.ai/docs/).
- **OpenClaw and Hermes are alternatives with operational tradeoffs.** Both offer messaging and persistent state. A self-hosted runtime adds gateway, provider, permissions, and maintenance decisions. Local state does not mean model requests stay local. Do not repeat either project's comparative marketing claims as established facts. [OpenClaw](https://github.com/openclaw/openclaw), [Hermes](https://github.com/NousResearch/hermes-agent).

## Chat, task agent, repository: the central distinction

- Compare **ways of organizing an agent**, not three levels of intelligence: a conversation; a delegated task in an app; an agent working from a persistent folder under version control. These overlap. Cowork already uses the same agentic architecture as Claude Code, works with local files, keeps project memory, and schedules cloud tasks. ChatGPT Work likewise delegates multi-step work and recurring tasks. [Claude](https://support.claude.com/en/articles/13345190-getting-started-with-cowork), [OpenAI](https://learn.chatgpt.com/docs/get-started-with-work).
- A **repo is a folder with a recorded history of changes**. It can hold instructions, knowledge, skills, executable scripts, configuration and results. Git is useful beyond code; GitHub can host a private copy. The repo is the agent's reference workspace, not the intelligence or execution engine. [Git](https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control), [GitHub](https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories).
- The benefit is an inspectable, reusable personal system: see what changed, restore an earlier version, share chosen files, and let another compatible agent continue from the same records. Tool access, account permissions, runtime state, and schedules still need their own setup. Files do not become automatic memory merely by existing.
- Explain the mechanisms directly: install a tool, save and invoke a skill, execute a script, share a commit, reopen the repo with another compatible agent, and register an actual schedule. Do not invent lifestyle or business use cases for the visitor.

## Memory and interoperability

- Codex discovers `AGENTS.md`; its optional local memory store is separate. OpenAI explicitly recommends checked-in guidance for rules that must persist. [Instructions](https://learn.chatgpt.com/docs/agent-configuration/agents-md), [memories](https://learn.chatgpt.com/docs/customization/memories).
- Claude Code v2.1.277+ can read `AGENTS.md`. By default, an applicable `CLAUDE.md` or `CLAUDE.local.md` takes precedence. Older clients and some configurations need `CLAUDE.md` importing `@AGENTS.md`. A short adapter is more maintainable than two independently edited instruction files. [Exact behavior](https://code.claude.com/docs/en/memory#agents-md).
- Markdown is a portable record, not guaranteed retrieval. Ask each agent to identify the instruction files it loaded, read the relevant subject files, and save verified changes back to them. Instruction files guide model behavior; they are not a substitute for enforced permissions.
- Moving to another machine requires tool installation and a new sign-in. Keep secrets and generated agent state out of Git. On a shared `main`, fetch before work, stage only the current task's files, and reconcile conflicts; never promise that simultaneous agents cannot conflict.
- Zed is an optional interface through ACP, not a universal account or memory layer. External agents retain their own runtime, provider relationship, and configuration. [Zed](https://zed.dev/docs/ai/external-agents).

## Setup and connected tools

- macOS: `brew install git gh` after Homebrew exists; Apple Command Line Tools are another Git option. Windows: `winget install --id Git.Git -e --source winget` and `winget install --id GitHub.cli --source winget`. Open a new terminal window after installation. [Git macOS](https://git-scm.com/install/mac), [Git Windows](https://git-scm.com/install/windows), [GitHub CLI](https://github.com/cli/cli#installation).
- `gh auth login` uses an interactive web sign-in. The person completes OAuth; no secret should be pasted into chat. Verify with `gh auth status`. [Authentication](https://cli.github.com/manual/gh_auth_login).
- Google: `gws` covers Workspace APIs, but its README explicitly says it is not an officially supported Google product. Public setup requires an OAuth project/client; `gws auth setup` depends on `gcloud`. Do not assume an employer's preconfigured client exists for every reader. [Google Workspace CLI](https://github.com/googleworkspace/cli).
- Microsoft: Microsoft Graph CLI is a cross-platform API option. A requested operation still needs suitable delegated or application permissions; organization consent can be a blocker. Do not promise a universal one-command connection. [Microsoft Graph CLI](https://github.com/microsoftgraph/msgraph-cli).
- Built-in connectors, MCP servers, CLIs, and browser automation are different access routes. Test a read-only lookup before writes. The desktop browser is not included in Codex CLI, and a separate browser profile does not inherit existing logins. [OpenAI plugins](https://learn.chatgpt.com/docs/plugins), [OpenAI browser](https://learn.chatgpt.com/docs/browser), [Claude Code browser](https://code.claude.com/docs/en/chrome).

## Existing guides and adjacent projects

- [Second Brain Starter Kit](https://github.com/andreasvig/second-brain-starter-kit): a maintained Markdown wiki, structured onboarding, and recurring knowledge workflows; primarily Claude Code with Obsidian. README inspected.
- [Obsidian Second Brain](https://github.com/eugeniughelbur/obsidian-second-brain): a substantial cross-agent skill collection, persistent vault, and shared logbook. README inspected. Its blanket claim that current agents have no persistent memory conflicts with current vendor documentation; do not reuse that claim.
- [Claude Code for Everyone course repository](https://github.com/carlvellotti/claude-code-everyone-course): a public educational site aimed at product managers. README inspected; only its published structure and positioning were reviewed, not the entire curriculum.
- [OpenAI everyday-work guide](https://learn.chatgpt.com/docs/get-started-with-work) and [Claude desktop quickstart](https://code.claude.com/docs/en/desktop-quickstart) already cover first tasks. Agentground's useful addition is the complete, vendor-aware progression from installation to a portable knowledge workspace, with visible checkpoints and recovery paths.

These are examples, not an exhaustive market survey. The distinction is an editorial judgment, not evidence that Agentground is the first or only resource of its kind.
