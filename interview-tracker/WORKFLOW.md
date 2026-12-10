# 每日采集与更新

采集库位于 Atlas 仓库的 `interview-tracker/`。同一时间只安排一轮写入。更早的 tracker 保留作迁移备份。

1. 从 [TASK_STATE.json](TASK_STATE.json)、[TODO.md](TODO.md)、`logs/search-history.jsonl` 和 `logs/source-coverage.json` 恢复进度。在 Atlas 根目录运行 `npm run interviews:status`，优先回访历史缺失、部分原文和讨论区，再按上海日期搜索近 7–14 天的新面经。轮换牛客、小红书、贴吧、知乎、脉脉等来源，并覆盖推理、GPU 算子、编译器、芯片软件栈、分布式训练和集群岗位。用 [检索词配置](config/search-keywords.json) 和现有岗位原名扩大覆盖。
2. 打开候选人的原始帖子和公开评论，核对原岗位、场次、发帖时间与面试时间。依照 [数据协议](DATA.md) 保存可归档的正文、图像、作者编辑和有效评论。保留原始段落、顺序、语气及回复关系。记下可见正文范围、评论分页或楼中楼的读取范围。正文、评论或 JD 无法读取或保存时，更新 `data/backfill.json` 当中的对应项和待补原因。遇登录墙、验证码或平台限制时停在可访问范围。
3. 优先在企业招聘官网核对对应 JD，也查 BOSS 直聘、猎聘、实习僧、LinkedIn 等来源。按公司、部门、岗位、招聘类型和时间匹配。有招聘编号时一并核对。归档允许保存的原始岗位描述，保留职责、要求及其他原始小节。仅在岗位匹配有证据时关联详情页。
4. 按规范 URL、平台 ID、候选人自述和场次去重，更新既有 ID。先写入事实与来源，再通过 `npm run interviews:archive -- post <JSON>` 和 `npm run interviews:archive -- job <JSON>` 逐批保存已核实原文。允许归档的图片通过 `npm run interviews:archive -- media <文件>` 得到本地路径。更新查询和运行日志、任务状态、待办与变更历史，记录查询窗口、原帖 ID、访问结果、待补原因和继续点。同日续采合并在同一运行条目。
5. 在 Atlas 根目录运行 `npm run interviews:update` 和 `npm run test:interviews`。用 `npm run dev` 阅读本次更新，记录完整、部分及缺失正文数量、入库评论和 JD 以及快照版本。提交源文件和生成的站点文件。推送及部署流程见 [PUBLISHING.md](PUBLISHING.md)。

生成失败时按报错修复源数据，上一份通过校验的快照仍可使用。进程意外中止后，确认没有生成进程再移除遗留的 `.interviews-build/lock/` 空目录并重试。旧的 `tools/build.py` 可以按需重建历史文档，日常采集任务只更新阅读数据。
