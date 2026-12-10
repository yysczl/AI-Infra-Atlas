# 面经构建与发布

面经源数据、原图和代码一起提交到 Atlas 仓库。在 `interview-tracker/data/` 更新正文、评论、来源或岗位关联后，用 `npm run dev` 预览。完整和部分正文都进入列表，缺正文的线索可用 `npm run interviews:status` 查找。

`npm run interviews:update` 从当前归档生成列表、详情、图片和搜索索引，并校验构建结果。生成的文件位于 `public/interviews/`，与源数据一起提交。修改已归档的帖子或删除其正文后，下一次构建会同步更新详情与搜索结果。

推送到 GitHub 的 `main` 分支会触发 Vercel 部署。用站点的 `/interviews/manifest.json` 可以核对版本与条目数。
