# Architecture and editorial decisions

Agentground first answers the nondeveloper’s question: **“I use Claude. How do I build my own agent?”** The route is a brief in Claude chat, a persistent workspace in Claude Code, and a real task with a fresh-session check. Its durable foundation is **long-term AI memory the user controls**: organized knowledge, decisions, preferences and reusable processes in readable files. Claude Code is the guided starting point. Connected tools and automation are optional extensions.

## The memory cycle

1. Open the workspace. Load its instructions and read the relevant subject files.
2. Work with that context; check sources, uncertainty and contradictions.
3. Review useful updates to the canonical documents and procedures.
4. Save files, commit selected changes and push them to the private GitHub repository.
5. Reopen in a fresh session and verify retrieval by asking for the source file.

A directory is not automatic memory. Instructions route the agent to an index, knowledge and skills; they do not guarantee retrieval or compliance. A correction changes the written reference, not the underlying model. Keep one maintained document per subject, with sources and dates where useful.

## Storage, execution and control

| Part | Role |
| --- | --- |
| Local Markdown files | Durable reference the user can inspect, edit, copy and move |
| Git | Records selected committed changes; supports comparison and restoration |
| Private GitHub repository | Remote copy in the user’s account, synchronized by push/pull; access and sharing |
| Claude Code, Codex or OpenCode | Reads relevant files, uses a model and tools, proposes updates |
| Model provider | May receive the relevant context; its account settings govern handling |

GitHub is still cloud hosting. Local files do not imply offline inference. Saving the knowledge in a user-controlled repository makes it independent of an AI app’s built-in memory; it does not automatically export or erase chats, delete provider memory, or fine-tune a personal model. Provider data-use settings still apply. Git records committed changes only, and GitHub receives pushed commits only. Deletion from the current tree does not purge history or other copies.

```text
my-agent/
  AGENTS.md          instructions and routes to relevant memory
  CLAUDE.md          @AGENTS.md adapter, when used
  README.md          index, actual setup and reopening instructions
  knowledge/         sourced facts, decisions and preferences by subject
  skills/            process steps, inputs, checks and expected outputs
  scripts/           optional reusable operations
  outputs/           selected useful results
  .gitignore         excludes secrets and generated state
```

Native discovery differs by runtime. Verify instruction loading and skill invocation in each setup. Keep one canonical source, with supported adapters where needed. Changing runtime retains files; tools, dependencies, sign-ins, permissions and schedules need their own checks. Do not promise identical behavior or automatic portability of running sessions.

## Sharing and optional execution

The tutorial uses shared `main` and separate clones, unless existing repository rules differ. Inspect and synchronize first; preserve unfinished work; review and stage named files; commit, reconcile remote changes, push and verify. Resolve conflicting intentions. No force-push, blanket staging, destructive resets or blind stashing.

A process file describes work. A script performs reusable operations. A scheduler starts actual execution only when requested and configured. Distinguish a manual test, a registered schedule and an observed scheduled run. The core outcome remains useful without any schedule or connected tool.

## Public surface and evidence

- `/`: the Claude-to-agent journey first; a concrete first task, followed by memory, ownership and a fair comparison.
- `/how-it-works/`: storage/data-flow diagram, memory cycle, file explorer, control and limits.
- `/guide/`: practical prompts, relevant checkpoints; automation explicitly optional.
- `/examples/`: knowledge and process use cases, historical real outputs labelled as such.
- `/faq/`: storage, ownership, retrieval, access and official product sources.
- `/llms.txt`: public Markdown summary using the llmstxt proposal; `/llm.txt` is an identical alias. Neither controls crawling, access or provider training.

Public content contains no private organization data. Tests validate pages, interactions and machine-readable routes; they do not establish that the revised setup prompts work end to end on a new visitor’s machine. Historical prompt evidence stays in `src/data/test-run.ts` and [research.md](research.md).
