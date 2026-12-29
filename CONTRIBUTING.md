# 贡献与持续更新指南

欢迎持续完善 **Awesome Frontend Design Skills & Projects**！本仓库采用「单一数据源 (`data/catalog.json`) + 自动化渲染 (`scripts/render_docs.py`)」模式，避免手工改乱表格与网页数据。

## 方式一：通过 Issue 快速登记（最轻量）
直接打开 GitHub **Issues → New Issue → 提交新资源 / 扩充留空槽位**，填写名称、链接、建议分类与亮点即可留档。

## 方式二：直接扩充数据源并重新生成
1. 打开 `data/catalog.json`，找到目标分类的 `items` 数组，参照 [BACKLOG.md](BACKLOG.md) 中的 JSON 模板追加新条目；
2. 若想新增定时巡检关键词，可编辑 `data/watch_queries.json`；
3. 运行本地渲染脚本自动同步全部 Markdown 文档与可视化门户：

```bash
python scripts/render_docs.py
```

4. 提交 PR 或推送到 `main`，GitHub Pages 会自动重新部署更新后的可视化网页。

## 方式三：审核定时更新自动发现的候选项目
每周一定时工作流会将新发现的高星项目存入 `data/pending_inbox.json` 并展示在 [BACKLOG.md](BACKLOG.md)。人工确认质量后移入 `data/catalog.json` 并运行 `python scripts/render_docs.py` 即可正式收录。
