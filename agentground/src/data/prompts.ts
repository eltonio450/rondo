/**
 * Single source for every prompt shown on the site.
 * Prompts may be long when the detail helps the agent; keep them in plain,
 * numbered steps so a reader can follow what they ask for.
 * Parts in [brackets] are filled in by the reader and highlighted on the page.
 */
export interface PromptDef {
  id: string;
  step: string;
  title: string;
  /** Where the reader pastes it, shown above the prompt. */
  where: string;
  text: string;
  /** "What will happen", in order. May contain simple inline HTML. */
  happens: string[];
}

export const prompts = {
  brief: {
    id: 'brief',
    step: 'step-1',
    title: 'Write my agent brief',
    where: 'Claude chat',
    text: `I want to build my own work agent, with a long-term memory kept in files I control.
From the context you can actually access (this conversation, your memory of me, my projects), draft:
1. My role, responsibilities and useful background facts.
2. Decisions worth keeping, with their reasons and dates.
3. My preferences, working rules and what always needs my approval.
4. My recurring tasks: when they happen, inputs, steps, checks and expected result.
5. The sources and tools I use, plus one real task to start with.
Give a source and a date for facts and decisions when you have them. Mark what is missing, uncertain or outdated. Don't invent anything, and don't claim to have read conversations you can't access.
If essential context is missing, ask me up to 5 short questions first.
Return one Markdown block titled "Agent brief". No passwords, no confidential figures.`,
    happens: [
      'Claude may ask you a few questions. Answer briefly.',
      'It returns a block titled “Agent brief”. Read it and correct anything wrong.',
      'Copy the whole block: you paste it in step 2.',
    ],
  },
  create: {
    id: 'create',
    step: 'step-2',
    title: 'Create my agent',
    where: 'Claude Code',
    text: `Set up my personal work agent in this folder, from my Agent brief below.

My Agent brief:
[paste your Agent brief]

Create these files:
1. AGENTS.md: who I am, my preferences and working rules, and an index of the files below saying when to read each one. Include these rules: read the relevant files before any task; after a task, propose what to save and wait for my approval; ask me before sending, deleting, paying or sharing anything.
2. CLAUDE.md containing only the line @AGENTS.md, so Claude Code follows the same rules.
3. knowledge/: one file per subject for facts and decisions. Give each fact its source and date (if unknown: "Agent brief" and today's date). Mark anything uncertain. Keep each fact in one place: who I am and how I work stay in AGENTS.md.
4. knowledge/open-questions.md: what is missing or uncertain, including what you need to know for my recurring tasks.
5. skills/<skill-name>/SKILL.md for each recurring task in my brief. Start with a YAML header holding name and description (the name in lowercase-with-hyphens, matching its folder). Then write when to use it, inputs, steps, checks and the expected result.
6. Links from .claude/skills and .agents/skills to the skills/ folder, so Claude Code and other AI tools find the same skills. If links don't work on this computer, tell me and suggest another way.
7. scripts/: for small programs a skill may need later. Add an empty .gitkeep file so Git keeps the folder.
8. .gitignore: exclude passwords, keys, tokens, local settings and temporary files.
9. README.md: in plain words, how to open this folder again in the Claude desktop app, ask a question and update these files.

Don't invent anything that isn't in my brief. Never ask me for a password, key or token.
Don't set up Git or GitHub yet: that is the next step.
When you are done, list what you created and explain in one plain sentence what each one holds. Then tell me how to check, in a new session, that Claude Code finds my skills.`,
    happens: [
      'Claude Code asks permission before some commands. Read what it wants to do, then allow it if it matches this step.',
      'It creates the files in <code>my-agent</code> and lists them, with one sentence for each.',
      'Open <code>AGENTS.md</code> and check that you recognize your rules and preferences.',
    ],
  },
  backup: {
    id: 'backup',
    step: 'step-3',
    title: 'Back up my agent on GitHub',
    where: 'Claude Code, same session or a new one',
    text: `Back up this folder to a private GitHub repository in my account.

1. Install Git and the GitHub CLI (gh) if they are missing. Before each install, tell me in one sentence what it is.
2. Sign me in to GitHub with gh, in the browser. Show me the one-time code; I will check it and authorize on the GitHub page. Never ask me for a password or token.
3. Set up Git in this folder if needed. Check .gitignore first: no password, key or token may be saved.
4. Create a private GitHub repository named after this folder. If the folder already has a remote, check its owner and visibility before using it.
5. Show me the list of files you will save. Then commit them and push.
6. Add a "Saving changes" section to AGENTS.md, and follow it from now on:
   - Before editing, get the latest version from GitHub. Keep any unfinished work.
   - After a task, show me what changed. Commit only that task's files, with a clear message, then push and check it arrived.
   - If GitHub has changes made elsewhere, combine them with mine and tell me about any conflict. Never force-push, and never erase someone else's work.
   Commit and push this change too.
7. Give me the repository link and confirm it is marked Private.`,
    happens: [
      'If Git or the GitHub CLI is missing, Claude Code installs them. Your computer may ask for its own password: that is your computer, not the chat.',
      'A GitHub page opens in your browser with a short code. Check that it matches the code in Claude Code, then click <strong>Authorize</strong>.',
      'Claude Code shows the files it will save, sends them to GitHub, and gives you the link to your private repository.',
    ],
  },
  firstTask: {
    id: 'first-task',
    step: 'step-4',
    title: 'Do a real task, then save what we learned',
    where: 'Claude Code',
    text: `Let's do a real task together: [the task, for example prepare Thursday's supplier review].
Here is the case: [describe it, and attach any useful file].

1. First read AGENTS.md and the files it points to for this task. Tell me which files you used.
2. Do the task and show me the result. Then wait for my corrections.
3. Once I approve, propose what to save for next time:
   - new facts and decisions in knowledge/, each with its source and date;
   - lasting preferences in AGENTS.md;
   - how we did it, as a skill in skills/, to use again when I say "[trigger sentence]": inputs, steps, checks and what needs my approval.
   Don't save guesses as facts, or one-off requests as permanent rules. Add a script only if a step must give exactly the same result every time.
4. Update the index in AGENTS.md so a new session can find these files.
5. Save following "Saving changes" in AGENTS.md.
6. Finally, write one question I can ask in a new session to check that you remember. Don't say the check passed: I will run it myself.`,
    happens: [
      'Claude Code does the task and shows you the result. Correct it as you would correct a colleague.',
      'After your approval, it proposes what to save. You check, then it saves the files and sends them to GitHub.',
      'It gives you a question to ask in a new session. Copy it for the test below.',
    ],
  },
  recall: {
    id: 'recall',
    step: 'step-4',
    title: 'Check that my agent remembers',
    where: 'Claude Code, in a new session on my-agent',
    text: `Read AGENTS.md and follow its index.
[paste the question Claude Code gave you]
Answer only from what is saved in this folder. For each point, name the file you read. If something is missing, say so instead of guessing.
Then follow the skill "[skill name]" on a small made-up example, labelled as a sample. Don't send, share or delete anything.`,
    happens: [
      'This session has no chat history: everything it knows comes from your files.',
      'It answers your question and names the files it read.',
      'It follows your skill on a small made-up example, so you can check the steps.',
    ],
  },
  connect: {
    id: 'connect',
    step: 'connect',
    title: 'Connect a source',
    where: 'Claude Code',
    text: `Connect this agent to [mail / Google Drive / my CRM…].

1. If a connector for it is already available in this session, use it. Otherwise find the official command-line tool or API, explain the method in one sentence, and install what is needed.
2. Let me sign in myself, in the browser. Ask only for read access if the task only needs reading. Never ask me for a password, key or token, and never save one in this folder.
3. Prove it works with a harmless read, for example the subjects of my 5 latest emails.
4. Write a skill explaining how to access this source, what it may read, and how to find things again.
5. Save only the facts I approve, with their source and date. Don't import the whole account.
6. Save following "Saving changes" in AGENTS.md.`,
    happens: [
      'Claude Code checks what is already connected, then explains the method it will use.',
      'If a sign-in is needed, a consent page opens in your browser. You approve it there.',
      'It shows a small read-only result and writes a skill for this source. You choose what to keep.',
    ],
  },
  automate: {
    id: 'automate',
    step: 'schedule',
    title: 'Schedule a skill',
    where: 'Claude Code',
    text: `I want the skill "[skill name]" to run automatically [every weekday at 8 am].

1. Use a local routine (scheduled task) in this app, on my computer, unless I ask for the cloud. Tell me the difference in 2 lines.
2. Before creating it, confirm the folder, the timezone, the permissions it needs and where it will save results.
3. Keep the skill's approval rules: it must not send, delete, pay or share anything without me.
4. Run it once now with its Run now control and show me the result. Tell me clearly that this manual run does not prove that future scheduled runs will work.
5. Tell me where to pause it and how to delete it.`,
    happens: [
      'Claude Code creates the routine. You may be asked to confirm it.',
      'It runs it once, right away, so you can check the result.',
      'You find it under <strong>Routines</strong> in the sidebar, with its pause switch.',
    ],
  },
  share: {
    id: 'share',
    step: 'share',
    title: 'Share with a colleague',
    where: 'Claude Code',
    text: `My colleague [name, GitHub username] wants to reuse our knowledge and skills.

1. List what is suitable to share and what must stay private: personal preferences, private notes, anything with credentials. Check the Git history too, not only the current files.
2. If the history contains private material, prepare a separate, clean repository with only the shared files. Removing a file today does not remove it from history.
3. Show me exactly who will get access to what. Wait for my approval before inviting anyone.
4. In the README, explain in 3 steps how a non-developer installs it without a terminal: open an empty folder in Claude Code, Codex or OpenCode; ask the agent to clone this repository; open the cloned folder in a new session and check that the instructions and skills are found.
5. Explain in the README that each person uses their own copy and their own sign-ins, and follows "Saving changes" in AGENTS.md.
6. Explain how to find the shared knowledge in a new session.
7. Save following "Saving changes" in AGENTS.md, then send the invitation.`,
    happens: [
      'You review what will be shared, including old versions. A clean, separate repository may be safer.',
      'After your approval, your colleague receives a GitHub invitation by email.',
      'The README explains how to install it and what each person redoes: sign-ins and routines.',
    ],
  },
  prepareEngine: {
    id: 'prepare-engine',
    step: 'other-tool',
    title: 'Prepare my agent for another tool',
    where: 'Claude Code',
    text: `I want to use this same memory with [Codex / OpenCode].

1. Check that tool's official documentation: which instructions file it reads, and where it looks for skills.
2. Keep one source of truth (AGENTS.md, knowledge/ and skills/). Add only the minimum the other tool needs to find them.
3. Check the links and the index. Don't assume both tools behave the same.
4. List what won't carry over (chat history, tool connections, routines) and how to redo each.
5. Save following "Saving changes" in AGENTS.md.
6. Give me a saved decision and a skill to check in a new session of the other tool.`,
    happens: [
      'Claude Code checks the other tool’s documentation and what it reads.',
      'It adds only what that tool needs, without breaking Claude Code.',
      'You get a short list of what to redo on the other side: sign-ins and routines.',
    ],
  },
  findYourself: {
    id: 'find-yourself',
    step: 'other-tool',
    title: 'Find my memory in the other tool',
    where: 'Codex or OpenCode, in the same folder',
    text: `Read this folder's instructions and follow its index to the relevant knowledge and skills.

1. Explain my role and one saved preference.
2. Answer [the question Claude Code gave you] from a saved decision, with its source, date and file path. Say what is missing instead of guessing.
3. Find the skill "[skill name]", name its file, and follow it on a small made-up example, labelled as a sample. Keep its approval rules.
4. If something is not found, explain why and fix it without breaking Claude Code. Then save following "Saving changes" in AGENTS.md.
5. Report what you actually read and checked. Reading the same files doesn't guarantee the same result.`,
    happens: [
      'The other tool reads your instructions, then finds a preference and a decision, citing the files.',
      'It follows one skill on a small made-up example. You compare the result with the skill’s checks.',
      'Any fix is saved to GitHub, so other copies get it next time they update.',
    ],
  },
  unblock: {
    id: 'unblock',
    step: 'help',
    title: 'I’m stuck',
    where: 'Claude Code (or Claude chat if Claude Code won’t open)',
    text: `I'm stuck at "[step name]" in the Agentground guide. Here is what I see: [screenshot or error message].
Explain simply what is happening, and do what you can to unblock it. If only I can act (a sign-in, an admin approval), tell me exactly what to click.`,
    happens: [
      'It explains the problem in plain words and fixes what it can.',
      'If only you can act (a sign-in, an admin approval), it tells you exactly what to click.',
    ],
  },
} satisfies Record<string, PromptDef>;

export type PromptKey = keyof typeof prompts;
