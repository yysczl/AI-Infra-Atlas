# 数据协议

事实表和原文表使用 UTF-8 JSONL，每行一个对象。面经 ID 用 `I-YYYYMMDD-NNN`，岗位用 `J-YYYYMMDD-NNN`，来源用 `S-YYYYMMDD-NNN`。原文表和事实表通过 ID 关联，新增字段与旧记录同存。

| 仓库路径 | 保存内容 |
| --- | --- |
| `data/interviews.jsonl` | 面经元数据。沿用 `company`、`department`、`role`、`role_category`、`recruitment_type`、`interview_date`、`published_at`、`rounds`、`source_ids`、`collected_at` 与去重字段。可记录 `updated_at`。 |
| `data/post-originals.jsonl` | 原帖、图片、逐条评论。 |
| `data/jobs.jsonl` | 岗位元数据。保留原岗位名、公司、部门、招聘类型、`posted_at`、招聘窗口和 `source_id`。 |
| `data/job-originals.jsonl` | 原始岗位描述。 |
| `data/sources.jsonl` | 平台、核验后的原始网址、来源标题、外部帖号或评论号、访问范围、转载关系。 |
| `data/media/`、`data/revisions/` | 原图和原文历史版本。 |
| `data/backfill.json` | 按面经 ID 记录正文、评论和 JD 的回访状态、原因和核验日期。 |
| `data/questions.jsonl` | 历史问法。 |

原帖条目使用 `id`、`sourceId`、`title`、`scope`（`full`、`partial` 或 `missing`）、`content`、`images`、`comments`、`collectedAt`、`updatedAt`。主来源与事实表的 `source_ids[0]` 一致。正文用 Markdown 或 `null`。纯图片帖可用 `full` 加原图。缺正文的记录只保留在事实表和待补队列。新增原文填写 `archiveBasis`，来源可用`archive_credit` 保留作者署名。旧 `content_markdown`、`comments`、`comment_notes` 和 `project_followups` 继续存档。回源核验后才把确认的原文录入新表。

保持内容原有逻辑结构。显式保留换行，按原样录入代码块和公式。编号不连续时，可用转义编号加 Markdown 换行保留原数字。每次核实作者编辑或补充时，把旧原文和时间存入 `data/revisions/`，然后更新当前条目。平台正文中的作者补充保留在原出现位置。

原图按顺序填写 `{file, alt, sourceUrl, ocr}`，`file` 为 `media/<文件 SHA-256>.png|jpg|jpeg|webp|gif`，文件保存至 `data/media/`。用 Markdown 图片链接嵌入以保留正文位置。图片帖可以按数组顺序显示。没有 OCR 时用 `null`，有 OCR 时逐图保存原始识别结果，可用于检索。图源 URL 和采集信息留在原文表。

评论保存 `{id, parentId, kind, publishedAt, content, sourceId}`。ID 在单帖内唯一，尽量沿用原评论 ID。根评论 `parentId` 为 `null`，上级排在回复之前。 `kind` 用 `author` 或 `discussion`。时间用 ISO 8601（含偏移）、日期或 `null`，保留实际精度。每条评论登记来源并加入事实表的 `source_ids`。有直达地址时优先使用直达地址，只有原帖地址时如实记录。

岗位原文使用 `{id, sourceId, title, scope, responsibilities, requirements, collectedAt, updatedAt}`。整份描述用 Markdown 写入 `content`，保留原有小节、职责、要求及其他招聘信息，此时 `responsibilities` 和 `requirements` 设为 `null`。兼容此前分两段保存的格式。在面经元数据的 `job_matches` 中用 `{job_id, type, evidence}` 关联。确认同岗位用 `matched`，同公司但缺少确切证据或存在公司内岗位、时间、部门差异时用 `reference`。详情页只读取已保存的 `matched` 岗位描述。

未知事实日期用 `null`，局部日期、来源冲突或日期精度写在`source_date_label`。A 为原帖候选人自述，B 为评论区候选人自述，C 为转载、转述或作者身份未核实，D 为招聘信息。沿用原始来源和场次 ID。已核实转载填写 `relation: duplicate` 和 `related_source_id`。同一来源的不同场次可用 `segment_id` 区分，无法归属的合集保留为 `unallocated_collection`。

`interviews:archive` 接受一条 JSON 对象或对象数组，要求原文 ID 已在事实表登记，且有采集时间、核验时间和归档依据。导入会校验字段及原图，保留被替换版本并原子更新原文表。
