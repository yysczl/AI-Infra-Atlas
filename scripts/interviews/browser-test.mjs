import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { makeTracker, nextRecordId, recordId } from './fixtures.mjs';
import { readingData, loadTracker } from './source.mjs';
import { buildSnapshot } from './snapshot.mjs';

async function testOriginalFormatting(page, base) {
  const tracker = mkdtempSync(join(tmpdir(), 'atlas-interviews-browser-'));
  try {
    makeTracker(tracker);
    const snapshot = buildSnapshot(readingData(loadTracker(tracker)), join(tracker, 'data'));
    const url = `${base}/interviews/`;
    await page.route(`${url}**`, route => {
      const path = route.request().url().slice(url.length);
      const body = snapshot.get(path);
      return body ? route.fulfill({ contentType: path.endsWith('.png') ? 'image/png' : 'application/json', body })
        : route.fulfill({ status: 404 });
    });
    const fixturePage = `${base}/?interview-fixture=1`;
    await page.goto(`${fixturePage}#/interviews/records/${recordId}`, { waitUntil: 'domcontentloaded' });
    await page.getByRole('heading', { name: '原编号', exact: true }).waitFor();
    assert.equal(await page.locator('.interview-markdown ol').first().getAttribute('start'), '3');
    await page.locator('.interview-markdown pre code').filter({ hasText: 'auto n = 3;' }).waitFor();
    await page.locator('.interview-markdown .katex').waitFor();
    await page.getByAltText('合成原图').scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelector('.interview-markdown img').naturalWidth > 0);
    assert.equal(await page.locator('.interview-markdown a[href^="http"]').count(), 0);
    assert.equal(await page.locator('.interview-source-links').getByRole('link', { name: '原帖资料' }).getAttribute('href'),
      'https://example.com/reference');
    await page.locator('#comment-abc #comment-def').getByText('原帖作者', { exact: true }).waitFor();
    await page.getByText('测试作者回复。', { exact: true }).waitFor();
    assert.equal(await page.locator('#comment-def time').getAttribute('datetime'), '2026-01-03T14:30+08:00');

    await page.goto(`${fixturePage}#/interviews`);
    const list = page.getByRole('list', { name: '面经列表', exact: true });
    await list.getByRole('link').waitFor();
    assert.equal(await list.locator(`a[href="#/interviews/records/${nextRecordId}"]`).count(), 0);
    await page.goto(`${fixturePage}#/interviews/records/${nextRecordId}`);
    await page.getByRole('heading', { name: '没有找到这条面经', exact: true }).waitFor();
  } finally {
    rmSync(tracker, { recursive: true, force: true });
  }
}

export async function testInterviewPages({ browser, base, artifacts }) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  try {
    const page = await context.newPage();
    const external = [];
    await context.route('**/*', route => {
      const url = route.request().url();
      if (url.startsWith(`${base}/`)) return route.continue();
      if (new URL(url).hostname === 'fonts.googleapis.com' && route.request().resourceType() === 'stylesheet') return route.abort();
      external.push(url);
      return route.abort();
    });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const heading = name => page.getByRole('heading', { name, exact: true });
    const rows = page.getByRole('list', { name: '面经列表', exact: true }).getByRole('link');
    const clear = () => page.getByRole('button', { name: '清除筛选' }).click();
    const detailUrl = id => `${base}/interviews/records/${id}.json`;
    const sample = 'I-20261208-001';

    await page.goto(`${base}/#/dashboard`);
    await page.route('**/interviews/manifest.json', route => route.fulfill({ status: 503 }), { times: 1 });
    await page.getByRole('button', { name: '面经', exact: true }).click();
    await heading('面经加载失败').waitFor();
    await page.getByRole('button', { name: '重新加载' }).click();
    await heading('面经').waitFor();
    const index = await (await fetch(`${base}/interviews/records/index.json`)).json();
    assert.deepEqual(await rows.evaluateAll(nodes => nodes.map(node => node.hash)),
      index.map(row => `#/interviews/records/${row.id}`));
    assert.deepEqual(await page.getByRole('navigation', { name: '主导航' }).getByRole('button').allTextContents(), ['面经']);
    assert.match(await rows.filter({ hasText: '腾讯 — AI Infra' }).first().innerText(), /发帖时间/);
    await page.screenshot({ path: join(artifacts, 'interviews-list.png'), fullPage: true, animations: 'disabled' });

    await page.getByLabel('公司名称').selectOption('摩尔线程');
    await page.getByLabel('招聘类型').selectOption('校招');
    await page.getByLabel('起始日期').fill('2024-11-15');
    await page.getByLabel('截止日期').fill('2024-11-15');
    await page.getByText('没有符合筛选条件的面经。').waitFor();
    await clear();
    await page.getByLabel('公司名称').selectOption('思朗科技');
    await page.getByLabel('岗位名称').selectOption('算子开发工程师');
    await page.getByLabel('招聘类型').selectOption('校招');
    await page.getByLabel('起始日期').fill('2026-10-15');
    await page.getByText('没有符合筛选条件的面经。').waitFor();
    await page.getByLabel('起始日期').fill('2026-10-14');
    await page.getByLabel('截止日期').fill('2026-10-14');
    assert.equal(await rows.count(), 1);
    await rows.first().click();
    await heading('思朗科技 — 算子开发工程师').waitFor();
    assert.equal(await page.locator('.interview-article-heading time').count(), 1);
    const originalLink = page.getByRole('link', { name: '原始面经 · 牛客网' });
    const article = await (await fetch(detailUrl(sample))).json();
    assert.equal(await originalLink.getAttribute('href'), article.source.url);
    assert.equal(await originalLink.getAttribute('target'), '_blank');
    assert.deepEqual(await page.locator('.interview-section > h2').allTextContents(),
      [article.title, '评论区', '岗位描述', '原始链接']);

    assert(article.content.includes('Nsight'));
    await page.locator('.interview-markdown').getByText(/关注哪些指标/).waitFor();
    await page.waitForFunction(() => document.querySelector('.interview-image img')?.naturalWidth > 0);
    const job = await (await fetch(`${base}/interviews/jobs/${article.jobMatch.id}.json`)).json();
    await heading('岗位职责').waitFor();
    await heading('岗位要求').waitFor();
    assert(job.content.includes('算子库设计与实现'));
    await page.getByText(/算子库设计与实现/).waitFor();
    assert.equal(await page.getByRole('link', { name: '招聘 JD · 牛客网' }).getAttribute('href'), job.source.url);

    assert.equal(await page.locator('.interview-reader > section:last-child > h2').textContent(), '原始链接');
    assert.equal(await page.getByText(/请到原帖阅读正文|暂无岗位描述/).count(), 0);
    await page.screenshot({ path: join(artifacts, 'interviews-detail.png'), fullPage: true, animations: 'disabled' });
    await page.goBack();
    await rows.first().waitFor();
    assert.equal(await page.getByLabel('岗位名称').inputValue(), '算子开发工程师');
    await clear();

    await page.getByLabel('关键词搜索').fill('怎样根据');
    await rows.first().waitFor();
    assert.equal(await rows.count(), 1);
    assert.match(await rows.first().innerText(), /思朗科技/);
    await page.goto(`${base}/#/interviews/records/I-20261209-011`);
    const moore = await (await fetch(detailUrl('I-20261209-011'))).json();
    const comment = moore.comments.find(row => row.content.includes('Hessian'));
    assert(comment, '摩尔线程面经缺少 Hessian 讨论');
    await heading('评论区').waitFor();
    const item = page.locator(`#comment-${comment.id}`);
    await item.getByText(/Hessian/).waitFor();
    assert.equal(await item.locator('time').getAttribute('datetime'), comment.publishedAt);
    const commentLinks = await page.getByRole('link', { name: '评论来源 · 牛客网' })
      .evaluateAll(links => links.map(link => link.getAttribute('href')));
    assert(commentLinks.includes(comment.source.url));
    await page.getByRole('button', { name: '切换明暗主题' }).click();
    await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
    await page.setViewportSize({ width: 390, height: 844 });
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    await page.goto(`${base}/#/interviews/questions`);
    await heading('面经').waitFor();
    await page.getByRole('button', { name: '打开导航' }).click();
    assert.deepEqual(await page.getByRole('navigation', { name: '主导航' }).getByRole('button').allTextContents(), ['面经']);
    await page.getByRole('button', { name: '关闭导航' }).click({ position: { x: 370, y: 120 } });
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    await page.locator('.search-trigger').click();
    await page.locator('.search-palette input').fill('Nsight');
    await page.locator('.search-results button').filter({ hasText: '面经' }).filter({ hasText: '算子开发工程师' }).click();
    await page.waitForURL(`**/#/interviews/records/${sample}`);
    await page.goto(`${base}/#/interviews/records/I-20261209-999`);
    await heading('没有找到这条面经').waitFor();

    const appShell = await (await fetch(base)).text();
    for (const path of [
      '/interview-tracker/data/interviews.jsonl', '/interview-tracker/data/post-originals.jsonl?raw',
      '/interview-tracker/logs/runs.jsonl',
      '/.interviews-build/previous/manifest.json',
    ]) {
      const response = await fetch(`${base}${path}`);
      const returnedShell = response.ok && response.headers.get('content-type')?.includes('text/html')
        && await response.text() === appShell;
      assert([403, 404].includes(response.status) || returnedShell, `预览服务直接提供了源文件 ${path}`);
    }
    await testOriginalFormatting(page, base);
    assert.deepEqual(external, []);
    assert.deepEqual(errors, []);
    console.log('✓ 面经筛选与正文搜索、原图、评论回复、岗位描述与出处');
  } finally {
    await context.close();
  }
}
