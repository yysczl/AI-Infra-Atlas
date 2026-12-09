import assert from 'node:assert/strict';
import { join } from 'node:path';
import { fixtureSnapshot, organization, questionId, questionTitle, recordId } from './fixtures.mjs';

export async function testInterviewPages({ browser, base, artifacts }) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  try {
    const actual = await context.newPage();
    await actual.goto(`${base}/#/interviews`);
    await actual.getByRole('heading', { name: '面试与求职', exact: true }).waitFor();
    const manifest = await (await fetch(`${base}/interviews/manifest.json`)).json();
    const counters = await actual.locator('.interview-stats strong').allTextContents();
    assert.deepEqual(counters.map(Number), ['companies', 'records', 'questions', 'jobs'].map(key => manifest.counts[key]));
    await actual.screenshot({ path: join(artifacts, 'interviews-overview-desktop.png'), fullPage: true, animations: 'disabled' });
    if (manifest.counts.records) {
      const recent = actual.locator('.interview-summary-list a[href^="#/interviews/records/"]').first();
      await recent.click();
      await actual.locator('.interview-markdown').waitFor();
      const source = await actual.locator('.interview-source-link').first().getAttribute('href');
      assert(['https:', 'http:'].includes(new URL(source).protocol));
    }
    await actual.close();

    const files = fixtureSnapshot();
    let failedManifest = true;
    await context.route(/\/interviews\/.+\.(json|md)(?:\?.*)?$/, route => {
      const path = new URL(route.request().url()).pathname.split('/interviews/')[1];
      if (path === 'manifest.json' && failedManifest) return route.fulfill({ status: 503 });
      if (!files.has(path)) return route.fulfill({ status: 404 });
      return route.fulfill({ contentType: path.endsWith('.md') ? 'text/markdown' : 'application/json', body: files.get(path) });
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const section = name => page.getByRole('navigation', { name: '面试与求职导航' }).getByRole('link', { name });
    await page.goto(`${base}/#/dashboard`);
    await page.evaluate(() => {
      localStorage.setItem('infra-atlas-progress-v1', '{"inf-kv":true}');
      localStorage.setItem('infra-atlas-bookmarks-v1', '["inf-vllm"]');
    });
    await page.reload();
    await page.getByRole('button', { name: '面试与求职', exact: true }).click();
    await page.getByRole('heading', { name: '面试数据加载失败' }).waitFor();
    failedManifest = false;
    await page.getByRole('button', { name: '重新加载' }).click();
    await page.getByRole('heading', { name: '面试与求职', exact: true }).waitFor();
    assert.equal(await page.locator('.interview-stats strong').allTextContents().then(values => values.join(',')), '2,2,2,1');

    await section('公司面经').click();
    await page.getByRole('heading', { name: '公司面经', exact: true }).waitFor();
    await page.getByRole('link', { name: new RegExp(organization) }).waitFor();
    await page.getByLabel('公司类型').selectOption('测试企业组');
    await page.getByRole('status').filter({ hasText: '共 1 条' }).waitFor();
    await page.getByLabel('部门或业务线').selectOption('推理平台部');
    await page.getByLabel('原始岗位名称').selectOption('测试推理引擎研发');
    await page.getByLabel('岗位分类').selectOption('大模型推理与系统');
    await page.getByLabel('招聘类型').selectOption('校招');
    await page.getByLabel('轮次').selectOption('技术一面');
    await page.getByLabel('来源类型').selectOption('A');
    await page.getByLabel('面试起始日期').fill('2026-01-02');
    await page.getByText('没有符合当前筛选条件的结果。').waitFor();
    await page.getByLabel('面试起始日期').fill('2026-01-01');
    await page.getByLabel('面试截止日期').fill('2026-01-01');
    await page.getByRole('link', { name: new RegExp(organization) }).click();
    await page.getByRole('heading', { name: organization, exact: true }).waitFor();
    await page.getByRole('link', { name: /测试推理引擎研发/ }).click();

    const originalLink = page.getByRole('link', { name: '公开测试平台 · 公开来源' });
    await originalLink.waitFor();
    assert.equal(await originalLink.getAttribute('href'), 'https://example.com/record-a');
    assert.equal(await originalLink.getAttribute('target'), '_blank');
    await page.getByRole('complementary', { name: '文章目录' }).getByRole('link', { name: '评论区补充' }).click();
    const sectionLink = page.url();
    assert(sectionLink.includes('section='));
    await page.reload();
    await page.waitForFunction(() => {
      const section = new URLSearchParams(location.hash.split('?')[1]).get('section');
      const rect = document.getElementById(`interview-section-${section}`)?.getBoundingClientRect();
      return rect && rect.top >= 0 && rect.top < innerHeight;
    });
    await page.goBack();
    await page.locator('.interview-markdown').waitFor();
    assert(!page.url().includes('section='));
    await page.goForward();
    await page.waitForURL(sectionLink);
    await page.locator('.interview-markdown h2[id]').first().waitFor();

    await section('技术题库').click();
    await page.getByLabel('技术方向').selectOption('KV Cache 与缓存调度');
    await page.getByRole('link', { name: new RegExp(questionTitle) }).click();
    await page.getByRole('heading', { name: questionTitle, exact: true }).waitFor();
    await page.getByText('2 条独立面经 · 3 条问法', { exact: true }).waitFor();
    await page.getByRole('link', { name: '微课 · KV Cache 与 PagedAttention' }).click();
    await page.locator('.topic-drawer').getByRole('heading', { name: 'KV Cache 与 PagedAttention' }).waitFor();
    await page.reload();
    await page.locator('.topic-drawer .related-interview-questions').getByRole('link', { name: questionTitle }).click();
    await page.waitForURL(`**/#/interviews/questions/${questionId}`);
    await page.getByRole('link', { name: /^专题 ·/ }).click();
    await page.locator('.lesson-article .related-interview-questions').getByRole('link', { name: questionTitle }).click();
    await page.getByRole('link', { name: /^实验 ·/ }).click();
    await page.waitForURL('**/#/labs?lab=lab-kv');
    await page.goBack();
    await page.getByRole('link', { name: /^资源 ·/ }).click();
    await page.waitForURL('**/#/resources?resource=inf-kv-video');
    await page.locator('.library-search input').waitFor();
    assert((await page.locator('.library-search input').inputValue()).includes('KV Cache'));

    await page.locator('.search-trigger').click();
    await page.locator('.search-palette input').fill(organization);
    await page.locator('.search-results button').filter({ hasText: '面经' }).filter({ hasText: '测试推理引擎研发' }).click();
    await page.waitForURL(`**/#/interviews/records/${recordId}`);
    await section('岗位地图').click();
    await page.getByRole('combobox', { name: '技术栈', exact: true }).selectOption('CUDA');
    await page.getByRole('link', { name: /测试推理性能工程师/ }).click();
    await page.getByText('测试用岗位职责摘要。', { exact: true }).waitFor();
    await page.getByRole('link', { name: '招聘测试平台 · 公开来源' }).waitFor();

    await section('趋势报告').click();
    await page.getByLabel('报告类型').selectOption('daily');
    await page.getByLabel('报告排序').selectOption('asc');
    await page.locator('.interview-list a').first().click();
    await page.getByRole('heading', { name: '数据范围', exact: true }).waitFor();
    await page.goto(`${base}/#/interviews/records/unknown`);
    await page.getByRole('heading', { name: '没有找到这条内容' }).waitFor();

    await page.goto(`${base}/#/interviews`);
    await page.getByRole('heading', { name: '面试与求职', exact: true }).waitFor();
    await page.getByRole('button', { name: '切换明暗主题' }).click();
    await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
    await page.setViewportSize({ width: 390, height: 844 });
    await page.screenshot({ path: join(artifacts, 'interviews-overview-mobile-dark.png'), fullPage: true, animations: 'disabled' });
    for (const suffix of ['', '/companies', '/questions', '/jobs', '/reports', `/records/${recordId}`]) {
      await page.goto(`${base}/#/interviews${suffix}`);
      await page.locator('.interview-heading h1').waitFor();
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `面试页面横向溢出 ${suffix}`);
    }
    assert.equal(await page.evaluate(() => localStorage.getItem('infra-atlas-progress-v1')), '{"inf-kv":true}');
    assert.equal(await page.evaluate(() => localStorage.getItem('infra-atlas-bookmarks-v1')), '["inf-vllm"]');
    assert.deepEqual(errors, []);
    for (const path of ['data/interviews.jsonl', 'TASK_STATE.json', 'data/publication.json', 'logs/runs.jsonl']) {
      const response = await fetch(`${base}/interview-tracker/${path}`);
      assert([403, 404].includes(response.status), `预览服务公开了私有文件 ${path}`);
    }
    console.log('✓ 面试与求职的筛选、搜索、Markdown 深链、课程互链、岗位、报告、移动布局、明暗主题与私有路径阻断');
  } finally {
    await context.close();
  }
}
