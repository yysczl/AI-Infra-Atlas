# 面经阅读库

- `#/interviews` 打开面经列表。公司和原始岗位来自已审核记录，时间范围与排序都使用面试日期，缺失时采用发帖日期。两种日期都缺失的记录排在最后。
- `#/interviews/records/I-YYYYMMDD-NNN` 打开对应面经。旧版公司、题库、岗位和报告入口回到列表，既有的面经 ID 和详情链接继续使用。

`public/interviews/` 由 `scripts/interviews.mjs` 生成。版本 2 的静态快照包含面经索引、详情 JSON、Markdown 阅读稿、搜索索引，以及详情实际引用的已审核 JD。关键词搜索覆盖岗位、正文、评论与 JD。站内与全站搜索使用同一索引。

新增内容先存入私有 `interview-tracker/data/`，在 `publication.json` 审核公开稿和岗位关联，再从 Atlas 根运行 `npm run interviews:update`。公开检出副本可独立执行 `npm run check` 和 `npm run build`。
