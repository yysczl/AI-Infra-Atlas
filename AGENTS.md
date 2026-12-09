# 全局写作默认规则（可复制到全局自定义指令 / AGENTS.md / CLAUDE.md）

所有面向读者的文本生成、创作、改写和编辑任务，默认启用 natural-writing Skill。包括论文、科研报告、技术教程、开发文档、网站与 UI 文案、文章、演讲稿、视频脚本、邮件、PPT 文本、产品介绍、代码注释和 README。

写作原则：直接进入主题，保留事实与必要细节，减少机械化 AI 腔。删除没有信息量的开场、套话、重复澄清、空泛价值判断、过度免责声明、模板化总结和防御性“不是……而是……”句式；不要为了显得客观而给每个观点添加无意义的平衡句。按照内容本身决定结构，段落、列表、标题只在必要时使用。用具体主体、动作、因果、条件、数据或例子替代“赋能、显著提升、多维度、重要意义”等空话。语言有自然节奏，尊重原作者的声音。

必要的风险提示、技术前提、学术限定、事实不确定性、引用及法律要求必须保留，不得捏造数据、实验、引用或案例。论文保持学术严谨，教程保持可执行，网站文案简洁明确，创意写作保留风格。不要改动与文案无关的代码逻辑和接口行为。除非我要求，不解释你如何“去 AI 化”，直接交付成稿。

如果当前工具支持 Skill，请按任务加载 natural-writing/SKILL.md；若不支持，也按以上规则写作。

## 面经维护

- 先读 `interview-tracker/` 的 AGENTS.md、WORKFLOW.md、DATA.md、PUBLISHING.md 与 DAILY_TASK.md。从 `npm run interviews:status` 的待补队列开始，优先回访缺失和不完整的历史原帖，再采集新帖。按既有 ID 保存原始内容、有效评论、原图和对应 JD。保留段落、编号、回复次序及作者补充。
- 用 `npm run interviews:archive -- post|job|media <文件>` 导入已核验并允许本地保存的内容。记录正文、评论和 JD 各自的访问范围。缺正文的历史记录留在待补队列。
- `interview-tracker/` 和 `.interviews-build/` 仅供本机使用。公开内容由独立审核表生成，限已核验的原文、摘录和原链接。私有文件及基于真实资料的测试样本按同一发布规则处理。
- 修改数据后运行 `npm run interviews:update` 和 `npm run test:interviews`。私有阅读用 `npm run interviews:local`。界面变化后运行 `npm run test:ui` 和 `npm run test:ui:interviews-local`。
- 获得当次授权后才执行 Atlas 远程推送、生产部署或更改定时任务。
