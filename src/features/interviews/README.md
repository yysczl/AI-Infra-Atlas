# Interview Atlas

`InterviewArea.jsx` 由 `App.jsx` 按模块加载。页面读取 `public/interviews/`，从清单获取索引路径，只有详情页才请求单条 JSON 与阅读用 Markdown。全站搜索在输入关键词以后加载独立索引。栏目不使用新的 localStorage 键。

| Hash 路由 | 页面 |
| --- | --- |
| `#/interviews` | 总览、频次与分布 |
| `#/interviews/companies` | 公司列表与面经筛选 |
| `#/interviews/companies/:companyId` | 公司面经、技术考点与岗位 |
| `#/interviews/records/:interviewId` | 独立面经与 Markdown 目录 |
| `#/interviews/questions` | 技术题库，可用 `?tag=` 预筛选 |
| `#/interviews/questions/:questionId` | 标准题、问法与站内学习链接 |
| `#/interviews/jobs`、`#/interviews/jobs/:jobId` | 岗位地图和详情 |
| `#/interviews/reports`、`#/interviews/reports/:reportId` | 日、周、月报告 |

Markdown 阅读器与科普视频共用 `src/components/MarkdownDocument.jsx`。阅读地址支持 `?section=`。微课用 `#/curriculum?topic=<id>` 深链，实验用 `#/labs?lab=<id>`，资源用 `#/resources?resource=<id>`。

## 数据协议 v1

- `manifest.json` 包含 `schemaVersion`、按公开内容计算的 `version`、最近审核日 `updatedAt`、最新采集日 `collectedThrough`、各实体计数及索引路径。无记录时日期为 `null`。
- `overview.json` 提供总览卡片、按独立面经计数的技术及招聘类型分布和报告引用。`taxonomy.json` 提供公开数据涉及的角色和技术标签，以及支持的报告与问题类型。
- `records/`、`questions/`、`jobs/`、`companies/` 与 `reports/` 各有 `index.json` 与按 ID 命名的详情文件。面经和报告另有同名 `.md`。原 tracker 的 `I-`、`O-`、`Q-`、`J-`、`S-` ID 直接保留。公司 ID 是规范名称的截断 SHA-256，已发布名称需要保持稳定。报告 ID 由周期类型与周期开始日构成。
- 原始问法为审核后的技术转述，保留 `questionId`、`sourceId`、`followUpTo`、`round` 和 `collectedAt`。题目详情按独立面经计频次，已知的首次及最近实际日期与首次收录日期分别保存。
- `search-index.json` 只含公司、面经、题目和岗位的标题与检索文本。题库关联维护在 `learning.js`，生成器核对微课、专题课、实验和资源 ID，并生成 `related.json` 供课程反查。
- `scripts/interviews/validate.mjs` 定义公开详情的字段约束，`scripts/interviews/snapshot.mjs` 生成索引和报告。校验器从公开详情重新计算目录并核对每个文件。连同私有 tracker 使用时还会核对审核投影。版本相同的输入不改写公开目录。

新增样本只更新事实记录与审核元数据。公司、岗位、题目、面经及报告页面依数据自动生成。学习链接需要可确认的内容对应关系，在 `learning.js` 逐题登记即可。
