import { readFileSync } from 'node:fs';
import { test as base, expect, type Page } from '@playwright/test';
import { prompts } from '../src/data/prompts';
import { shots } from '../src/data/shots';
import { steps, extras } from '../src/data/guide';

const test = base.extend<{ cleanConsole: void }>({
  cleanConsole: [async ({ page }, use) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => {
      if (message.type() === 'error') errors.push(message.text());
    });
    await use();
    expect(errors, 'No page exceptions or console errors during the journey').toEqual([]);
  }, { auto: true }],
});

const routes = ['/', '/how-it-works/', '/guide/', '/examples/', '/faq/'];
const guideOrder = ['brief', 'create', 'backup', 'firstTask', 'recall', 'connect', 'automate', 'share', 'prepareEngine', 'findYourself', 'unblock'] as const;

async function noHorizontalScroll(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
}

for (const route of routes) {
  test(`${route} renders, stays in its column and leaks nothing private`, async ({ page }) => {
    await page.goto(route);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByRole('navigation', { name: /main/i }).or(page.locator('header nav').first())).toBeVisible();
    await noHorizontalScroll(page);
    const text = await page.locator('body').innerText();
    expect(text).not.toMatch(/private company|agent manager|example.invalid/i);
    expect(text).not.toMatch(/PENDING|undefined|TODO/);
  });

  test(`${route} has no horizontal scroll at 320 px`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 720 });
    await page.goto(route);
    await page.locator('details').evaluateAll(all => all.forEach(d => ((d as HTMLDetailsElement).open = true)));
    await noHorizontalScroll(page);
  });
}

test('the guide has four core steps and four options, each with a result to check', async ({ page }) => {
  await page.goto('/guide/');
  await expect(page.locator('[data-step]')).toHaveCount(steps.length + extras.length);
  for (const meta of [...steps, ...extras]) {
    const section = page.locator(`#${meta.id}`);
    await expect(section.locator('.step-meta')).toContainText(steps.includes(meta) ? `Step ${meta.badge}` : 'Optional');
    await expect(section.locator('.step-meta')).toContainText(meta.duration);
    await expect(section.getByText('What you should see')).toBeVisible();
    await expect(section.locator('details.stuck > summary')).toHaveText('If you’re stuck');
  }
  await expect(page.locator('.tested')).toHaveCount(0);
  await expect(page.locator('[data-prompt]')).toHaveCount(guideOrder.length);
  expect(await page.locator('[data-prompt]').evaluateAll(all => all.map(el => (el as HTMLElement).dataset.prompt))).toEqual(guideOrder.map(key => prompts[key].id));
});

test('every prompt says where to paste it and what will happen', async ({ page }) => {
  await page.goto('/guide/');
  for (const key of guideOrder) {
    const card = page.locator(`[data-prompt="${prompts[key].id}"]`);
    await expect(card.locator('.prompt-where')).toContainText(`Paste into ${prompts[key].where}`);
    await expect(card.locator('.prompt-happens li')).toHaveCount(prompts[key].happens.length);
    await expect(card.getByRole('button', { name: `Copy the prompt “${prompts[key].title}”` })).toBeVisible();
  }
});

test('the prompts keep their safety rules and stay readable', () => {
  for (const prompt of Object.values(prompts)) {
    expect(prompt.text.split(/\s+/).length, `${prompt.id} stays readable`).toBeLessThanOrEqual(350);
  }
  expect(prompts.create.text).toMatch(/AGENTS\.md/);
  expect(prompts.create.text).toMatch(/@AGENTS\.md/);
  expect(prompts.create.text).toMatch(/Never ask me for a password, key or token/);
  expect(prompts.create.text).toMatch(/ask me before sending, deleting, paying or sharing/);
  expect(prompts.create.text).toMatch(/\.claude\/skills and \.agents\/skills/);
  expect(prompts.create.text).toMatch(/Don't set up Git or GitHub yet/);
  expect(prompts.backup.text).toMatch(/private GitHub repository/);
  expect(prompts.backup.text).toMatch(/Never ask me for a password or token/);
  expect(prompts.backup.text).toMatch(/Never force-push/);
  expect(prompts.connect.text).toMatch(/never save one in this folder/);
  expect(prompts.firstTask.text).toMatch(/wait for my corrections/);
  expect(prompts.recall.text).toMatch(/name the file you read/);
  expect(prompts.automate.text).toMatch(/on my computer/);
  // Git rules live once in AGENTS.md; later prompts point to them.
  for (const key of ['firstTask', 'connect', 'share', 'prepareEngine', 'findYourself'] as const) {
    expect(prompts[key].text, key).toMatch(/following "Saving changes" in AGENTS\.md/);
  }
});

test('copy puts the exact prompt on the clipboard', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/guide/');
  await page.getByRole('button', { name: `Copy the prompt “${prompts.create.title}”` }).click();
  await expect(page.locator('#copy-toast')).toHaveText('Copied. Now paste it where the step says.');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(prompts.create.text.trim());
});

test('copy works from the keyboard', async ({ page, context, isMobile }) => {
  test.skip(isMobile, 'Keyboard journey runs on desktop');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/guide/');
  const button = page.getByRole('button', { name: `Copy the prompt “${prompts.brief.title}”` });
  await button.focus();
  await page.keyboard.press('Enter');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(prompts.brief.text.trim());
});

test('denied clipboard access selects the whole prompt instead', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: async () => { throw new DOMException('Clipboard denied', 'NotAllowedError'); } },
    });
  });
  await page.goto('/guide/');
  await page.getByRole('button', { name: `Copy the prompt “${prompts.firstTask.title}”` }).click();
  await expect(page.locator('#copy-toast')).toHaveText('Text selected. Use your system’s Copy command.');
  expect((await page.evaluate(() => window.getSelection()?.toString() ?? '')).trim()).toBe(prompts.firstTask.text.trim());
});

test('the guide publishes real screenshots without unfinished placeholders', async ({ page }) => {
  await page.goto('/guide/');
  await expect(page.locator('[data-shot-coming]')).toHaveCount(0);
  for (const shot of Object.values(shots)) {
    const figure = page.locator(`[data-shot="${shot.id}"]`);
    await expect(figure).toHaveCount(1);
    await expect(figure.locator('img').first()).toHaveAttribute('alt', shot.alt);
  }
});

test('real screenshots load and their zoom dialog closes with focus restored', async ({ page, isMobile }) => {
  await page.goto('/guide/');
  const frames = page.locator('[data-shot-open]');
  await expect(frames.first(), 'The guide includes at least one real screenshot').toBeAttached();

  for (const frame of await frames.all()) {
    await frame.scrollIntoViewIfNeeded();
    const thumbnail = frame.locator('img');
    await expect.poll(() => thumbnail.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);

    const dialogId = await frame.getAttribute('data-shot-open');
    const dialog = page.locator(`dialog[id="${dialogId}"]`);
    await expect(dialog).not.toBeVisible();
    await expect(dialog).toHaveAttribute('aria-label', (await thumbnail.getAttribute('alt'))!);
    await frame.click();
    await expect(dialog).toBeVisible();
    await expect.poll(() => dialog.locator('img').evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
    await dialog.getByRole('button', { name: 'Close', exact: true }).click();
    await expect(dialog).not.toBeVisible();

    if (!isMobile) {
      await expect(frame).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(dialog).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(dialog).not.toBeVisible();
      await expect(frame).toBeFocused();
    }
  }
});

test('the home explains owned memory and leads to its full lifecycle', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('From Claude');
  await expect(page.getByRole('link', { name: /Build my agent/ }).first()).toHaveAttribute('href', '/guide/');
  await expect(page.getByRole('table', { name: /memory workspace you control/ }).getByRole('rowheader')).toHaveCount(5);
  await expect(page.locator('a[href^="/examples/#"]')).toHaveCount(4);
  expect(await page.locator('.how-steps a').evaluateAll(links => links.map(a => a.getAttribute('href')))).toEqual(steps.map(step => `/guide/#${step.id}`));
  await page.getByRole('link', { name: /Follow the full memory cycle/ }).click();
  await expect(page).toHaveURL(/\/how-it-works\/$/);
  await expect(page.locator('#memory-cycle')).toContainText('fresh session');
  await expect(page.locator('#where-it-lives')).toContainText('push');
  await expect(page.locator('#your-control')).toContainText('cloud model');
  await page.getByRole('link', { name: /Build my agent/ }).click();
  await expect(page).toHaveURL(/\/guide\/$/);
});

test('the home demo plays when it is on screen', async ({ page }) => {
  await page.goto('/');
  const demo = page.locator('[data-demo]');
  await demo.scrollIntoViewIfNeeded();
  await expect(demo).toHaveClass(/is-playing/);
  const last = demo.locator('[data-demo-step="agent2"]');
  await expect(last).toHaveCSS('opacity', '0');
  await expect(last).toHaveCSS('opacity', '1', { timeout: 15_000 });
});

test('with reduced motion, the home shows everything at once', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const demo = page.locator('[data-demo]');
  await expect(demo).not.toHaveClass(/is-playing/);
  await expect(demo.locator('[data-demo-step="agent2"]')).toHaveCSS('opacity', '1');
  await expect(demo).toContainText('Prepare this week’s report.');
  await expect(page.locator('.how-steps li').last()).toHaveCSS('opacity', '1');
});

test('machine-readable summaries are discoverable, identical and link to live pages', async ({ page, request }) => {
  await page.goto('/');
  await expect(page.locator('link[rel="describedby"]')).toHaveAttribute('href', '/llms.txt');
  const canonical = await request.get('/llms.txt');
  const alias = await request.get('/llm.txt');
  expect(canonical.status()).toBe(200);
  expect(canonical.headers()['content-type']).toContain('text/plain');
  expect(alias.status()).toBe(200);
  const text = await canonical.text();
  expect(await alias.text()).toBe(text);
  expect(text).toMatch(/^# Agentground/);
  const urls = [...text.matchAll(/https:\/\/agentground\.netlify\.app[^)\s]*/g)].map(match => new URL(match[0]));
  expect(urls.length).toBeGreaterThanOrEqual(5);
  for (const url of urls) {
    const response = await request.get(url.pathname);
    expect(response.status(), url.pathname).toBe(200);
  }
});

test('switching engines keeps the same folder, by click and by keyboard', async ({ page, isMobile }) => {
  await page.goto('/how-it-works/');
  const swap = page.locator('[data-engine-swap]');
  const note = swap.locator('[data-same-folder]');
  await swap.locator('[data-engine="codex"]').click();
  await expect(swap.locator('[data-engine="codex"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(swap.locator('[data-engine="claude-code"]')).toHaveAttribute('aria-pressed', 'false');
  await expect(note).toHaveText('Codex selected. Same memory files; check retrieval in that tool.');
  await expect(swap.locator('[data-engine-detail="codex"]')).toBeVisible();
  if (!isMobile) {
    await swap.locator('[data-engine="opencode"]').focus();
    await page.keyboard.press('Space');
    await expect(note).toHaveText('OpenCode selected. Same memory files; check retrieval in that tool.');
  }
});

test('the file explorer works with arrows', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Arrow keys run on desktop');
  await page.goto('/how-it-works/');
  const explorer = page.locator('[data-repo-explorer]');
  await explorer.locator('[data-file="instructions"]').focus();
  await page.keyboard.press('ArrowDown');
  await expect(explorer.locator('[data-file="knowledge"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(explorer.locator('#file-knowledge')).toBeVisible();
  await page.keyboard.press('End');
  await expect(explorer.locator('#file-outputs')).toBeVisible();
});

test('examples show four agents and a real skill file', async ({ page }) => {
  await page.goto('/examples/');
  await expect(page.locator('article.example')).toHaveCount(4);
  await expect(page.locator('#meeting-prep')).toContainText('Shared memory, different tools.');
  await expect(page.locator('#real-skill .real-file')).toContainText('name: currency-note');
  await expect(page.locator('#real-skill .real-file')).toContainText('## When to ask');
});

test('a FAQ link opens its answer, and sources are official pages', async ({ page }) => {
  await page.goto('/faq/#cost');
  await expect(page.locator('details#cost')).toHaveAttribute('open', '');
  await expect(page.locator('details#cost')).toContainText('$20 a month');
  const hosts = await page.locator('#sources a').evaluateAll(links => links.map(a => new URL((a as HTMLAnchorElement).href).host));
  expect(hosts.length).toBeGreaterThan(15);
  for (const host of hosts) expect(host).toMatch(/(claude\.com|chatgpt\.com|opencode\.ai|github\.com)$/);
});

test('old URLs redirect to their new home', () => {
  const config = readFileSync('netlify.toml', 'utf8');
  expect(config).not.toContain('from = "/how-it-works/"');
  for (const [from, to] of [['/build/', '/guide/'], ['/go-further/', '/guide/#go-further'], ['/handbook/', '/faq/']]) {
    expect(config).toContain(`from = "${from}"\n  to = "${to}"\n  status = 301`);
  }
});
