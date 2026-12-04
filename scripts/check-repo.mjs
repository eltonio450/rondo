import { execFileSync } from 'node:child_process';
import { existsSync, lstatSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, extname, join, relative, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const errors = [];
const report = (message) => errors.push(message);
const read = (file) => readFileSync(join(root, file), 'utf8');

function skillFiles(directory) {
  const found = [];
  const visit = (relativeDirectory) => {
    const absoluteDirectory = join(root, relativeDirectory);
    if (!existsSync(absoluteDirectory)) return;
    for (const entry of readdirSync(absoluteDirectory, { withFileTypes: true })) {
      const relativePath = `${relativeDirectory}/${entry.name}`;
      if (entry.isDirectory()) visit(relativePath);
      else if (entry.isFile() && entry.name === 'SKILL.md') found.push(relativePath);
    }
  };
  visit(directory);
  return found;
}

const conceptSkills = skillFiles('concepts');
const factorySkills = skillFiles('software-factory/skills');
const agentSkill = 'agentground/SKILL.md';
const expectedConceptSlugs = new Set([
  'ai-native-repo-layout', 'business-knowledge-contract', 'code-like-your-seniors',
  'db-access-and-n-plus-one-audit', 'dead-surface-detectors', 'isolated-agent-evals',
  'measurable-ai-epics', 'prod-mirror-hermetic-ci', 'recurring-bug-ratchets',
  'rust-source-analysis', 'spec-to-code-formalism', 'specialist-pr-reviewers',
  'state-machine-detection',
]);
const expectedFactorySlugs = new Set([
  'rondo-author-ticket', 'rondo-cloud-runtime', 'rondo-external-swarms', 'rondo-install',
  'rondo-local-agent', 'rondo-merge-gate', 'rondo-orchestrator', 'rondo-resume-ticket',
  'rondo-review-gate', 'rondo-ticket-access',
]);
function checkLayout(files, expected, label) {
  const slugs = new Set(files.map((file) => file.split('/').at(-2)));
  if (files.length !== expected.size) report(`expected ${expected.size} ${label} skills, found ${files.length}`);
  for (const slug of expected) if (!slugs.has(slug)) report(`missing ${label} skill directory ${slug}`);
  for (const slug of slugs) if (!expected.has(slug)) report(`unexpected ${label} skill directory ${slug}`);
  const expectedDepth = label === 'concept' ? 3 : 4;
  for (const file of files) if (file.split('/').length !== expectedDepth) report(`${file}: skill must be directly under its slug directory`);
}
checkLayout(conceptSkills, expectedConceptSlugs, 'concept');
checkLayout(factorySkills, expectedFactorySlugs, 'Software Factory');
const allSkills = [...conceptSkills, ...factorySkills];
if (!existsSync(join(root, agentSkill))) report('missing agentground/SKILL.md');
else allSkills.push(agentSkill);
if (allSkills.length !== 24) report(`expected 24 skills, found ${allSkills.length}`);

function frontmatter(file) {
  const content = read(file);
  if (!content.startsWith('---\n')) {
    report(`${file}: missing YAML frontmatter`);
    return {};
  }
  const end = content.indexOf('\n---', 4);
  if (end < 0) {
    report(`${file}: unterminated YAML frontmatter`);
    return {};
  }
  const fields = {};
  for (const line of content.slice(4, end).split('\n')) {
    const match = line.match(/^([A-Za-z][\w-]*):\s*(.*)$/);
    if (match) fields[match[1]] = match[2].trim();
  }
  if (!fields.name) report(`${file}: frontmatter name is empty or missing`);
  if (!fields.description) report(`${file}: frontmatter description is empty or missing`);
  const parts = file.split('/');
  const expected = file === agentSkill ? 'business-agent-setup' : parts[parts.length - 2];
  if (fields.name && fields.name !== expected) report(`${file}: name must be ${expected}, found ${fields.name}`);
  return fields;
}

for (const file of allSkills) {
  frontmatter(file);
  const lines = read(file).split('\n');
  lines.forEach((line, index) => {
    const links = [...line.matchAll(/\]\(([^)]+)\)/g)].map((match) => match[1].trim());
    for (const target of links) {
      if (!/^(?:https?:\/\/|#)/i.test(target)) report(`${file}:${index + 1}: skill has relative Markdown link ${target}`);
    }
  });
}

const conceptIndex = read('concepts/README.md');
const rootReadme = read('README.md');
for (const file of conceptSkills) {
  const link = file.replace(/^concepts\//, '');
  if (!rootReadme.includes(`](${file})`)) report(`README.md: missing link to ${file}`);
  if (!conceptIndex.includes(`](${link})`)) report(`concepts/README.md: missing link to ${file}`);
}

const docs = [
  'README.md', 'AGENTS.md', 'CONTRIBUTING.md', 'concepts/README.md',
  'software-factory/README.md', 'software-factory/INSTALL.md',
  ...readdirSync(join(root, 'software-factory/install')).filter((file) => file.endsWith('.md')).map((file) => `software-factory/install/${file}`),
  'software-factory/skills/README.md', 'agentground/README.md',
];
for (const file of docs) {
  if (!existsSync(join(root, file))) {
    report(`${file}: documentation file is missing`);
    continue;
  }
  const content = read(file);
  for (const match of content.matchAll(/\]\(([^)]+)\)/g)) {
    const raw = match[1].trim();
    if (/^(?:https?:\/\/|mailto:|#)/i.test(raw)) continue;
    const target = raw.split('#')[0].split('?')[0];
    if (!target) continue;
    const resolved = resolve(root, dirname(file), target);
    if (!existsSync(resolved)) report(`${file}: broken link ${raw}`);
  }
}

const ignoredExtensions = new Set(['.png', '.webp', '.jpg', '.jpeg', '.gif', '.ico', '.woff', '.woff2', '.pdf']);
const privacyPatterns = [
  { label: 'local machine path', regex: /\/Users\/[A-Za-z0-9._-]+|\/private\/tmp\/|C:\\Users\\[A-Za-z0-9._-]+/i },
  { label: 'personal gmail address', regex: /[A-Za-z0-9._%+-]+@gmail\.com\b/i },
  { label: 'netlify preview deploy hash', regex: /\b[0-9a-f]{24}--[a-z0-9-]+\.netlify\.app\b/i },
  { label: 'netlify site uuid', regex: /--site\s+[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/i },
  { label: 'secret pattern', regex: /ghp_[A-Za-z0-9]{20,}|gho_[A-Za-z0-9]{20,}|sk-proj-[A-Za-z0-9_-]{20,}|sk-ant-[A-Za-z0-9_-]{20,}|AKIA[0-9A-Z]{16}|BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY/ },
];
let scanned = 0;
let files;
try {
  files = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], { cwd: root, encoding: 'utf8' }).split('\n').filter(Boolean);
} catch (error) {
  report(`git ls-files failed: ${error.message}`);
  files = [];
}
for (const file of files) {
  if (file === 'scripts/check-repo.mjs' || file.split('/').some((part) => ['node_modules', 'dist', '.astro'].includes(part))) continue;
  if (ignoredExtensions.has(extname(file).toLowerCase())) continue;
  const absolute = join(root, file);
  if (!existsSync(absolute) || !lstatSync(absolute).isFile()) continue;
  const buffer = readFileSync(absolute);
  if (buffer.includes(0)) continue;
  scanned += 1;
  const lines = buffer.toString('utf8').split('\n');
  lines.forEach((line, index) => {
    for (const pattern of privacyPatterns) {
      if (pattern.regex.test(line)) report(`${file}:${index + 1}: ${pattern.label}`);
    }
  });
}

if (errors.length) {
  console.error(`Repository check failed with ${errors.length} issue(s).`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Repository check passed: ${allSkills.length} skills checked, ${docs.length} docs checked, ${scanned} files scanned for privacy.`);
}
