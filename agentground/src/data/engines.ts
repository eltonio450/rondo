/**
 * What each engine reads in the agent folder. Checked against official docs
 * (see docs/research.md) and in the end-to-end test of 20 October 2026.
 */
export const engines = [
  {
    id: 'claude-code',
    name: 'Claude Code',
    by: 'Anthropic',
    reads: 'Reads <code>CLAUDE.md</code>, which points to <code>AGENTS.md</code>. Finds skills in <code>.claude/skills</code>, a link to <code>skills/</code>.',
  },
  {
    id: 'codex',
    name: 'Codex',
    by: 'OpenAI',
    reads: 'Reads <code>AGENTS.md</code> directly. Finds skills in <code>.agents/skills</code>, a link to <code>skills/</code>.',
  },
  {
    id: 'opencode',
    name: 'OpenCode',
    by: 'open source',
    reads: 'Reads <code>AGENTS.md</code> directly. Finds skills in <code>.agents/skills</code> or <code>.claude/skills</code>, both links to <code>skills/</code>.',
  },
];
