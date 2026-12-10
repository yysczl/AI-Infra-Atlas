# AI Infra 原帖面经采集

在 Atlas 仓库根目录工作，使用 Asia/Shanghai 日期。读 `interview-tracker/` 下的 AGENTS.md、WORKFLOW.md、DATA.md、PUBLISHING.md、TASK_STATE.json、TODO.md 和上次采集日志。运行 `npm run interviews:status` 取得逐条待补队列。

先回访缺失或不完整的历史记录。沿用已有 ID，优先找原帖、作者更新、评论和楼中楼，并为每条面经核对对应招聘 JD。保存一批已核实的原文后，继续搜索近 7–14 天的新面经，轮换牛客、小红书、贴吧、知乎、脉脉及企业招聘官网。用公司、部门、原岗位名和招聘类型检索，核对原帖与场次后再新增记录。

在平台规则和授权允许的范围内保存原帖标题、正文、段落、编号、原始问题及追问、代码、公式、相关附图和作者补充。只做必要的 Markdown 转换和网页界面清理。通过 `npm run interviews:archive -- media <文件>` 导入原图，再以内容摘要路径嵌入正文。保留原作者署名和出处。帖子属合集时保留整篇原文并沿用既有场次 ID。

逐条保存有信息量的评论原文，包括作者回复与必要的上级和顺序。略过广告、引流、纯表情和无参考价值的跟帖。核对招聘 JD 的公司、岗位、部门、招聘类型、时间和岗位编号，逐字保留职责、要求以及同一招聘描述中的其他原始小节。近似岗位留在岗位事实表中供后续核对。

用 `npm run interviews:archive -- post <JSON>` 和 `npm run interviews:archive -- job <JSON>` 导入已允许保存的原文。按实际范围标记 `full`、`partial` 或 `missing`。遇到登录、付费或访问限制时，更新 `data/backfill.json`，分别注明正文、评论和 JD 的缺项、原因及回访入口。在查询记录中保留候选链接。停止更新总结、题库、技术考点、趋势报告和面试答案。

更新日志、TASK_STATE.json、TODO.md 和 CHANGELOG.md。运行 `npm run interviews:update` 和 `npm run test:interviews`，汇报完整、部分、缺失正文数量及评论、原图和 JD 的补录结果。按 PUBLISHING.md 将内容与代码一起提交，推送和部署须有当次授权。
