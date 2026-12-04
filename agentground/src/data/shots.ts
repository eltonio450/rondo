/**
 * Screenshots used in the guide. A shot without `src` renders as a clearly
 * labelled "Screenshot coming" placeholder: never replace one with a mock-up.
 * Real desktop captures live in public/shots/. Provenance and test limits
 * are recorded in docs/research.md; a screenshot alone is not a passing test.
 */
export interface ShotDef {
  id: string;
  alt: string;
  caption: string;
  src?: string;
  width?: number;
  height?: number;
  /** Numbered markers, positioned in percent of the image. */
  markers?: { x: number; y: number; label: string }[];
}

export const shots = {
  brief: {
    id: 'brief',
    alt: 'Excerpt of an Agent brief generated in Claude chat from a fictional operations scenario',
    caption: 'The start of an Agent brief. Read the whole block, correct it, then copy it with its copy button.',
    src: '/shots/brief.webp',
    width: 1490,
    height: 640,
  },
  codeTab: {
    id: 'code-tab',
    alt: 'The Code button, shown as a </> icon, at the top of Claude’s sidebar',
    caption: 'Click <strong>Code</strong>, the <code>&lt;/&gt;</code> icon at the top of the sidebar.',
    src: '/shots/code-tab.webp',
    width: 574,
    height: 375,
  },
  folder: {
    id: 'folder',
    alt: 'Claude asks whether to trust the empty my-agent folder',
    caption: 'Check the folder path, then click <strong>Trust workspace</strong>.',
    src: '/shots/folder.webp',
    width: 940,
    height: 530,
  },
  pasteBar: {
    id: 'paste-bar',
    alt: 'The bar under Claude Code’s message box, showing This computer and the my-agent folder',
    caption: 'Before you press Enter, the bar under the message box shows <strong>This computer</strong> and <strong>my-agent</strong>.',
    src: '/shots/paste-bar.webp',
    width: 1440,
    height: 96,
  },
  permission: {
    id: 'permission',
    alt: 'Claude Code asks permission to run a command that makes scripts executable and creates skill links',
    caption: 'A permission request. Read the command and its purpose first. <strong>Allow once</strong> is in the menu next to <strong>Always allow</strong>.',
    src: '/shots/permission-request.webp',
    width: 990,
    height: 650,
  },
  githubLogin: {
    id: 'github-login',
    alt: 'GitHub’s sign-in page',
    caption: 'If you are signed out of GitHub, sign in first. Then check that the code on the GitHub page matches the one in Claude Code.',
    src: '/shots/github-login.webp',
    width: 880,
    height: 1180,
  },
  githubRepo: {
    id: 'github-repo',
    alt: 'A memory repository on GitHub, marked Private, with AGENTS.md, CLAUDE.md, knowledge, skills and scripts',
    caption: 'Your repository on GitHub. Check the <strong>Private</strong> label next to its name.',
    src: '/shots/github-repo-anonymous.webp',
    width: 1100,
    height: 1177,
  },
  tree: {
    id: 'tree',
    alt: 'The agent folder in Finder, with its files and folders',
    caption: 'An agent folder, opened in Finder. Yours will have different files.',
    src: '/shots/tree.webp',
    width: 644,
    height: 516,
  },
  skill: {
    id: 'skill',
    alt: 'A skill file open in Claude, showing its description, draft-only rule and triggers',
    caption: 'A skill saved after a real task: when to use it, the steps, the checks and what needs approval.',
    src: '/shots/skill.webp',
    width: 1440,
    height: 988,
  },
  schedule: {
    id: 'schedule',
    alt: 'Claude’s New local routine form with a weekly task, its folder and a Monday schedule',
    caption: '<strong>Routines → New routine → Local</strong>: name, instructions, folder and schedule.',
    src: '/shots/schedule.webp',
    width: 1475,
    height: 1270,
  },
  history: {
    id: 'history',
    alt: 'Six saved versions in a memory repository’s GitHub history',
    caption: 'Each row is a saved version. The icon on the right opens the files as they were then.',
    src: '/shots/github-history-anonymous.webp',
    width: 1440,
    height: 963,
  },
} satisfies Record<string, ShotDef>;
