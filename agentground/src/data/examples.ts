/** Four memory workspaces, same template. Illustrations of the pattern, not products. */
export interface Example {
  id: string;
  name: string;
  does: string;
  trigger: string;
  tools: string[];
  skills: { name: string; what: string }[];
  tree: string;
  routine: string;
  progression: { when: string; what: string }[];
  twoEngines?: string;
}

export const examples: Example[] = [
  {
    id: 'ops-inbox',
    name: 'Team knowledge',
    does: 'Keep the team’s vocabulary, responsibilities and answers to recurring questions in one maintained place.',
    trigger: 'When a question or handover needs context',
    tools: ['Existing notes', 'Email, when connected'],
    skills: [
      { name: 'answer-question', what: 'Read the relevant team notes, cite the source and flag anything that needs checking.' },
      { name: 'update-playbook', what: 'Turn a reviewed answer into a reusable note; keep its source and review date.' },
      { name: 'prepare-handover', what: 'Collect the context, owners and open questions a colleague needs.' },
    ],
    tree: `team-memory/
  AGENTS.md
  knowledge/
    team.md           responsibilities and vocabulary
    answers/          maintained answers with sources
    decisions.md      what was decided, when and why
  skills/
    answer-question/SKILL.md
    update-playbook/SKILL.md
    prepare-handover/SKILL.md`,
    routine: 'Ask a question. The agent reads the relevant notes and drafts an answer. You review any new knowledge before it updates the shared files.',
    progression: [
      { when: 'Day 1', what: 'Save the team’s vocabulary and five answers people keep asking for.' },
      { when: 'Week 1', what: 'Add sources, owners and exceptions as you use the notes.' },
      { when: 'Month 1', what: 'A new colleague can read the same playbook and ask their agent to use it.' },
    ],
  },
  {
    id: 'meeting-prep',
    name: 'Client memory',
    does: 'Keep the history, commitments and decisions that make the next client conversation useful.',
    trigger: 'Before or after a client conversation',
    tools: ['Meeting notes', 'CRM or email, when connected'],
    skills: [
      { name: 'meeting-brief', what: 'Read the account file and current sources; separate confirmed facts from open questions.' },
      { name: 'update-account', what: 'Save reviewed decisions, commitments and their dates in the existing account file.' },
    ],
    tree: `client-memory/
  AGENTS.md
  CLAUDE.md           one line: @AGENTS.md
  knowledge/
    accounts/
      example.md     history, commitments, sources
  skills/
    meeting-brief/SKILL.md
    update-account/SKILL.md
  outputs/briefs/     working documents for meetings`,
    routine: 'Before a meeting, ask for a brief from the account notes. Afterwards, review the decisions and ask the agent to update the account’s memory.',
    progression: [
      { when: 'Day 1', what: 'Capture one client’s context, with dates and links to the original records.' },
      { when: 'Week 1', what: 'Record new commitments in that same file, instead of scattering them across chats.' },
      { when: 'Month 1', what: 'Hand over the relationship with its context, decisions and unanswered questions intact.' },
    ],
    twoEngines: 'Priya uses Claude Code; Tom uses Codex. They share the repository. Once Tom commits and pushes a reviewed update, Priya pulls it and asks her agent to read the account file. Their sign-ins and chat histories stay separate.',
  },
  {
    id: 'month-end',
    name: 'Process playbook',
    does: 'Turn a recurring month-end close into a documented method: sources, steps, checks and exceptions.',
    trigger: 'When preparing the next close',
    tools: ['Previous close notes', 'Expense tool, when connected'],
    skills: [
      { name: 'prepare-close', what: 'Follow the documented checklist, identify missing inputs and explain who can resolve them.' },
      { name: 'match-payments', what: 'Apply the recorded matching rules and flag exceptions for review.' },
      { name: 'review-process', what: 'Propose a playbook update when an exception reveals a missing step.' },
    ],
    tree: `process-memory/
  AGENTS.md
  knowledge/
    suppliers.md      where each supplier sends its invoices
    close-decisions.md exceptions and reviewed decisions
  skills/
    prepare-close/SKILL.md
    match-payments/SKILL.md
    review-process/SKILL.md
  scripts/
    match.py          optional repeatable calculations`,
    routine: 'Work through one close together. Save the method and its exceptions. The next person or agent starts with that documented process.',
    progression: [
      { when: 'Day 1', what: 'Describe the process you already follow, including the checks you do mentally.' },
      { when: 'Week 1', what: 'Test the written procedure on a previous close and correct the gaps.' },
      { when: 'Month 1', what: 'Reuse the playbook, record new exceptions, and optionally automate stable steps.' },
    ],
  },
  {
    id: 'weekly-report',
    name: 'Project decisions',
    does: 'Keep the reasons behind a project’s direction, alongside its definitions, evidence and open questions.',
    trigger: 'When making a decision or preparing an update',
    tools: ['Project notes', 'Sheets or BI, when connected'],
    skills: [
      { name: 'project-review', what: 'Read the brief, decisions and current evidence before drafting a progress update.' },
      { name: 'record-decision', what: 'Save the choice, alternatives, rationale, date and what would make you revisit it.' },
    ],
    tree: `project-memory/
  AGENTS.md
  knowledge/
    project-brief.md
    decisions.md
    kpi-definitions.md
    open-questions.md
  skills/
    project-review/SKILL.md
    record-decision/SKILL.md
  outputs/reviews/    dated progress updates`,
    routine: 'Ask why a decision was made or what changed since the last review. The agent reads the records, cites them and flags missing or stale evidence.',
    progression: [
      { when: 'Day 1', what: 'Save the goal, definitions and decisions you would otherwise have to explain again.' },
      { when: 'Week 1', what: 'Connect updates to the decisions they confirm or challenge.' },
      { when: 'Month 1', what: 'Revisit the project in a new session or another compatible tool, using the same records.' },
    ],
  },
];
