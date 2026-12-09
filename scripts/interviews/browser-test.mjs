import assert from 'node:assert/strict';
import { join } from 'node:path';

export async function testInterviewPages({ browser, base, artifacts }) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  try {
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const heading = name => page.getByRole('heading', { name, exact: true });
    const rows = page.getByRole('list', { name: '面经列表' }).getByRole('link');
    const company = name => page.getByRole('navigation', { name: '公司目录' }).getByRole('button', { name, exact: true });
    const clear = () => page.getByRole('button', { name: '清除筛选' }).click();

    await page.goto(`${base}/#/dashboard`);
    await page.route('**/interviews/manifest.json', route => route.fulfill({ status: 503 }), { times: 1 });
    await page.getByRole('button', { name: '面经', exact: true }).click();
    await heading('面经加载失败').waitFor();
    await page.getByRole('button', { name: '重新加载' }).click();
    await heading('面经').waitFor();
    const published = await (await fetch(`${base}/interviews/records/index.json`)).json();
    assert.deepEqual(await rows.evaluateAll(nodes => nodes.map(node => node.hash)),
      published.map(row => `#/interviews/records/${row.id}`));
    assert.equal(await rows.filter({ hasText: '腾讯 — AI Infra' }).locator('time').getAttribute('datetime'), '2026-10-15');
    assert.match(await rows.filter({ hasText: '腾讯 — AI Infra' }).innerText(), /发帖时间/);
    assert.match(await rows.filter({ hasText: '思朗科技 — 算子开发工程师' }).innerText(), /面试时间 2026-10-14/);
    await page.screenshot({ path: join(artifacts, 'interviews-list-desktop.png'), fullPage: true, animations: 'disabled' });

    await company('思朗科技').click();
    assert.equal(await rows.count(), 1);
    await page.getByLabel('岗位名称').selectOption('算子开发工程师');
    await page.getByLabel('招聘类型').selectOption('社招');
    await page.getByText('没有符合筛选条件的面经。').waitFor();
    await page.getByLabel('招聘类型').selectOption('校招');
    assert.equal(await rows.count(), 1);
    await page.getByLabel('起始日期').fill('2026-10-15');
    await page.getByText('没有符合筛选条件的面经。').waitFor();
    await page.getByLabel('起始日期').fill('2026-10-14');
    await page.getByLabel('截止日期').fill('2026-10-14');
    assert.equal(await rows.count(), 1);
    await rows.first().click();
    await heading('思朗科技 — 算子开发工程师').waitFor();
    assert.deepEqual(await page.locator('.interview-markdown h2').allTextContents(), ['面经正文', '岗位描述（JD）', '信息来源']);
    await page.getByText('参考岗位描述。', { exact: true }).waitFor();
    await heading('任职要求').waitFor();
    const originalLink = page.getByRole('link', { name: '原始面经 · 牛客网' });
    assert.equal(await originalLink.getAttribute('href'), 'https://www.nowcoder.com/feed/main/detail/b394034bb17c4ded8e13ea0caaac1d64');
    assert.equal(await originalLink.getAttribute('target'), '_blank');
    assert.equal(await page.locator('.interview-markdown').getByRole('link').last().getAttribute('href'),
      'https://www.nowcoder.com/jobs/detail/463021');
    await page.screenshot({ path: join(artifacts, 'interviews-detail-desktop.png'), fullPage: true, animations: 'disabled' });
    await page.goBack();
    await rows.first().waitFor();
    assert.equal(await rows.count(), 1);
    assert.equal(await page.getByLabel('岗位名称').inputValue(), '算子开发工程师');
    await clear();

    await page.getByLabel('关键词搜索').fill('Hessian');
    await rows.filter({ hasText: '摩尔线程 — 深度学习平台开发' }).waitFor();
    assert.equal(await rows.count(), 1);
    await rows.first().click();
    await heading('评论区补充').waitFor();
    await heading('评论者补充').waitFor();
    assert.deepEqual(await page.locator('.interview-markdown h2').allTextContents(), ['面经正文', '评论区补充', '信息来源']);
    assert.equal(await page.getByRole('link', { name: '评论或补充 · 牛客网' }).getAttribute('href'),
      'https://www.nowcoder.com/discuss/comment/20909914');
    await page.getByRole('button', { name: '切换明暗主题' }).click();
    await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
    await page.setViewportSize({ width: 390, height: 844 });
    await page.screenshot({ path: join(artifacts, 'interviews-detail-mobile-dark.png'), fullPage: true, animations: 'disabled' });
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));

    await page.getByRole('link', { name: '返回面经列表' }).click();
    await heading('面经').waitFor();
    await clear();
    await page.getByLabel('公司名称').selectOption('腾讯');
    await rows.filter({ hasText: '腾讯 — AI Infra' }).waitFor();
    assert.equal(await rows.count(), 1);
    await clear();
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    await page.screenshot({ path: join(artifacts, 'interviews-list-mobile-dark.png'), fullPage: true, animations: 'disabled' });

    await page.locator('.search-trigger').click();
    await page.locator('.search-palette input').fill('Nsight');
    await page.locator('.search-results button').filter({ hasText: '面经' }).filter({ hasText: '算子开发工程师' }).click();
    await page.waitForURL('**/#/interviews/records/I-20261208-001');
    await page.goto(`${base}/#/interviews/records/I-20261209-999`);
    await heading('没有找到这条面经').waitFor();
    await page.goto(`${base}/#/interviews/questions`);
    await heading('面经').waitFor();
    assert.deepEqual(errors, []);

    for (const path of [
      '/interview-tracker/data/interviews.jsonl', '/interview-tracker/TASK_STATE.json',
      '/interview-tracker/data/publication.json', '/interview-tracker/logs/runs.jsonl',
      '/.interviews-build/previous/manifest.json',
    ]) {
      const response = await fetch(`${base}${path}`);
      assert([403, 404].includes(response.status), `预览服务公开了私有路径 ${path}`);
    }
    console.log('✓ 真实面经列表、筛选、正文、评论、JD、全站搜索、移动端、主题与私有路径隔离');
  } finally {
    await context.close();
  }
}
