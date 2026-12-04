/** The guide's sections, shared by the home page and the guide page. */
export interface StepMeta {
  /** Anchor on the guide page. */
  id: string;
  /** Shown in the round badge: 1–4 for the core path, A–D for options. */
  badge: string;
  title: string;
  short: string;
  where: string;
  duration: string;
  /** One sentence for the home page. */
  summary: string;
}

/** The core path: everyone does these four, in order. */
export const steps: StepMeta[] = [
  { id: 'step-1', badge: '1', title: 'Write your agent brief', short: 'Brief', where: 'Claude chat', duration: '5 min', summary: 'Claude drafts what it knows about your work. You keep what is right.' },
  { id: 'step-2', badge: '2', title: 'Create your agent', short: 'Create', where: 'Claude Code', duration: '15 min', summary: 'Open an empty folder in Claude Code. Your brief becomes readable memory files.' },
  { id: 'step-3', badge: '3', title: 'Back it up on GitHub', short: 'Back up', where: 'Claude Code + browser', duration: '10 min', summary: 'A private copy online, with every saved version. You only sign in.' },
  { id: 'step-4', badge: '4', title: 'Give it a real task, then test its memory', short: 'First task', where: 'Claude Code', duration: '15 min', summary: 'Work on a real case, save what it learned, and check that a new session remembers.' },
];

/** Optional, in any order, once the core path works. */
export const extras: StepMeta[] = [
  { id: 'connect', badge: 'A', title: 'Connect email, Drive or another source', short: 'Connect a source', where: 'Claude Code + browser', duration: '10 min', summary: 'Let your agent read a source when a task needs it.' },
  { id: 'schedule', badge: 'B', title: 'Run a skill on a schedule', short: 'Schedule', where: 'Claude desktop app', duration: '10 min', summary: 'Run a tested skill automatically.' },
  { id: 'share', badge: 'C', title: 'Share with a colleague', short: 'Share', where: 'Claude Code + GitHub', duration: '10 min', summary: 'Share your knowledge and skills, not your private notes.' },
  { id: 'other-tool', badge: 'D', title: 'Use another AI tool', short: 'Another tool', where: 'Codex or OpenCode', duration: '10 min', summary: 'Use the same memory with Codex or OpenCode.' },
];
