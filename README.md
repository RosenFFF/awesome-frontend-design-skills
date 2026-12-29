# Awesome Frontend Design Skills & Projects

> 全网最全面的前端设计 AI Agent Skills、设计系统、UI 组件库、动效、3D/Shader、可视化与工程审计全景索引库

[![Interactive Portal](https://img.shields.io/badge/🌐_在线交互式可视化门户-GitHub_Pages-1B4DFF?style=for-the-badge)](https://rosenfff.github.io/awesome-frontend-design-skills/) [![Items](https://img.shields.io/badge/精选收录-249_条-0D9488?style=for-the-badge)](#完整分类索引表) [![Stars](https://img.shields.io/badge/覆盖_GitHub_Stars-5,314,522-D97706?style=for-the-badge)](INDEX.md) [![Auto Update](https://img.shields.io/github/actions/workflow/status/RosenFFF/awesome-frontend-design-skills/scheduled-update.yml?style=for-the-badge&label=定时自动更新)](https://github.com/RosenFFF/awesome-frontend-design-skills/actions/workflows/scheduled-update.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-475569?style=for-the-badge)](LICENSE)

**最后同步日期**：`2026-12-29` ｜ **GitHub 已核验开源项目**：`219` 个 ｜ **未来追踪留空槽位**：`82` 个 ｜ **自动更新频率**：每周一 10:00 (UTC+8) 自动同步

## 🌐 快速入口

- **交互式可视化门户**：👉 [https://rosenfff.github.io/awesome-frontend-design-skills/](https://rosenfff.github.io/awesome-frontend-design-skills/)（支持全文搜索、多维筛选、统计图表、索引表/卡片/架构视图切换与一键复制；本地 clone 后直接双击 `docs/index.html` 同样可用）
- **一页全量索引大表**：👉 [INDEX.md](INDEX.md)（全部条目扁平汇总，方便 `Ctrl+F` 极速检索）
- **未来留空扩展与定时发现池**：👉 [BACKLOG.md](BACKLOG.md)（预留更新槽位 + 定时巡检候选队列）
- **更新日志与贡献指南**：👉 [CHANGELOG.md](CHANGELOG.md) · [CONTRIBUTING.md](CONTRIBUTING.md)

## 🗺️ 知识体系全景架构

```mermaid
flowchart TB
    Root["前端设计 Skills 与项目全景图"]
    Root --> L1["AI Agent 设计能力层"]
    Root --> L2["视觉系统与组件原语层"]
    Root --> L3["动效、图形与跨端体验层"]
    Root --> L4["协作、审计与质量工程层"]

    L1 --> C1["01 AI Agent Frontend Skills"]
    L1 --> C8["08 Figma & Design-to-Code"]

    L2 --> C2["02 设计系统与 Design Tokens"]
    L2 --> C3["03 现代 UI 组件库与无头原语"]
    L2 --> C4["04 CSS / Tailwind / 排版色彩"]
    L2 --> C12["12 开源图标与设计灵感库"]

    L3 --> C5["05 动效、手势与页面转场"]
    L3 --> C6["06 3D / WebGL / Shader 编程"]
    L3 --> C7["07 数据可视化与无限画布"]
    L3 --> C11["11 移动端 Web/PWA 与跨端 UI"]

    L4 --> C9["09 无障碍 a11y 与 UX 审计"]
    L4 --> C10["10 性能 CWV 与视觉回归测试"]
```

## 🗂️ 12 大核心方向分类总览

| 编号 | 分类方向 | 精选数 | 累计 Stars | 核心定位 | 深度专题文档 | 留空槽位 |
| :-: | :--- | :-: | :-: | :--- | :-: | :-: |
| 01 | [**AI Agent 前端设计 Skills 生态**](#cat-01-agent-skills) | **22** | ⭐ 1299.2k | 系统梳理 2025–2026 年围绕 SKILL.md 开放标准与 npx skills 分发体系构建的 AI Coding Agent 前端设计 Skills 生态，覆盖大… | [专题指南 →](categories/01-agent-skills.md) | 7 项 |
| 02 | [**设计系统与 Design Tokens**](#cat-02-design-systems) | **21** | ⭐ 213.5k | 系统梳理企业级开源设计系统、W3C DTCG 2025.10 Design Tokens 国际标准、跨端 Token 编译与 Figma 同步工具链、现代无障碍色彩基元，以及… | [专题指南 →](categories/02-design-systems.md) | 7 项 |
| 03 | [**现代 UI 组件库与无头原语**](#cat-03-ui-components) | **22** | ⭐ 409.2k | 全面梳理 2025–2026 年现代前端 UI 组件库与无头原语生态全景，涵盖 React、Vue 3、Svelte 5 及框架无关的 22 个标杆项目。核心呈现三大范式演进… | [专题指南 →](categories/03-ui-components.md) | 7 项 |
| 04 | [**现代 CSS、Tailwind、排版与色彩系统**](#cat-04-css-tailwind-typography) | **20** | ⭐ 196.3k | 全面覆盖 2025-2026 现代前端样式工程四大核心支柱：以 Tailwind CSS v4（Oxide 引擎与 CSS-first `@theme` 配置）及变体工程为代… | [专题指南 →](categories/04-css-tailwind-typography.md) | 7 项 |
| 05 | [**Web 动效、微交互、手势与页面转场**](#cat-05-motion-animation) | **24** | ⭐ 353.2k | 全面覆盖现代 Web 动效引擎、平滑滚动、手势拖拽、矢量交互状态机、高质感微交互原语、原生 View Transitions 页面转场以及缓动与弹簧曲线调试工具，助力设计工程… | [专题指南 →](categories/05-motion-animation.md) | 6 项 |
| 06 | [**3D、WebGL、WebGPU 与创意 Shader 编程**](#cat-06-3d-webgl-shaders) | **20** | ⭐ 322.9k | 聚焦现代前端实时图形渲染全栈生态，系统梳理从 Three.js、Babylon.js、PlayCanvas 等 WebGL/WebGPU 核心引擎，到 R3F/drei、Tr… | [专题指南 →](categories/06-3d-webgl-shaders.md) | 6 项 |
| 07 | [**数据可视化、图表与无限画布引擎**](#cat-07-dataviz-diagrams) | **21** | ⭐ 751.6k | 全面覆盖现代前端数据可视化、声明式统计图表、Diagram-as-Code 文本出图、结构化节点编排、自由无限画布白板以及 WebGL/WebGPU 大规模图网络与地理空间引… | [专题指南 →](categories/07-dataviz-diagrams.md) | 7 项 |
| 08 | [**Figma 协作、Design-to-Code 与 AI UI 生成**](#cat-08-figma-design2code) | **20** | ⭐ 381.0k | 全面梳理 2025-2026 设计稿转代码与 AI 前端视觉协作全链路工具：涵盖 Figma MCP / Code Connect 设计上下文桥接、Storybook / C… | [专题指南 →](categories/08-figma-design2code.md) | 7 项 |
| 09 | [**无障碍 (a11y)、UX 法则与界面设计审计**](#cat-09-a11y-ux-audit) | **18** | ⭐ 57.2k | 聚焦前端无障碍 (a11y) 合规标准、自动化审计工具链、UX 认知心理学法则与界面设计走查体系，覆盖从 WCAG 2.2 / WAI-ARIA APG、axe-core /… | [专题指南 →](categories/09-a11y-ux-audit.md) | 7 项 |
| 10 | [**前端性能、Core Web Vitals 与视觉回归测试**](#cat-10-performance-cwv) | **19** | ⭐ 602.0k | 系统梳理现代前端性能工程、Core Web Vitals (LCP/INP/CLS) 度量调优、视觉回归测试及 Rust 极速构建工具链的核心开源生态。覆盖从 Biome/O… | [专题指南 →](categories/10-performance-cwv.md) | 7 项 |
| 11 | [**移动端 Web/PWA 与跨端原生 UI 设计**](#cat-11-mobile-crossplatform) | **20** | ⭐ 353.1k | 覆盖 2025-2026 移动端 Web/PWA、React Native / Expo 原生跨端、新兴双线程原生引擎（Lynx）及 Tauri v2 轻量桌面与移动跨端 U… | [专题指南 →](categories/11-mobile-crossplatform.md) | 7 项 |
| 12 | [**开源图标、插画素材与顶级设计灵感库**](#cat-12-icons-assets-inspiration) | **22** | ⭐ 375.3k | 涵盖现代前端高频使用的开源矢量图标库、跨集合图标编译引擎、2025–2026 兴起的 Motion 微交互动态图标、可商用开源插画与程序化头像，以及面向产品拆解、视觉创意与… | [专题指南 →](categories/12-icons-assets-inspiration.md) | 7 项 |

## 📑 完整分类索引表

> 💡 提示：点击每个分类标题后的 **「深度综述与图谱」** 可阅读该方向的系统方法论、选型对比、实操路线与专属 Mermaid 图。

<a id="cat-01-agent-skills"></a>

### 01. AI Agent 前端设计 Skills 生态（22 条）

> 系统梳理 2025–2026 年围绕 SKILL.md 开放标准与 npx skills 分发体系构建的 AI Coding Agent 前端设计 Skills 生态，覆盖大厂官方规范、设计工程大师方法论、反 AI Slop 审美体系、Figma/DevTools 闭环工具链及 Cursor Rules 社区聚合。 ｜ 📖 [阅读本分类深度综述、实操路线与 Mermaid 图谱 →](categories/01-agent-skills.md)

| 名称 | 子分类 | 类型 | 推荐 | Stars | 核心简介 |
| :--- | :--- | :--- | :-: | :-: | :--- |
| [**Anthropic Frontend Design Skill**](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | 大厂官方前端 Skills | `Agent Skill` | 必看核心 | ⭐ 213.2k | Anthropic 官方开源技能库中的标杆前端设计 Skill，引导 AI 摆脱通用模板与“AI Slop”审美，以设计总监视角先规划美学方向与视觉系统，再输出生产级前端代码。 |
| [**shadcn/ui Official Agent Skill**](https://github.com/shadcn-ui/ui/tree/main/skills/shadcn) | 大厂官方前端 Skills | `Agent Skill` | 必看核心 | ⭐ 131.9k | 内置于 shadcn-ui/ui 官方主仓的 AI Agent Skill（skills/shadcn/SKILL.md），赋予 Agent 对项目 shadcn/ui 配置、语义化 Token 与组件注册表的深度上下文感知能力。 |
| [**Emil Kowalski Design Engineering & Animation Skills**](https://github.com/emilkowalski/skills) | 设计工程与前端大师 Skills | `Agent Skill` | 必看核心 | ⭐ 69.0k | 知名设计工程师 Emil Kowalski（Sonner、Vaul 作者，曾任职 Vercel/Linear）开源的 UI 细节打磨与动效工程技能集，为 AI Agent 注入顶级交互品味与克制的物理动效直觉。 |
| [**Chrome DevTools MCP & Agent Skills**](https://github.com/ChromeDevTools/chrome-devtools-mcp) | 大厂官方前端 Skills | `Tool` | 必看核心 | ⭐ 64.9k | Google Chrome DevTools 官方开源的 MCP 服务器及配套 Skills，让 AI Agent 能够直接操控真实 Chrome 实例，完成页面调试、Lighthouse 审计与性能瓶颈归因。 |
| [**skills.sh 与 Vercel Skills CLI**](https://skills.sh/) | 标准协议与分发基建 | `Platform` | 必看核心 | ⭐ 45.6k | Vercel Labs 打造的开源 Agent Skills 中央注册中心（skills.sh）与通用包管理 CLI（npx skills），已成为全网前端设计 Skills 最主流的分发与安装入口。 |
| [**Awesome CursorRules**](https://github.com/PatrickJS/awesome-cursorrules) | 视觉自测与 Awesome 聚合目录 | `Awesome List` | 必看核心 | ⭐ 41.3k | GitHub 上最早且星标最高的 Cursor 规则开源聚合仓库，系统收录了面向各类前端框架、组件库与状态管理方案的 .cursorrules 与 .mdc 最佳实践模板。 |
| [**Vercel Agent Skills 官方前端技能集**](https://github.com/vercel-labs/agent-skills) | 大厂官方前端 Skills | `Agent Skill` | 必看核心 | ⭐ 36.5k | Vercel 官方维护的工程级前端 Agent Skills 集合，将 Vercel 团队沉淀的 Web 界面规范、React/Next.js 性能优化法则与组件设计模式封装为可按需挂载的技能包。 |
| [**Agent Skills 开放标准 (agentskills.io)**](https://agentskills.io) | 标准协议与分发基建 | `Platform` | 必看核心 | ⭐ 28.5k | 面向 AI Coding Agent 的跨平台开放技能规范与官方标准仓库，定义了模块化目录结构、按需触发的 SKILL.md 编写标准及多 Agent 兼容约定，是理解前端设计 Skills 生态的底层基石。 |
| [**Addy Osmani Web Quality Skills**](https://github.com/addyosmani/web-quality-skills) | 设计工程与前端大师 Skills | `Agent Skill` | 必看核心 | ⭐ 3.38k | Google Chrome 团队资深专家 Addy Osmani 开源的测量优先（Measurement-first）Web 质量技能集，将 Lighthouse、Core Web Vitals 与 WCAG 2.2 标准转化为可执行的 Agent… |
| [**Figma MCP Server Guide & Agent Skills**](https://github.com/figma/mcp-server-guide) | 大厂官方前端 Skills | `Agent Skill` | 必看核心 | ⭐ 2.68k | Figma 官方推出的 MCP Server 接入指南与配套 Agent Skills 仓库，打通 Figma 设计稿节点、变量 Token 到前端代码（及代码反向生成 Figma 画布）的高保真双向链路。 |
| [**UI UX Pro Max Skill**](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 社区反 AI Slop 与高审美 Skills | `Agent Skill` | 强烈推荐 | ⭐ 174.9k | 社区高热度的全栈 UI/UX 设计智能技能，通过结构化的本地设计数据库驱动 AI Agent 在编码前先检索匹配行业风格、色板、排版与交互规范，避免单调模板输出。 |
| [**Design Taste Frontend / Taste Skill**](https://github.com/Leonxlnx/taste-skill) | 社区反 AI Slop 与高审美 Skills | `Agent Skill` | 强烈推荐 | ⭐ 134.7k | 以“高品味与浏览器自检门禁”著称的社区反模板前端技能框架，旨在产出媲美一线科技公司官网（如 Figma、xAI 级别）的落地页与产品展示界面。 |
| [**Impeccable Design Direction Suite**](https://github.com/pbakaus/impeccable) | 设计工程与前端大师 Skills | `Agent Skill` | 强烈推荐 | ⭐ 132.2k | 由 Paul Bakaus 打造的反 AI Slop 设计方向与精修技能套件，通过结构化的评审与打磨命令流，迫使 AI Agent 以明确的设计观点审视排版、对比度、无障碍与视觉层次。 |
| [**Vercel Agent Browser**](https://github.com/vercel-labs/agent-browser) | 视觉自测与 Awesome 聚合目录 | `Tool` | 强烈推荐 | ⭐ 57.0k | Vercel Labs 开源的原生 Rust 浏览器自动化 CLI 与配套 Agent Skill，专为 AI Coding Agent 执行前端视觉验收、端到端交互自测与探索性 QA 而设计。 |
| [**Awesome Agent Skills (VoltAgent)**](https://github.com/VoltAgent/claude-code-skills) | 视觉自测与 Awesome 聚合目录 | `Awesome List` | 强烈推荐 | ⭐ 38.7k | 高质量跨平台 Agent Skills 开源精选目录，系统追踪主流大厂与开源社区发布的工程及前端设计技能，是持续巡检生态新项目的核心雷达。 |
| [**MengTo Skills (no-ai-design-slop)**](https://github.com/MengTo/Skills) | 社区反 AI Slop 与高审美 Skills | `Agent Skill` | 强烈推荐 | ⭐ 14.5k | DesignCode 创始人 Meng To 开源的前端设计技能合集，重点围绕反 AI 味 UI 门禁（no-ai-design-slop）与真实设计系统一致性，帮助开发者快速提升成品视觉质感。 |
| [**ibelick UI Skills**](https://github.com/ibelick/ui-skills) | 设计工程与前端大师 Skills | `Agent Skill` | 强烈推荐 | ⭐ 12.8k | 知名 UI 设计师兼工程师 Julien Thibeaut（ibelick）维护的设计工程技能集，聚焦基础 UI 约束（baseline-ui）、间距数学、Tailwind 纪律与低开销视觉审计。 |
| [**Expo Official Agent Skills**](https://github.com/expo/skills) | 大厂官方前端 Skills | `Agent Skill` | 强烈推荐 | ⭐ 4.48k | Expo 官方维护的 React Native 与 Expo 跨端 UI 开发技能包，帮助 AI Agent 规避过时路由和三方包推荐，构建符合移动端原生质感的界面与交互。 |
| [**Cursor Directory (cursor.directory)**](https://cursor.directory/) | 标准协议与分发基建 | `Platform` | 强烈推荐 | ⭐ 4.03k | 最受欢迎的社区驱动 Cursor 规则与提示词目录平台（开源后端为 pontusab/directories），汇集海量经实战验证的前端框架与 UI 工程规则模板。 |
| [**Awesome Claude Skills (ComposioHQ)**](https://github.com/ComposioHQ/awesome-claude-skills) | 视觉自测与 Awesome 聚合目录 | `Awesome List` | 进阶扩展 | ⭐ 82.4k | 社区规模领先的 Claude Code 及通用兼容代理技能索引库，汇总了大量可直接复用的模块化前端、设计评审与开发工作流技能。 |
| [**Interface Design Craft & Deslop Plugin**](https://github.com/Dammyjay93/interface-design) | 社区反 AI Slop 与高审美 Skills | `Agent Skill` | 进阶扩展 | ⭐ 6.27k | 面向 Claude Code 等代理环境打造的界面工艺插件与技能套件，强调跨会话设计系统记忆持久化与精细化去 AI 味复审，适合中大型产品的持续迭代开发。 |
| [**mblode Agent Skills (ui-design & ui-verification)**](https://github.com/mblode/agent-skills) | 社区反 AI Slop 与高审美 Skills | `Agent Skill` | 进阶扩展 | ⭐ 277 | 以“绝不无意间发布 AI Slop”为核心理念的前端工程技能库，将 UI 设计构建、排版与交互审计以及真实浏览器探针验证串联为可落地的交付防线。 |

<details><summary>📥 本分类预留更新槽位（7 项待追踪，点击展开）</summary>

- [ ] 【新标准演进】追踪 agentskills.io 规范升级、skills-lock.json 供应链安全校验与跨 IDE（Claude Code / Cursor / Codex / Gemini CLI / Antigravity）的原生兼容矩阵。
- [ ] 【视觉自检闭环】持续跟进结合 Playwright / Chrome DevTools MCP / agent-browser 的多模态视觉回归与自动修复型前端 Skills（Vision-in-the-Loop UI Audits）。
- [ ] 【设计系统同步】关注 Figma Variables、Tokens Studio 与代码端 DESIGN.md / Tailwind v4 CSS Tokens 双向同步的官方及社区 MCP Skills。
- [ ] 【反 AI Slop 细分】扩充面向 B 端复杂工作台、数据可视化大屏、移动端原生交互（iOS HIG / Material 3）及中文排版审美的垂直反套路 Skills。
- [ ] 【动效与 WebGL】追踪面向 Motion/Framer Motion、GSAP、View Transitions API 与 React Three Fiber 的高阶交互与物理动效 Skills。
- [ ] 【评估基准】建立前端设计 Skills 的客观评测维度（审美辨识度、WCAG 2.2 合规率、Core Web Vitals 达标率、Token 占用开销），追踪社区 Benchmark 仓库。
- [ ] 【定时巡检关键词】定期检索 GitHub 与 skills.sh 榜单关键词："SKILL.md frontend", "npx skills add", "no-ai-slop", "DESIGN.md skill", "ui-skills", "figma mcp skill"。

</details>

<a id="cat-02-design-systems"></a>

### 02. 设计系统与 Design Tokens（21 条）

> 系统梳理企业级开源设计系统、W3C DTCG 2025.10 Design Tokens 国际标准、跨端 Token 编译与 Figma 同步工具链、现代无障碍色彩基元，以及中西方标杆组件规范与权威目录导航，覆盖从设计源头到多端生产落地的全链路最佳实践。 ｜ 📖 [阅读本分类深度综述、实操路线与 Mermaid 图谱 →](categories/02-design-systems.md)

| 名称 | 子分类 | 类型 | 推荐 | Stars | 核心简介 |
| :--- | :--- | :--- | :-: | :-: | :--- |
| [**Ant Design**](https://ant.design/) | 国内大厂企业级设计系统 | `Design System` | 必看核心 | ⭐ 100.8k | 全球装机量领先的企业级中后台 React 设计语言与组件库，其算法化 Design Token 架构与平滑的 CSS Variables 演进路径极具工程借鉴价值。 |
| [**Material Design 3 & Material Web**](https://m3.material.io/) | 国际企业级设计系统 | `Design System` | 必看核心 | ⭐ 11.6k | Google 官方跨平台设计语言 Material 3 及其 Web Components 官方实现，以科学的动态色彩算法与完备的三层 Token 规范影响整个行业。 |
| [**Style Dictionary**](https://styledictionary.com/) | Design Tokens 标准与工具链 | `Tool` | 必看核心 | ⭐ 4.97k | 源自 Amazon、现由社区独立维护的跨平台 Design Tokens 构建系统，可将一份标准 JSON Tokens 同步编译为 Web CSS/SCSS/TS、iOS Swift 与 Android XML/Compose 产物。 |
| [**W3C Design Tokens Specification (DTCG 2025.10)**](https://www.designtokens.org/TR/2025.10/) | Design Tokens 标准与工具链 | `Guide` | 必看核心 | ⭐ 2.21k | W3C Design Tokens 社区组制定的厂商中立 Design Tokens 国际交换格式标准，定义了设计决策在设计工具与多端代码仓库间无损流转的统一数据结构。 |
| [**Radix Colors**](https://www.radix-ui.com/colors) | 原子 Token 与色彩系统 | `Tool` | 必看核心 | ⭐ 1.79k | 专为现代 Web UI 工程打造的开源语义化色彩系统，帮助团队直接跳过手工调色与暗黑模式对比度失衡的泥潭。 |
| [**Tokens Studio for Figma**](https://tokens.studio/) | Design Tokens 标准与工具链 | `Tool` | 必看核心 | ⭐ 1.64k | Figma 生态最成熟且开源的 Design Tokens 编排管理插件（原 Figma Tokens），弥补原生变量在复合 Token 与 Git 版本流协作上的短板。 |
| [**GitHub Primer（含 Primer Primitives）**](https://primer.style/) | 国际企业级设计系统 | `Design System` | 必看核心 | ⭐ 429 | GitHub 面向高信息密度开发者产品构建的开源设计系统与底层 Token 原语仓库，在可访问性、键盘交互与语义 Token 工程治理方面处于行业标杆水准。 |
| [**Apple Human Interface Guidelines (HIG)**](https://developer.apple.com/design/human-interface-guidelines/) | 平台人机规范与权威目录 | `Guide` | 必看核心 | — | Apple 官方人机界面设计指南，是跨平台视觉层级、触控反馈、空间计算、动态字体与无障碍体验设计的权威教科书。 |
| [**Microsoft Fluent UI（Fluent 2）**](https://fluent2.microsoft.design/) | 国际企业级设计系统 | `Design System` | 强烈推荐 | ⭐ 20.5k | 支撑 Microsoft 365、Teams、Dynamics 365 与 Copilot 的跨端企业级设计系统，提供从 Token 定义、Figma 套件到 Web/iOS/Android/macOS 的全栈实现。 |
| [**Semi Design**](https://semi.design/) | 国内大厂企业级设计系统 | `Design System` | 强烈推荐 | ⭐ 10.9k | 强调 DesignOps 与 DevOps 深度协同的现代企业级开源设计系统，是多品牌皮肤定制、无障碍中后台与 Figma-代码自动化流转的国内标杆。 |
| [**IBM Carbon Design System**](https://carbondesignsystem.com/) | 国际企业级设计系统 | `Design System` | 强烈推荐 | ⭐ 9.73k | IBM 基于 IBM Design Language 打造的开源企业级设计系统，极度擅长云控制台、数据可视化与复杂 B 端信息架构治理。 |
| [**Shopify Polaris**](https://polaris.shopify.com/) | 国际企业级设计系统 | `Design System` | 强烈推荐 | ⭐ 6.15k | Shopify 用来构建商家管理后台、结账与 POS 体验的开源设计系统，是电商与 SaaS 后台产品信息组织、体验一致性与文案规范的典范。 |
| [**Open Props**](https://open-props.style/) | 原子 Token 与色彩系统 | `Framework` | 强烈推荐 | ⭐ 5.64k | 轻量级、开箱即用的子原子级 CSS Custom Properties 变量集合，是快速冷启动自研设计系统或原生 CSS 项目的理想 Token 底座。 |
| [**Figma Code Connect**](https://developers.figma.com/docs/code-connect/) | Design Tokens 标准与工具链 | `Tool` | 强烈推荐 | ⭐ 1.63k | Figma 官方开源的设计-代码映射工具集，用于建立 Figma 组件变体与生产代码库组件之间的强绑定关系，显著提升设计还原度与组件复用率。 |
| [**The Component Gallery**](https://component.gallery/) | 平台人机规范与权威目录 | `Platform` | 强烈推荐 | ⭐ 360 | 聚焦 UI 组件模式与命名约定的开源横向对照库，汇总全球主流开源设计系统的真实组件文档入口。 |
| [**Adobe Spectrum（Spectrum Tokens & React Spectrum）**](https://spectrum.adobe.com/) | 国际企业级设计系统 | `Design System` | 强烈推荐 | ⭐ 0 | 统一 Adobe 全系桌面、Web 与移动创意软件体验的企业级设计系统，向 Spectrum 2 持续演进并具备高度工程化的 Token 架构。 |
| [**Design Systems Repo**](https://designsystemsrepo.com/) | 平台人机规范与权威目录 | `Platform` | 强烈推荐 | — | 业内广受认可的设计系统全景资源目录与情报聚合站，持续整理全球头部团队公开的设计系统规范与工程经验。 |
| [**Terrazzo（原 Cobalt UI）**](https://terrazzo.app/) | Design Tokens 标准与工具链 | `Tool` | 前沿追踪 | ⭐ 517 | 新一代类型安全的 W3C DTCG 原生 Design Tokens 工具链与代码生成器，专为现代前端 CI/CD 与严格设计规范校验而打造。 |
| [**Awesome Design Systems**](https://github.com/alexpate/awesome-design-systems) | 平台人机规范与权威目录 | `Awesome List` | 进阶扩展 | ⭐ 26.6k | GitHub 高星社区维护的开源设计系统精选清单，覆盖国内外众多科技公司的公开设计语言、组件文档与源码链接。 |
| [**Arco Design**](https://arco.design/) | 国内大厂企业级设计系统 | `Design System` | 进阶扩展 | ⭐ 5.80k | 字节跳动开源的企业级中后台设计系统，围绕「组件库 + Design Lab 主题商店 + 物料平台」构建了完整的多业务线复用模型。 |
| [**Adobe Leonardo**](https://leonardocolor.io/) | 原子 Token 与色彩系统 | `Tool` | 进阶扩展 | ⭐ 2.23k | Adobe 开源的对比度驱动自适应色彩系统与 JS 算法库，面向需要严格满足无障碍对比度与多主题色板计算的团队。 |

<details><summary>📥 本分类预留更新槽位（7 项待追踪，点击展开）</summary>

- [ ] 跟踪 W3C DTCG 规范 2026+ 迭代：重点关注 Multi-theme Resolver 模块深化、Design Tools 原生导入导出兼容性（Figma / Penpot / Sketch）以及 Typography/Motion 复合 Token 扩展。
- [ ] 追踪 AI Agent 与设计系统融合趋势：重点收录 Figma MCP Server + Code Connect 协同工作流、面向 LLM 的 Design System llms.txt / Token Schema 规范与自动合规审计工具。
- [ ] 关注宽色域与感知对比度标准演进：持续追踪 OKLCH、Display P3 与 APCA（WCAG 3 候选算法）在主流 Token 生成器及浏览器原生 `color-mix()` / `light-dark()` 中的落地实践。
- [ ] 监测企业级设计系统向 Web Components 与零运行时 CSS 的收敛：重点关注 Shopify Polaris、Adobe Spectrum 2、IBM Carbon Web Components 与 Ant Design v6 `zeroRuntime` 演进。
- [ ] 补齐跨端交互新范式的 Web 适配方案：跟踪 Google Material 3 Expressive 动态形状/物理弹簧动效与 Apple Liquid Glass 材质规范在 Web CSS/WebGL 中的标准化转译资源。
- [ ] 扩充国内与垂直领域高潜力子类目：计划补充 Tencent TDesign、Element Plus、Vant、shadcn/ui 风格 Token 主题生态（如 Tailwind CSS v4 `@theme` 结合 DTCG）等精选条目。
- [ ] 建立 DesignOps 治理与度量指标巡检清单：定期检索 Token 覆盖率扫描器、样式漂移（Style Drift）CI 门禁、自动化视觉回归与多品牌主题回归测试工具。

</details>

<a id="cat-03-ui-components"></a>

### 03. 现代 UI 组件库与无头原语（22 条）

> 全面梳理 2025–2026 年现代前端 UI 组件库与无头原语生态全景，涵盖 React、Vue 3、Svelte 5 及框架无关的 22 个标杆项目。核心呈现三大范式演进：底层无头原语由 Radix UI 单核演进为 Base UI、React Aria、Ark UI、Reka UI 与 Bits UI 多极格局（shadcn/ui 已于 2026 年将 Base UI 设为默认底座）；分发模式全面转向源码所有权、开放 Registry 与 MCP AI 协同；视觉层形成全功能企业库、Tailwind v4 零运行时 CSS 库与高审美动效组件集三足鼎立的工程选型体系。 ｜ 📖 [阅读本分类深度综述、实操路线与 Mermaid 图谱 →](categories/03-ui-components.md)

| 名称 | 子分类 | 类型 | 推荐 | Stars | 核心简介 |
| :--- | :--- | :--- | :-: | :-: | :--- |
| [**Mantine**](https://mantine.dev) | 全功能现代 React 组件库 | `Framework` | 必看核心 | ⭐ 32.2k | 面向中后台与复杂生产力应用的 TypeScript-first 全功能 React UI 框架，涵盖表单、日期、图表、富文本、通知与排班日历等开箱即用套件，开发效率极高。 |
| [**Radix UI Primitives**](https://www.radix-ui.com/primitives) | 无头组件原语 (React) | `Framework` | 必看核心 | ⭐ 19.9k | React 生态最具里程碑意义的无样式、开箱即用无障碍原语库，涵盖 Dialog、Popover、Dropdown Menu、Tabs 等高频交互组件，适合构建高定制设计系统。 |
| [**React Aria & React Spectrum**](https://react-aria.adobe.com) | 无头组件原语 (React) | `Framework` | 必看核心 | ⭐ 16.2k | Adobe 开源的企业级无障碍 UI 原语与设计系统单仓，覆盖极其复杂的表格、日期选择器、树视图与焦点管理场景，代表 WAI-ARIA 工程实现的最高标准。 |
| [**Base UI (MUI)**](https://base-ui.com) | 无头组件原语 (React) | `Framework` | 必看核心 | ⭐ 11.8k | 由 Material UI、早期 Radix UI 与 Floating UI 核心成员联手打造的新一代 React 无样式无障碍组件原语库，补齐了复杂表单与浮层组件的原生短板。 |
| [**coss ui (原 Origin UI)**](https://coss.com/ui) | 代码所有权与 Registry 范式 | `Design System` | 必看核心 | ⭐ 11.4k | Cal.com 开源的新一代复制粘贴式 React 设计系统与细粒度组件块集合，延续 Origin UI 极高视觉精细度，专注现代 SaaS 与 AI 应用界面工程。 |
| [**shadcn-vue**](https://www.shadcn-vue.com) | Vue 3 生态组件库与无头体系 | `Design System` | 必看核心 | ⭐ 10.9k | Vue 3 生态最具影响力的代码所有权式 UI 组件体系，将 shadcn/ui 的极简审美、Tailwind CSS 定制自由度与 Reka UI 无障碍原语完整引入 Vue 与 Nuxt 工程。 |
| [**React Bits**](https://reactbits.dev) | 高审美动效与设计工程组件集 | `GitHub Repo` | 强烈推荐 | ⭐ 55.3k | 主打高创意视觉动效、文字动画与可交互着色器背景的开源 React 组件库，以极低的接入成本大幅提升前端界面的质感与记忆点。 |
| [**DaisyUI**](https://daisyui.com) | 全功能现代 React 组件库 | `Framework` | 强烈推荐 | ⭐ 43.3k | 基于 Tailwind CSS 的纯 CSS 语义化类名组件库，零 JS 运行时依赖且完全框架无关（支持 React、Vue、Svelte、Astro、HTMX），以极低心智负担提供多套内置主题。 |
| [**Chakra UI**](https://chakra-ui.com) | 全功能现代 React 组件库 | `Framework` | 强烈推荐 | ⭐ 40.8k | 模块化的现代 React 组件库，以简洁的属性式样式 API、完善的设计令牌（Design Tokens）与深色模式支持著称，v3 完成了向现代无头底层与高性能样式体系的代际跃迁。 |
| [**HeroUI (原 NextUI)**](https://www.heroui.com) | 全功能现代 React 组件库 | `Design System` | 强烈推荐 | ⭐ 31.5k | 兼具极高默认审美与严谨无障碍体验的现代 React 组件库，v3 实现零动画运行时开销与 Tailwind v4 深度融合，同时覆盖 Web 与 React Native 跨端研发。 |
| [**Headless UI**](https://headlessui.com) | 无头组件原语 (React) | `Framework` | 强烈推荐 | ⭐ 28.9k | Tailwind Labs 官方维护的无样式无障碍组件库，专注与 Tailwind CSS 无缝配合，提供 Dialog、Combobox、Listbox、Popover 等核心组件，同时支持 React 与 Vue。 |
| [**Element Plus**](https://element-plus.org) | Vue 3 生态组件库与无头体系 | `Framework` | 强烈推荐 | ⭐ 27.9k | Element UI 的官方 Vue 3 继任者，由社区长期维护的企业级桌面端组件库，主打极高的业务覆盖率、成熟规范与超大规模团队协作稳定性。 |
| [**Magic UI**](https://magicui.design) | 高审美动效与设计工程组件集 | `Design System` | 强烈推荐 | ⭐ 24.6k | 面向设计工程师的开源 React 动效组件库，基于 TypeScript、Tailwind CSS 与 Motion 构建，是打造现代科技产品官网与交互展示页的头部组件集。 |
| [**Naive UI**](https://www.naiveui.com) | Vue 3 生态组件库与无头体系 | `Framework` | 强烈推荐 | ⭐ 18.7k | 面向 Vue 3 的高性能、TypeScript 原生组件库，提供 90+ 完整组件与高度可编程的主题定制引擎，兼顾现代轻盈审美与复杂业务场景开发效率。 |
| [**Liquid Glass React**](https://github.com/rdev/liquid-glass-react) | Apple 液态玻璃质感组件 | `GitHub Repo` | 强烈推荐 | ⭐ 7.09k | 复刻 Apple Liquid Glass（液态玻璃）光学折射与边缘弯曲质感的 React 组件库，支持动态透镜畸变、色散高光、模糊度与弹性交互参数调节。 |
| [**Ark UI**](https://ark-ui.com) | 跨框架与多端无头原语 | `Framework` | 强烈推荐 | ⭐ 5.52k | 由 Chakra 团队打造的跨框架无头 UI 组件库，基于有限状态机引擎 Zag.js 构建，适合多技术栈组织统一跨前端框架的交互规范与设计系统底座。 |
| [**Bits UI (Svelte 5 无头原语)**](https://www.bits-ui.com) | 跨框架与多端无头原语 | `Framework` | 强烈推荐 | ⭐ 3.73k | Svelte 5 生态主力无样式无障碍组件库，以声明式组件 API 提供完整键盘交互与 WAI-ARIA 支持，是构建现代 Svelte 设计系统的首选原语底座。 |
| [**Aceternity UI**](https://ui.aceternity.com) | 高审美动效与设计工程组件集 | `Platform` | 强烈推荐 | — | 高视觉冲击力的 React 动效组件平台，专为追求差异化品牌视觉的落地页、AI 产品展示与作品集提供开箱即复制的交互特效与背景组件。 |
| [**Kokonut UI**](https://kokonutui.com) | 高审美动效与设计工程组件集 | `GitHub Repo` | 前沿追踪 | ⭐ 2.55k | 开源极简主义 React 动效组件集，基于 Tailwind CSS、shadcn/ui 与 Motion，擅长在克制耐看的视觉语言下注入流畅的 AI 与 SaaS 交互细节。 |
| [**Skiper UI**](https://skiper-ui.com) | 高审美动效与设计工程组件集 | `Platform` | 前沿追踪 | — | 专注于前卫创意开发与高端落地页动效的 React 组件平台，融合 Tailwind CSS、Motion 与现代排版美学，主打流畅的滚动叙事与交互视觉细节。 |
| [**Ariakit**](https://ariakit.com) | 无头组件原语 (React) | `Framework` | 进阶扩展 | ⭐ 8.69k | 前身为 Reakit，聚焦深度 WAI-ARIA 合规与细粒度底层组合能力的 React 无头原语工具包，适合需要极致定制键盘导航与复合控件行为的高阶团队。 |
| [**Cult UI**](https://www.cult-ui.com) | 高审美动效与设计工程组件集 | `GitHub Repo` | 进阶扩展 | ⭐ 8.28k | 面向设计工程师的 shadcn 兼容开源组件集合，强调细腻的物理阻尼、纹理质感与克制微交互，帮助应用跳出默认模板的视觉同质化。 |

<details><summary>📥 本分类预留更新槽位（7 项待追踪，点击展开）</summary>

- [ ] 持续追踪 Base UI (mui/base-ui) v1.x/v2 演进与 shadcn/ui 双原语 (Base UI vs Radix UI) 生态分化及迁移工具链
- [ ] 跟踪浏览器原生 Web 平台原语 (Popover API、CSS Anchor Positioning、@starting-style、Customizable Select) 对无头 JS 运行时体积的替代进展
- [ ] 监测主流组件库 AI-Ready 与 MCP Server 生态 (shadcn MCP、HeroUI MCP、Mantine Agent Skills 等) 的标准化落地
- [ ] 巡检高审美 Registry 新锐组件库 (如 Motion Primitives、Animate UI、21st.dev 聚合生态、Skiper UI、Kokonut UI) 的开源化与许可变动
- [ ] 追踪 Vue 3 无头底座 Reka UI (unovue/reka-ui) 与 Svelte 5 Runes 原语 (Bits UI / Melt UI Next) 的跨版本兼容性与性能基准
- [ ] 关注 React 19.2+ 新特性 (Activity、View Transitions API) 在 Mantine、React Aria 与动效组件库中的生产级融合
- [ ] 定时巡检关键检索词：base-ui shadcn default、react-aria spectrum 2、tailwind v4 component library、ui registry mcp server

</details>

<a id="cat-04-css-tailwind-typography"></a>

### 04. 现代 CSS、Tailwind、排版与色彩系统（20 条）

> 全面覆盖 2025-2026 现代前端样式工程四大核心支柱：以 Tailwind CSS v4（Oxide 引擎与 CSS-first `@theme` 配置）及变体工程为代表的原子化开发流；以 Lightning CSS、UnoCSS、Panda CSS、Vanilla Extract、StyleX 与 Open Props 为代表的零运行时与编译期 CSS 基础设施；以 Utopia、Typescale、Fontsource、Fontshare、V-Fonts 为代表的流式字阶与自托管可变字体体系；以及以 OKLCH 感知均匀色彩空间、P3 广色域、APCA 对比度与 Tweakcn/Radix Colors 为核心的现代主题与色彩工程。 ｜ 📖 [阅读本分类深度综述、实操路线与 Mermaid 图谱 →](categories/04-css-tailwind-typography.md)

| 名称 | 子分类 | 类型 | 推荐 | Stars | 核心简介 |
| :--- | :--- | :--- | :-: | :-: | :--- |
| [**Tailwind CSS v4**](https://tailwindcss.com) | Tailwind CSS v4 与变体工程 | `Framework` | 必看核心 | ⭐ 99.3k | 原子化 CSS 事实标准框架的第四代架构重写，原生拥抱 Cascade Layers、Container Queries、P3 广色域 OKLCH 色彩与零配置自动内容扫描。 |
| [**UnoCSS**](https://unocss.dev) | 原子化与零运行时 CSS 引擎 | `Framework` | 必看核心 | ⭐ 19.0k | 即时、高度可扩展的按需原子化 CSS 引擎，以预设（Presets）架构而非内置硬编码工具类著称，兼顾极致构建速度与自定义 DSL 灵活性。 |
| [**Tweakcn**](https://tweakcn.com) | OKLCH 色彩系统与主题生成器 | `Tool` | 必看核心 | ⭐ 10.7k | 专为 shadcn/ui 与 Tailwind CSS v4 打造的可视化交互主题编辑器与生成器，打通从视觉调优到生产级 OKLCH CSS 变量落地的最后一公里。 |
| [**Lightning CSS**](https://lightningcss.dev) | 原子化与零运行时 CSS 引擎 | `Tool` | 必看核心 | ⭐ 7.76k | 使用 Rust 编写的超高速现代 CSS 解析器、转换器、打包器与压缩器，取代传统 PostCSS + Autoprefixer + cssnano 组合的新一代底层工具链。 |
| [**Class Variance Authority (CVA)**](https://cva.style) | Tailwind CSS v4 与变体工程 | `Tool` | 必看核心 | ⭐ 6.93k | 轻量级、无框架绑定的变体样式声明工具，用于将零散的原子化类名封装为结构化、类型安全的组件设计系统 API。 |
| [**Fontsource**](https://fontsource.org) | 现代排版、流式字阶与字体工程 | `Platform` | 必看核心 | ⭐ 6.38k | 开源自托管 Web 字体打包与分发平台，将上千款主流开源与可变字体封装为标准 NPM 包，实现前端字体资产的依赖化与极致 LCP 性能优化。 |
| [**tailwind-merge**](https://github.com/dcastil/tailwind-merge) | Tailwind CSS v4 与变体工程 | `Tool` | 必看核心 | ⭐ 5.71k | 面向 Tailwind CSS 的智能运行时类名合并工具，按语义自动消解冲突的工具类（如 px-2 与 px-4 合并为 px-4），保障组件二次覆盖的可控性。 |
| [**Tailwind Variants (tv)**](https://www.tailwind-variants.org) | Tailwind CSS v4 与变体工程 | `Framework` | 必看核心 | ⭐ 3.34k | 专为 Tailwind CSS 组件库打造的一等变体 API，解决复杂多插槽（Slots）组件的类型安全变体组合与类名冲突合并问题。 |
| [**OKLCH Color Picker & Converter**](https://oklch.com) | OKLCH 色彩系统与主题生成器 | `Tool` | 必看核心 | ⭐ 2.04k | 由 Evil Martians 开源的标杆级 OKLCH 选色器与格式转换工具，专为现代 CSS 感知均匀色彩与广色域设计而生。 |
| [**Utopia (Fluid Type & Space)**](https://utopia.fyi) | 现代排版、流式字阶与字体工程 | `Tool` | 必看核心 | ⭐ 144 | 现代流式响应式排版与间距系统的开创性方法论及在线计算器，用纯 CSS clamp() 实现跨屏幕尺寸的连续无断点比例缩放。 |
| [**Vanilla Extract**](https://vanilla-extract.style) | 原子化与零运行时 CSS 引擎 | `Framework` | 强烈推荐 | ⭐ 10.5k | 零运行时「TypeScript 中的样式表（Stylesheets-in-TypeScript）」方案，在构建期将强类型 TS 样式文件编译为标准静态 CSS 文件。 |
| [**Tailwind CSS Typography**](https://github.com/tailwindlabs/tailwindcss-typography) | Tailwind CSS v4 与变体工程 | `Tool` | 强烈推荐 | ⭐ 6.50k | Tailwind Labs 官方第一方排版插件，通过 .prose 工具类为 Markdown、富文本与 CMS 渲染的原生 HTML 内容提供开箱即用的出版级排版默认值。 |
| [**Panda CSS**](https://panda-css.com) | 原子化与零运行时 CSS 引擎 | `Framework` | 强烈推荐 | ⭐ 6.29k | Chakra UI 团队打造的通用、类型安全、构建期零运行时 CSS-in-JS 框架，面向需要严格 Design Tokens 与跨框架组件配方的中大型团队。 |
| [**Realtime Colors**](https://realtimecolors.com) | OKLCH 色彩系统与主题生成器 | `Tool` | 强烈推荐 | ⭐ 939 | 开源的实时网页配色与排版可视化预览工具，将调色板直接映射到完整真实网页布局中即时检验层次感与可读性。 |
| [**Fontshare**](https://www.fontshare.com) | 现代排版、流式字阶与字体工程 | `Platform` | 强烈推荐 | — | Indian Type Foundry 推出的高质量免费商用字体服务平台，专注提供出版级与品牌级现代西文字体及可变字体家族。 |
| [**Typescale**](https://typescale.com) | 现代排版、流式字阶与字体工程 | `Tool` | 强烈推荐 | — | 交互式模块化字阶（Modular Scale）视觉计算与预览工具，帮助设计师与前端工程师快速构建数学比例和谐的排版层级系统。 |
| [**StyleX**](https://stylexjs.com) | 原子化与零运行时 CSS 引擎 | `Framework` | 前沿追踪 | ⭐ 10.6k | Meta 开源的企业级编译期原子化样式系统，提供确定性样式合并（无优先级冲突）、零运行时注入开销与跨组件强类型样式契约。 |
| [**Evil Martians Harmony Palette**](https://github.com/evilmartians/harmony) | OKLCH 色彩系统与主题生成器 | `Design System` | 前沿追踪 | ⭐ 251 | 融合 OKLCH、Display P3 广色域与 APCA 感知对比度算法打造的开源无障碍 UI 调色板系统，完美兼容现代 Tailwind CSS 工程体系。 |
| [**Huemint**](https://huemint.com) | OKLCH 色彩系统与主题生成器 | `Tool` | 进阶扩展 | — | 基于机器学习的上下文感知配色生成器，能够直接结合具体 UI 布局权重与对比度约束生成可直接落地的品牌与界面配色方案。 |
| [**V-Fonts (Variable Fonts)**](https://v-fonts.com) | 现代排版、流式字阶与字体工程 | `Platform` | 进阶扩展 | — | 专注 OpenType 可变字体（Variable Fonts）的权威交互式目录与实验平台，帮助开发者探索单文件多轴字体在性能与动态排版上的极限能力。 |

<details><summary>📥 本分类预留更新槽位（7 项待追踪，点击展开）</summary>

- [ ] [前沿规范追踪] 持续跟进 W3C CSS Color Level 5（relative color syntax、color-mix()、light-dark()、contrast-color()）在主流浏览器 Baseline 的全量落地情况。
- [ ] [核心引擎演进] 追踪 Tailwind CSS v4.2+ 迭代、UnoCSS presetWind4 与 StyleX unplugin 的生态兼容与构建性能基准对比。
- [ ] [待补充子类目] 补充现代原生 CSS 布局与交互新原语专题（Anchor Positioning、@scope、Scroll-driven Animations、View Transitions、Subgrid）。
- [ ] [对比度标准升级] 跟进 WCAG 3 与 APCA（Advanced Perceptual Contrast Algorithm）算法标准化进展，及自动化 Lint/CI 对比度门禁工具。
- [ ] [字体与排版自动化] 追踪可变字体（Variable Fonts）中文字体子集化（CN Font Split）与 CSS text-box-trim / text-wrap: pretty 的跨端排版实践。
- [ ] [主题生态巡检] 定时巡检 shadcn/ui Registry 与 Tweakcn 社区主题格式规范演进，以及 Design Tokens Format Module（DTCG）与 CSS @theme 的双向同步工具链。
- [ ] [色彩计算引擎扩展] 待补充程序化色彩工程库专题对比（Color.js、Culori、Adobe Leonardo），服务多品牌白标与动态主题换肤场景。

</details>

<a id="cat-05-motion-animation"></a>

### 05. Web 动效、微交互、手势与页面转场（24 条）

> 全面覆盖现代 Web 动效引擎、平滑滚动、手势拖拽、矢量交互状态机、高质感微交互原语、原生 View Transitions 页面转场以及缓动与弹簧曲线调试工具，助力设计工程师打造 60fps 丝滑且克制的界面体验。 ｜ 📖 [阅读本分类深度综述、实操路线与 Mermaid 图谱 →](categories/05-motion-animation.md)

| 名称 | 子分类 | 类型 | 推荐 | Stars | 核心简介 |
| :--- | :--- | :--- | :-: | :-: | :--- |
| [**Motion (原 Framer Motion)**](https://motion.dev) | 通用动画引擎 | `Framework` | 必看核心 | ⭐ 37.6k | 现代前端最主流的声明式与混合驱动动画引擎，原生兼顾 React/Vue/Vanilla JS，提供顶级的布局过渡、弹簧物理与滚动交互能力。 |
| [**GSAP (GreenSock Animation Platform)**](https://gsap.com) | 通用动画引擎 | `Framework` | 必看核心 | ⭐ 33.3k | 框架无关的高性能时间轴动画工业标杆，现已全插件免费开放，擅长复杂序列编排、滚动驱动叙事、SVG 形变与 Canvas/WebGL 属性补间。 |
| [**dnd-kit**](https://github.com/clauderic/dnd-kit) | 平滑滚动与手势拖拽 | `Framework` | 必看核心 | ⭐ 18.1k | 现代 React 生态最普及的模块化无障碍拖拽排序工具箱，以低耦合架构、丰富传感器和完善的键盘/读屏无障碍能力著称。 |
| [**Sonner**](https://github.com/emilkowalski/sonner) | 高质感微交互与 UI 原语 | `GitHub Repo` | 必看核心 | ⭐ 13.8k | 高度打磨的现代 React Toast 通知组件库，兼具堆叠动效、滑动手势关闭与 Promise 状态联动，已成为现代 SaaS 界面默认标配。 |
| [**cmdk**](https://github.com/dip/cmdk) | 高质感微交互与 UI 原语 | `GitHub Repo` | 必看核心 | ⭐ 13.5k | 专为现代效率型 Web 应用打造的极速无样式命令面板（Command Palette）React 组件，兼具无障碍合规与丝滑键盘体验。 |
| [**Easings.net**](https://easings.net/) | 缓动曲线与弹簧调试工具 | `Tool` | 必看核心 | ⭐ 8.75k | 经典的 Web 缓动函数可视化速查表与开源参考工具，是选型自然加减速曲线、告别机械线性过渡的第一站。 |
| [**bezier-easing**](https://github.com/gre/bezier-easing) | 三次贝塞尔缓动曲线引擎 | `GitHub Repo` | 必看核心 | ⭐ 1.80k | 轻量高性能的三次贝塞尔曲线（Cubic Bézier）缓动计算库，将 CSS transition-timing-function 同款控制点精确复现到 JavaScript / Canvas / WebGL 动画中。 |
| [**View Transition API (MDN Web Docs)**](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API) | 浏览器原生转场与框架集成 | `Guide` | 必看核心 | — | W3C 与 MDN 官方权威参考文档，系统涵盖浏览器原生 SPA/MPA 页面转场、共享元素形变与伪元素树定制标准。 |
| [**Anime.js**](https://github.com/juliangarnier/anime) | 通用动画引擎 | `Framework` | 强烈推荐 | ⭐ 76.7k | 轻量优雅的 JavaScript 动画引擎，v4/v5 全面迈向现代 ES 模块架构与 WebGPU/3D 场景适配，兼顾极小体积与强大交错编排能力。 |
| [**Lenis**](https://github.com/darkroomengineering/lenis) | 平滑滚动与手势拖拽 | `GitHub Repo` | 强烈推荐 | ⭐ 18.1k | 业界口碑最佳的轻量级高性能平滑滚动引擎，保留原生滚动语义的同时提供细腻的阻尼惯性体验，完美协同 ScrollTrigger 与 WebGL。 |
| [**AutoAnimate**](https://github.com/formkit/auto-animate) | 通用动画引擎 | `Tool` | 强烈推荐 | ⭐ 14.0k | 零配置、即插即用的轻量级自动布局过渡工具，仅需一行代码即可为 React、Vue、Svelte 或原生 JS 的 DOM 增删重排赋予丝滑动画。 |
| [**Pragmatic drag and drop**](https://github.com/atlassian/pragmatic-drag-and-drop) | 平滑滚动与手势拖拽 | `Framework` | 强烈推荐 | ⭐ 12.8k | Atlassian 开源的超轻量、无框架且面向大规模生产场景的拖拽工具链，依托原生 HTML5 DnD 实现高性能虚拟列表与复杂树形拖拽。 |
| [**Vaul**](https://github.com/emilkowalski/vaul) | 高质感微交互与 UI 原语 | `GitHub Repo` | 强烈推荐 | ⭐ 8.90k | 面向 React 的无样式手势抽屉组件，专注将原生 iOS 级跟手阻尼拖拽与底部弹窗交互质感带入 Web 与移动端网页。 |
| [**Motion Primitives**](https://github.com/ibelick/motion-primitives) | 高质感微交互与 UI 原语 | `Design System` | 强烈推荐 | ⭐ 7.36k | 基于 Motion 与 Tailwind CSS 的开源高质感微交互组件套件，帮助前端工程师快速落地精致、克制且可深度定制的界面动效。 |
| [**Animate UI**](https://github.com/imskyleen/animate-ui) | 微交互动效组件库 | `GitHub Repo` | 强烈推荐 | ⭐ 5.61k | 基于 React、TypeScript、Tailwind CSS、Motion 与 Radix/Base 原语构建的开源全动效 UI 组件集合，支持通过 shadcn CLI 按需拷贝源码到项目。 |
| [**Rive Web & React Runtime**](https://rive.app/docs) | 矢量动效与交互状态机 | `Platform` | 强烈推荐 | ⭐ 1.08k | 以可视化状态机为核心的实时交互式矢量动画平台与 WebAssembly 运行时，非常适合复杂拟人角色、交互引导页与高质感产品插画。 |
| [**dotLottie Web**](https://github.com/LottieFiles/dotlottie-web) | 矢量动效与交互状态机 | `Framework` | 强烈推荐 | ⭐ 992 | LottieFiles 官方推出的新一代 WASM/Canvas 矢量动画运行时，全面支持 `.lottie` 压缩容器格式与高性能多动画并发播放。 |
| [**Cubic-Bezier.com**](https://cubic-bezier.com/) | 缓动曲线与弹簧调试工具 | `Tool` | 强烈推荐 | — | 直观高效的交互式 CSS `cubic-bezier()` 可视化调参器与对比实验室，适合快速微调按钮反馈、弹窗展开与抽屉收起节奏。 |
| [**NumberFlow**](https://github.com/barvian/number-flow) | 高质感微交互与 UI 原语 | `GitHub Repo` | 前沿追踪 | ⭐ 8.11k | 专为丝滑数字滚动与格式过渡打造的无依赖微交互组件，广泛用于金融行情、定价页切换与实时数据看板的细节打磨。 |
| [**Easing Wizard**](https://easingwizard.com/) | 缓动曲线与弹簧调试工具 | `Tool` | 前沿追踪 | — | 面向现代 CSS `linear()` 标准的交互式物理弹簧与复杂缓动生成器，支持无 JS 落地弹簧动效并提供 AI MCP 工具集成。 |
| [**React <ViewTransition>**](https://react.dev/reference/react/ViewTransition) | 浏览器原生转场与框架集成 | `Guide` | 前沿追踪 | — | React 19 官方原生集成的声明式转场组件，以零额外 JS 动画引擎开销优雅桥接 React 并发状态更新与浏览器底层视图转场。 |
| [**Lottie Web**](https://github.com/airbnb/lottie-web) | 矢量动效与交互状态机 | `GitHub Repo` | 进阶扩展 | ⭐ 33.5k | Airbnb 开源的经典 After Effects JSON 矢量动画解析与渲染引擎，支持 SVG/Canvas/HTML 渲染，是设计到开发矢量动效的行业基石。 |
| [**React Spring**](https://github.com/pmndrs/react-spring) | 通用动画引擎 | `Framework` | 进阶扩展 | ⭐ 29.4k | 基于弹簧动力学模型的跨平台 React 动画引擎，专为需要高真实物理惯性与手势可中断性的 Web、移动端及 3D 场景打造。 |
| [**@use-gesture**](https://github.com/pmndrs/use-gesture) | 平滑滚动与手势拖拽 | `GitHub Repo` | 进阶扩展 | ⭐ 9.64k | 功能完备的跨端鼠标与触控手势绑定库，擅长为自定义画布、图片缩放、可滑卡片和复杂物理交互注入精准跟手的手势动力学数据。 |

<details><summary>📥 本分类预留更新槽位（6 项待追踪，点击展开）</summary>

- [ ] 【CSS 原生演进】持续追踪 CSS Scroll-Driven Animations（`animation-timeline: scroll()/view()`）跨浏览器 Baseline 达标情况与 Polyfill 退出节点，巡检关键词：`scroll-driven-animations`、`CSS animation-timeline baseline`。
- [ ] 【跨文档转场】跟进 View Transitions Level 2（MPA `@view-transition`、局部 Scoped View Transitions、Nested View Transition Groups）及 Next.js / Astro / React `<ViewTransition>` 的生产级路由集成模式。
- [ ] 【拖拽引擎代际切换】重点追踪 `dnd-kit` 新一代跨框架架构（`@dnd-kit/react`）与 `atlassian/pragmatic-drag-and-drop` 在超大虚拟列表、树形嵌套与移动端触控场景的性能基准对比。
- [ ] 【动效组件库与无头原语】预留槽位持续收录新一代设计工程微交互组件套件（如 Animate UI、Magic UI 精选交互原语），以及 Base UI / Radix 对原生抽屉、Toast 与弹层手势的整合进展。
- [ ] 【AI 动效开发与 MCP 工具链】追踪 `npx motion-ai`、Easing Wizard MCP Server 等面向 AI 编程助手的动效参数调优、缓动审计与可中断动画代码生成能力。
- [ ] 【实时图形与 WebGPU 动效】跟进 Anime.js v5、Rive Data Binding / WebGL2 渲染器以及 React Three Fiber 与手势/弹簧库在 WebGPU 时代的融合实践。

</details>

<a id="cat-06-3d-webgl-shaders"></a>

### 06. 3D、WebGL、WebGPU 与创意 Shader 编程（20 条）

> 聚焦现代前端实时图形渲染全栈生态，系统梳理从 Three.js、Babylon.js、PlayCanvas 等 WebGL/WebGPU 核心引擎，到 R3F/drei、TresJS、Threlte 等框架声明式绑定，以及 PixiJS、OGL、Spline、Theatre.js、Unicorn Studio、Paper Shaders、ShaderGradient、COBE、LYGIA、TypeGPU、Spark (3DGS) 与权威着色器教程的技术选型与演进脉络。 ｜ 📖 [阅读本分类深度综述、实操路线与 Mermaid 图谱 →](categories/06-3d-webgl-shaders.md)

| 名称 | 子分类 | 类型 | 推荐 | Stars | 核心简介 |
| :--- | :--- | :--- | :-: | :-: | :--- |
| [**Three.js**](https://threejs.org/) | 核心 3D 与 WebGPU 引擎 | `Framework` | 必看核心 | ⭐ 123.2k | Web 前端最具统治力的开源 3D 图形库，提供场景图、PBR 材质、相机光照、glTF 加载、后处理以及面向 WebGPU 与 TSL 的新一代统一渲染架构，是绝大多数创意网页与框架生态的基石。 |
| [**PixiJS**](https://pixijs.com/) | 2D GPU 渲染与轻量 WebGL | `Framework` | 必看核心 | ⭐ 49.4k | 行业标杆级 2D GPU 加速图形渲染引擎，擅长海量精灵批量渲染、矢量图形、自定义滤镜、交互式数据可视化画布与富媒体动效，广泛用于设计器画布、游戏与高频交互界面。 |
| [**React Three Fiber (R3F)**](https://github.com/pmndrs/react-three-fiber) | 框架声明式 3D 生态 | `Framework` | 必看核心 | ⭐ 34.8k | 面向 Three.js 的官方级 React 声明式渲染器，让开发者以组件化、状态驱动、事件冒泡与 Suspense 异步加载的方式构建可复用交互式 3D 场景，构成了前端 3D 最繁荣的社区生态。 |
| [**Babylon.js**](https://www.babylonjs.com/) | 核心 3D 与 WebGPU 引擎 | `Framework` | 必看核心 | ⭐ 26.9k | 由微软主导的企业级开源 Web 3D 与 WebXR 游戏引擎，内置完善的物理引擎集成、音频、GUI、Inspector 调试器与可视化节点材质编辑器，适合重型数字孪生、工业仿真与复杂 Web 游戏。 |
| [**@react-three/drei**](https://github.com/pmndrs/drei) | 框架声明式 3D 生态 | `GitHub Repo` | 必看核心 | ⭐ 10.4k | React Three Fiber 生态的事实标准高阶抽象与工具组件集合，覆盖相机控制、模型资源加载、环境光照、文字与 HTML 混合投影、Shader 材质及实例化性能优化，大幅减少 3D 样板代码。 |
| [**The Book of Shaders**](https://thebookofshaders.com/) | 底层图形学与 Shader 权威指南 | `Guide` | 必看核心 | ⭐ 7.12k | 创意编程与 GLSL 片元着色器领域公认的启蒙圣经，以交互式文档与直观可视化图解讲透数学函数如何映射为像素光影，是前端工程师跨入创意图形编程的第一必修课。 |
| [**LYGIA Shader Library**](https://lygia.xyz/) | Shader 模块库与前沿 WebGPU | `GitHub Repo` | 必看核心 | ⭐ 3.70k | 由 The Book of Shaders 作者打造的跨平台、高模块化多语言着色器标准函数库，彻底告别手动复制粘贴 GLSL/WGSL 工具片段，是专业 Shader 工程师的常备基础设施。 |
| [**WebGPU Fundamentals**](https://webgpufundamentals.org/) | 底层图形学与 Shader 权威指南 | `Guide` | 必看核心 | ⭐ 1.07k | 最系统、最权威的开源 WebGPU 与 WGSL 底层实战教程站点，帮助前端图形开发者摆脱黑盒依赖，扎实掌握现代 GPU 渲染与通用计算管线原理。 |
| [**PlayCanvas Engine**](https://github.com/playcanvas/engine) | 核心 3D 与 WebGPU 引擎 | `Framework` | 强烈推荐 | ⭐ 17.6k | 面向高性能互动广告、Web 游戏与轻量 3D 应用的开源实时图形引擎，提供组件化实体架构 (ECS)、PBR 光照管线、骨骼动画以及配套云端协同编辑工作流。 |
| [**Theatre.js**](https://www.theatrejs.com/) | 可视化 3D 编辑器与时间轴 | `Tool` | 强烈推荐 | ⭐ 13.5k | 带有可视化时间轴工作台的开源 Web 动效编排引擎，擅长将设计师精细打磨的电影级镜位与时间序列动画直接与 WebGL/Three.js 及前端业务状态同步。 |
| [**COBE**](https://cobe.vercel.app/) | 开箱即用创意 Shader 组件 | `GitHub Repo` | 强烈推荐 | ⭐ 6.16k | 由 Vercel 工程师 Shu Ding 开发的超微型 (< 5KB) WebGL 交互式 3D 地球渲染库，以标志性的点阵美学与极致性能成为全球 SaaS 官网展示分布式节点与全球化业务的首选组件。 |
| [**OGL**](https://github.com/oframe/ogl) | 2D GPU 渲染与轻量 WebGL | `GitHub Repo` | 强烈推荐 | ⭐ 4.80k | 极简轻量级 WebGL 2 图形库，专为追求极致首屏体积、自定义 GLSL Shader 艺术与创意品牌站点打造，是在原生 WebGL 繁琐样板与重型 3D 引擎之间的最佳折中选择。 |
| [**Paper Shaders**](https://github.com/paper-design/shaders) | 开箱即用创意 Shader 组件 | `GitHub Repo` | 强烈推荐 | ⭐ 4.32k | 由 Paper Design 开源的超轻量、高性能 WebGL 着色器组件库，面向 React 与 Vanilla JS 提供开箱即用的精致动态氛围纹理、网格渐变与扭曲特效，兼顾视觉美学与极低渲染开销。 |
| [**TresJS**](https://tresjs.org/) | 框架声明式 3D 生态 | `Framework` | 强烈推荐 | ⭐ 3.81k | 专为 Vue 3 打造的声明式 Three.js 自定义渲染器框架，允许直接在 Vue SFC 模板中编排 3D 场景树，并配合 Cientos 辅助组件库与 Nuxt 模块快速构建 Vue 3D 应用。 |
| [**ShaderGradient**](https://shadergradient.co/) | 开箱即用创意 Shader 组件 | `Tool` | 强烈推荐 | ⭐ 3.45k | 专注于三维流体动态渐变的跨平台创作工具与组件库，让品牌落地页和产品展示页无需手写 GLSL 即可获得电影级金属、玻璃与液体质感的动态背景。 |
| [**Threlte**](https://threlte.xyz/) | 框架声明式 3D 生态 | `Framework` | 强烈推荐 | ⭐ 3.38k | Svelte 生态的声明式 Three.js 3D 组件框架，结合 Svelte 编译时优化与零虚拟 DOM 特性，提供极低运行时开销的 3D 场景编排、交互事件与扩展插件集。 |
| [**Spline**](https://spline.design/) | 可视化 3D 编辑器与时间轴 | `Platform` | 强烈推荐 | ⭐ 1.45k | 面向设计师与前端团队的协作式在线 3D 设计与交互工具平台，极大降低了高质感品牌 Hero 3D 模型、拟物微交互与实时网页 3D 资产的制作与交付门槛。 |
| [**Spark (3D Gaussian Splatting for Three.js)**](https://sparkjs.dev/) | Shader 模块库与前沿 WebGPU | `GitHub Repo` | 前沿追踪 | ⭐ 4.24k | 由 World Labs 开源的高性能 Three.js 3D 高斯泼溅渲染引擎（前身为 Forge），将照片级真实感神经渲染场景以毫秒级流式加载带入标准 Web 3D 管线，支撑下一代实景漫游与空间计算应用。 |
| [**TypeGPU**](https://docs.swmansion.com/TypeGPU/) | Shader 模块库与前沿 WebGPU | `Framework` | 前沿追踪 | ⭐ 3.41k | 由 Software Mansion 打造的模块化 TypeScript 类型安全 WebGPU 工具链，将现代类型推导与自动补全引入底层 WebGPU 渲染与通用计算 (Compute) 管线，显著降低 WGSL 工程门槛。 |
| [**Unicorn Studio**](https://www.unicorn.studio/) | 可视化 3D 编辑器与时间轴 | `Platform` | 前沿追踪 | ⭐ 263 | 新一代无代码/低代码可视化 WebGL2 创意图形与动态 Shader 工作室，帮助设计师和前端快速合成融合图片、文字、视频、3D 模型与高级着色器滤镜的交互式网站视觉背景。 |

<details><summary>📥 本分类预留更新槽位（6 项待追踪，点击展开）</summary>

- [ ] 【WebGPU 跨端普及与 WGSL/TSL 生态成熟度】持续追踪 Three.js WebGPURenderer + TSL 节点图、@react-three/tsl、TresJS/Threlte WebGPU 入口在 Safari/移动端上的生产稳定性与 Compute Shader 实战案例。
- [ ] 【3D Gaussian Splatting 与神经渲染 Web 化】重点跟踪 Spark (World Labs)、PlayCanvas SuperSplat、Babylon.js Splat Streaming 等方案在流式 LoD、动态形变及压缩格式 (.spz / .sog / .rad) 上的行业收敛。
- [ ] 【类型安全 GPU 编程与浏览器端物理/AI 算子】追踪 TypeGPU (@typegpu/kit) 与 WebGPU Compute 在浏览器端粒子物理、流体仿真及端侧 AI 推理融合场景的新一代工具链。
- [ ] 【AI 驱动与 MCP 化的可视化 WebGL 创作平台】关注 Unicorn Studio、Spline 等平台将自然语言生成、2.5D 自动深度图重光照及 MCP Agent 协议接入前端设计-开发工作流的新范式。
- [ ] 【WebXR、空间计算与轻量 UI Shader 组件】留空追踪 VisionOS / WebXR 空间交互框架、React 19 并发渲染下的 3D 离屏 Canvas (OffscreenCanvas) 优化，以及零依赖微体积质感 Shader 组件库的新星项目。
- [ ] 【定期巡检关键词与数据源】定时巡检 GitHub Topics (webgpu, threejs, tsl, glsl, wgsl, gaussian-splatting, r3f)、Poimandres (pmndrs) 组织新仓库、Three.js/Babylon.js 月度发版日志与 SIGGRAPH Web 图形专题。

</details>

<a id="cat-07-dataviz-diagrams"></a>

### 07. 数据可视化、图表与无限画布引擎（21 条）

> 全面覆盖现代前端数据可视化、声明式统计图表、Diagram-as-Code 文本出图、结构化节点编排、自由无限画布白板以及 WebGL/WebGPU 大规模图网络与地理空间引擎。本专题精选 22 个经核实的行业标杆与 2025-2026 前沿项目，助开发者在渲染后端（SVG/Canvas/WebGL/WebGPU）、框架集成（React 19/Tailwind v4/SSR）与商业许可边界间做出精准架构选型。 ｜ 📖 [阅读本分类深度综述、实操路线与 Mermaid 图谱 →](categories/07-dataviz-diagrams.md)

| 名称 | 子分类 | 类型 | 推荐 | Stars | 核心简介 |
| :--- | :--- | :--- | :-: | :-: | :--- |
| [**Excalidraw**](https://github.com/excalidraw/excalidraw) | 节点编辑器与无限画布引擎 | `Tool` | 必看核心 | ⭐ 138.3k | 风靡全球的开源虚拟手绘白板与可嵌入 React 组件，具备极佳的触控笔/鼠标绘制手感、本地优先存储与多人实时协作能力，是技术架构头脑风暴与白板内嵌的首选。 |
| [**D3.js (Data-Driven Documents)**](https://github.com/d3/d3) | 底层可视化与图形语法 | `Framework` | 必看核心 | ⭐ 114.3k | 业界最权威的底层数据驱动文档与可视化算法模块集，提供完整的比例尺、路径生成、几何计算、动画插值与布局算法，是定制复杂交互可视化不可或缺的基础设施。 |
| [**Mermaid**](https://github.com/mermaid-js/mermaid) | 图表即代码与声明式架构图 | `Tool` | 必看核心 | ⭐ 91.7k | 最流行的文本驱动图表渲染引擎，利用类 Markdown 语法在浏览器或文档平台动态绘制流程图、时序图、类图、ER 图与架构图，已深度融入 GitHub、Notion 与 AI Agent 工作流。 |
| [**Apache ECharts**](https://github.com/apache/echarts) | 通用与企业级统计图表 | `Framework` | 必看核心 | ⭐ 68.1k | Apache 顶级开源可视化图表库，支持 Canvas/SVG 双引擎、服务端渲染及数十种开箱即用图表与地图组件，是国内及全球中后台大屏与高密度 BI 系统的首选主力引擎。 |
| [**XYFlow (React Flow / Svelte Flow)**](https://github.com/xyflow/xyflow) | 节点编辑器与无限画布引擎 | `Framework` | 必看核心 | ⭐ 39.5k | 高可定制的节点式 UI 与工作流画布构建框架，内置平滑平移缩放、小地图、多连线锚点与自定义框架组件节点，广泛应用于 AI Agent 编排器（如 Dify/LangFlow）与数据管道平台。 |
| [**Recharts**](https://github.com/recharts/recharts) | React 与现代仪表盘组件 | `Framework` | 必看核心 | ⭐ 28.0k | 基于 React 组件化思想与 D3 子模块构建的声明式 SVG 图表库，采用直观的 JSX 组合语法，是大多数 SaaS 产品和 shadcn/ui 图表层的底层引擎。 |
| [**deck.gl**](https://github.com/visgl/deck.gl) | 大规模图网络与 WebGPU 空间可视化 | `Framework` | 必看核心 | ⭐ 14.9k | 由 Uber 孵化并捐赠给 OpenJS 基金会的 GPU 加速大规模数据可视化框架，采用声明式分层渲染架构，轻松在浏览器中流畅呈现数百万级时空轨迹、热力聚合与 3D 地理要素。 |
| [**Chart.js**](https://github.com/chartjs/Chart.js) | 通用与企业级统计图表 | `Framework` | 强烈推荐 | ⭐ 67.9k | 轻量、响应式且零冗余的 HTML5 Canvas 统计图表库，内置折线、柱状、雷达、散点等经典图表类型与平滑动画，适合对包体积敏感的中小型 Web 应用与快速原型开发。 |
| [**tldraw**](https://github.com/tldraw/tldraw) | 节点编辑器与无限画布引擎 | `Framework` | 强烈推荐 | ⭐ 52.0k | 面向类 Figma 创意工具、多人协作白板与 AI 画布应用的高性能无限画布 SDK，提供完备的自定义图形系统、箭头绑定、响应式状态引擎与多人同步方案。 |
| [**Visx (Airbnb)**](https://github.com/airbnb/visx) | React 与现代仪表盘组件 | `Framework` | 强烈推荐 | ⭐ 21.2k | Airbnb 开源的模块化低层级 React 可视化原语集合，按包拆分坐标轴、形状、缩放、热力图与提示层，适合构建企业级专属可视化设计系统与像素级定制图表。 |
| [**AntV G2**](https://github.com/antvis/G2) | 底层可视化与图形语法 | `Framework` | 强烈推荐 | ⭐ 12.7k | 蚂蚁集团 AntV 团队开源的现代图形语法可视化引擎，通过高度简洁的 Mark/Encode/Transform 组合范式兼顾开箱即用与复杂定制，广泛服务于中后台与金融级数据产品。 |
| [**AntV G6**](https://github.com/antvis/G6) | 大规模图网络与 WebGPU 空间可视化 | `Framework` | 强烈推荐 | ⭐ 12.4k | 企业级图分析与关系网络可视化引擎，内置力导向、径向、层次与鱼眼等多种图论布局及交互行为，广泛用于金融风控反欺诈、血缘链路追踪与知识图谱探索。 |
| [**AntV X6**](https://github.com/antvis/X6) | 节点编辑器与无限画布引擎 | `Framework` | 强烈推荐 | ⭐ 6.80k | 基于 HTML/SVG 混合渲染的开源图编辑引擎，内置对齐线、撤销重做、框选、剪贴板与桩点连接校验等全套交互设施，支持直接挂载 React/Vue 自定义节点。 |
| [**Observable Plot**](https://github.com/observablehq/plot) | 底层可视化与图形语法 | `Framework` | 强烈推荐 | ⭐ 5.48k | 面向探索性数据分析的轻量级声明式 JavaScript 图表库，以简洁的 Mark、Transform 与 Facet 图形语法取代繁琐的 D3 样板代码，数行代码即可产出出版级统计图表。 |
| [**Tremor**](https://github.com/tremorlabs/tremor) | React 与现代仪表盘组件 | `Design System` | 强烈推荐 | ⭐ 3.81k | 专为高密度财务分析、KPI 指标卡与管理后台打造的 React + Tailwind 仪表盘组件库，基于 Radix UI 与 Recharts 构建，帮助团队极速落地高颜值数据产品。 |
| [**D2 (Terrastruct)**](https://github.com/d2lang/d2) | 图表即代码与声明式架构图 | `Tool` | 前沿追踪 | ⭐ 26.3k | 新一代现代图表脚本语言与编译器，将可读性极佳的声明式文本编译为高颜值 SVG/PNG 架构图与系统拓扑图，支持动画演进与版本控制友好协作。 |
| [**VisActor VChart**](https://github.com/VisActor/VChart) | 通用与企业级统计图表 | `Framework` | 前沿追踪 | ⭐ 1.87k | 面向数据叙事与跨端场景的新一代开源图表组件库，基于统一可视化语法与高性能渲染层构建，兼顾复杂商业报表表达力与流畅动态叙事体验。 |
| [**ApexCharts**](https://github.com/apexcharts/apexcharts.js) | 通用与企业级统计图表 | `Framework` | 进阶扩展 | ⭐ 15.2k | 自带缩放、平移、导出与跨图表同步交互的现代 JavaScript 图表库，提供官方 React/Vue/Angular 封装，适合需要丰富交互控件的金融分析与实时监控面板。 |
| [**Nivo**](https://github.com/plouc/nivo) | React 与现代仪表盘组件 | `Framework` | 进阶扩展 | ⭐ 14.2k | 基于 React 与 D3 的高颜值组件化图表套件，自带流畅物理动效与交互式官网配置器，适合需要非标特色图表与服务端渲染输出的数据分析应用。 |
| [**Cytoscape.js**](https://github.com/cytoscape/cytoscape.js) | 大规模图网络与 WebGPU 空间可视化 | `Framework` | 进阶扩展 | ⭐ 11.3k | 纯 JavaScript 编写的开源图论分析与网络可视化库，支持类 CSS 选择器样式声明与无头模式图算法计算，是科研管线与复杂拓扑分析领域的权威工具。 |
| [**Vega-Lite**](https://github.com/vega/vega-lite) | 底层可视化与图形语法 | `Framework` | 进阶扩展 | ⭐ 5.60k | 学术界与 BI 平台广泛采用的声明式 JSON 交互图形语法，将简洁规范自动编译为底层 Vega 渲染管线，支持多视图联动刷选、分面统计与跨前后端无损复现。 |

<details><summary>📥 本分类预留更新槽位（7 项待追踪，点击展开）</summary>

- [ ] WebGPU 全面普及与计算着色器下沉：持续追踪 deck.gl v10、luma.gl 与 AntV G 在百万级点云、轨迹流及 GPU 力导向布局上的生产落地。
- [ ] AI Agent 与画布的双向协议融合：重点跟踪 tldraw SDK v5 的 MCP 协议集成、Excalidraw 对话式 Text-to-Diagram 闭环以及 Mermaid 到 XYFlow/白板的自动转译管线。
- [ ] 无浏览器服务端出图引擎演进：跟进 Mermaid 下一代无头快速 SVG 内核实验分支、D2 排版引擎迭代及 Node.js/Edge SSR 图表静态化方案。
- [ ] 无限画布开源协议与 MIT 替代阵营：持续监控 tldraw 商业授权边界变化，以及 quickdrawjs/quickdraw、maxGraph/maxGraph、dgmjs/dgmjs 等开源替代引擎的成熟度。
- [ ] 极端性能与细分垂直赛道补位：待补充超轻量高频时序监控引擎（leeoniya/uPlot）与百万节点 WebGL 网络分析库（jacomyal/sigma.js、Cosmograph）的横向 Benchmark。
- [ ] 现代设计系统与无障碍合规（A11y）：追踪 Tailwind CSS v4 语义变量图表、Display P3/oklch 广色域渲染（Observable Plot）及图表键盘导航与屏幕阅读器规范。
- [ ] 定期巡检检索关键词：WebGPU visualization、infinite canvas SDK MIT、MCP canvas agent、React 19 charts、Diagram as Code ELK。

</details>

<a id="cat-08-figma-design2code"></a>

### 08. Figma 协作、Design-to-Code 与 AI UI 生成（20 条）

> 全面梳理 2025-2026 设计稿转代码与 AI 前端视觉协作全链路工具：涵盖 Figma MCP / Code Connect 设计上下文桥接、Storybook / Chromatic 组件规范与视觉质检、Penpot / Onlook 开源画布、v0 / Bolt / Lovable / Builder.io 等 AI UI 生成引擎、Stagewise / React Grab 浏览器内 Agent 视觉反馈闭环及前沿 Design2Code 评测基准。 ｜ 📖 [阅读本分类深度综述、实操路线与 Mermaid 图谱 →](categories/08-figma-design2code.md)

| 名称 | 子分类 | 类型 | 推荐 | Stars | 核心简介 |
| :--- | :--- | :--- | :-: | :-: | :--- |
| [**Storybook**](https://github.com/storybookjs/storybook) | 设计系统映射与组件文档 | `Framework` | 必看核心 | ⭐ 92.1k | 主流开源 UI 组件隔离开发、交互测试与文档工作台，充当跨团队前端代码组件的唯一可信来源（Single Source of Truth）。 |
| [**Penpot (含官方 Penpot MCP)**](https://github.com/penpot/penpot) | 开源设计与画布工具 | `GitHub Repo` | 必看核心 | ⭐ 63.9k | 首个基于开放 Web 标准（SVG、原生 CSS Grid 与 Flexbox）的开源协作设计与原型平台，天然贴合前端工程师的布局思维与 Design Tokens 工作流。 |
| [**Bolt.new**](https://bolt.new/) | AI UI 与全栈应用生成平台 | `Platform` | 必看核心 | ⭐ 16.6k | StackBlitz 基于浏览器内 WebContainers 沙箱打造的全栈 AI 编程与 UI 生成平台，可在浏览器端直接完成对话建站、依赖安装、代码编辑与一键部署。 |
| [**Framelink Figma Context MCP**](https://github.com/GLips/Figma-Context-MCP) | Figma MCP 与设计上下文桥接 | `GitHub Repo` | 必看核心 | ⭐ 16.5k | 社区最具影响力的开源 Figma MCP 实现（npm 包名 figma-developer-mcp），通过剪枝冗余元数据将设计稿转化为轻量、易读的结构化布局上下文供 Cursor 等工具消费。 |
| [**v0 by Vercel**](https://v0.app/) | AI UI 与全栈应用生成平台 | `Platform` | 必看核心 | — | Vercel 推出的标杆级生成式 UI 与全栈原型构建平台，支持从自然语言、参考截图或设计稿快速生成符合现代前端工程标准的 Next.js / React 界面与全栈代码。 |
| [**Screenshot-to-Code**](https://github.com/abi/screenshot-to-code) | 开源 Design-to-Code 工具 | `GitHub Repo` | 强烈推荐 | ⭐ 82.0k | 高人气开源多模态 UI 复刻工具，可将网页截图、Figma 导出图、手绘草图乃至交互录屏直接转换为 HTML/Tailwind、React、Vue 或 Bootstrap 代码。 |
| [**bolt.diy**](https://github.com/stackblitz-labs/bolt.diy) | AI UI 与全栈应用生成平台 | `GitHub Repo` | 强烈推荐 | ⭐ 20.3k | Bolt.new 的开源社区版本（前身 oTToDev），保留全栈浏览器沙箱与代码实时编辑体验，同时全面开放自定义 LLM 接入、本地部署与桌面端运行能力。 |
| [**Mitosis**](https://github.com/BuilderIO/mitosis) | 设计稿转代码引擎 | `Framework` | 强烈推荐 | ⭐ 14.5k | Builder.io 开源的跨框架 UI 组件编译器，支持开发者使用统一的类 JSX 语法（.lite.tsx）编写一次组件，编译输出原生 React、Vue、Angular、Svelte、Solid、Qwik 与 Web Components 代… |
| [**React Grab**](https://github.com/aidenybai/react-grab) | 浏览器内视觉协作与 Agent 上下文桥接 | `GitHub Repo` | 强烈推荐 | ⭐ 7.80k | 由 Million.js 与 React Scan 作者打造的轻量级前端视觉抓手工具，在浏览器中悬停任意界面元素即可一键复制其 DOM 摘要、React 组件栈与精确源码文件路径行号。 |
| [**Stagewise**](https://github.com/stagewise-io/stagewise) | 浏览器内视觉协作与 Agent 上下文桥接 | `GitHub Repo` | 强烈推荐 | ⭐ 6.84k | 开源浏览器内前端 AI 视觉协作工具与 Agentic IDE，将实时运行的网页 DOM、样式与控制台上下文直接桥接至代码代理，实现“指哪改哪”的本地源码编辑。 |
| [**Chromatic**](https://www.chromatic.com/) | 视觉回归测试与 UI 质检 | `Platform` | 强烈推荐 | ⭐ 350 | 由 Storybook 核心团队打造的云端视觉回归测试与 UI 评审平台，支持 Storybook、Playwright 与 Vitest Browser Mode 的跨浏览器像素级 Diff 校验。 |
| [**Storybook MCP (@storybook/addon-mcp)**](https://github.com/storybookjs/mcp) | 设计系统映射与组件文档 | `Agent Skill` | 强烈推荐 | ⭐ 272 | Storybook 官方推出的 MCP 服务与插件生态，让 AI 编程 Agent 直接查询本地组件文档、Props 定义、Story 列表，并自主编写故事与触发交互/无障碍测试。 |
| [**Builder.io Visual Copilot**](https://www.builder.io/m/design-to-code) | 设计稿转代码引擎 | `Tool` | 强烈推荐 | — | Builder.io 面向企业级研发推出的 AI Design-to-Code 引擎，可将 Figma 设计稿智能转译为贴合团队已有组件库、设计 Token 与多框架规范的响应式生产代码。 |
| [**Lovable**](https://lovable.dev/) | AI UI 与全栈应用生成平台 | `Platform` | 强烈推荐 | — | 面向产品团队与开发者的对话式全栈 Web 应用构建平台，聚焦从自然语言快速孵化具备真实数据持久化与鉴权能力的生产级原型。 |
| [**Onlook**](https://github.com/onlook-dev/onlook) | 开源设计与画布工具 | `GitHub Repo` | 前沿追踪 | ⭐ 28.8k | 开源 AI-First 视觉代码编辑器，直接将本地运行中的 React / Next.js + Tailwind 项目渲染在无限画布上，支持可视化拖拽调参、AI 对话修改并实时写回源码。 |
| [**21st.dev Magic MCP (21st MCP)**](https://github.com/21st-dev/magic-mcp) | AI 组件生态与前沿研究基准 | `Agent Skill` | 前沿追踪 | ⭐ 7.31k | 面向主流 AI IDE 的 UI 组件检索与生成 MCP 服务器，让 Agent 直接在编辑器内搜索数以万计的高质量 React / Tailwind / shadcn/ui 生产组件并按项目主题自动适配。 |
| [**UI2Code^N (Interactive Visual Optimization)**](https://arxiv.org/abs/2511.08195) | AI 组件生态与前沿研究基准 | `Paper` | 前沿追踪 | ⭐ 90 | 将 UI-to-Code 建模为交互式多轮视觉优化问题的前沿研究与开源基准（arXiv:2511.08195），统一覆盖初稿生成、视觉精修（UI Polishing）与指令驱动界面编辑任务。 |
| [**Google Stitch**](https://stitch.withgoogle.com/) | AI 原生设计与原型生成 | `Platform` | 前沿追踪 | — | Google Labs 推出的 AI 原生无限画布 UI 设计工具，支持通过自然语言、参考素材或目标 URL 提取设计系统并实时生成高保真 Web 与移动端界面。 |
| [**OpenUI**](https://github.com/wandb/openui) | 开源 Design-to-Code 工具 | `GitHub Repo` | 进阶扩展 | ⭐ 23.1k | 由 Weights & Biases 开源的实验性生成式 UI 工具，支持通过自然语言描述实时渲染界面并迭代微调，可一键导出为 HTML、React、Svelte 或 Web Components。 |
| [**Design2Code Benchmark**](https://arxiv.org/abs/2403.03163) | AI 组件生态与前沿研究基准 | `Benchmark` | 进阶扩展 | ⭐ 607 | 斯坦福大学推出的真实世界网页设计转代码评测基准（arXiv:2403.03163），包含 484 个真实网页及 80 个高难度样本（Design2Code-Hard），系统量化 VLM 视觉转码保真度。 |

<details><summary>📥 本分类预留更新槽位（7 项待追踪，点击展开）</summary>

- [ ] 追踪 Figma MCP 双向写画布（Code-to-Figma）与 Figma Make 生产级代码回流能力的演进与限流策略变化
- [ ] 持续监测 Storybook MCP (@storybook/addon-mcp) 与组件库 Agent Skills 标准化生态，关注多框架支持进度
- [ ] 跟进 Penpot MCP、Onlook、Google Stitch 等 AI 原生画布工具在 Design Tokens (W3C DTCG 规范) 互通上的成熟度
- [ ] 评估多轮视觉自检闭环（Playwright 截图比对 + VLM 自动打磨，如 UI2Code^N 范式）在前端 Agent 中的工程落地成本
- [ ] 补充追踪浏览器内 Agent 视觉批注与定位工具新赛道（如 React Grab、Stagewise 及同类 DOM/Fiber 源码上下文注入插件）
- [ ] 定期巡检关键词："Figma MCP"、"Design2Code benchmark"、"Storybook MCP"、"AI visual editor"、"code-to-design"、"vibe design"
- [ ] 待扩展子类目：移动端（React Native / Flutter / SwiftUI）高保真 Design-to-Code 工具链与跨端设计 Token 自动同步方案

</details>

<a id="cat-09-a11y-ux-audit"></a>

### 09. 无障碍 (a11y)、UX 法则与界面设计审计（18 条）

> 聚焦前端无障碍 (a11y) 合规标准、自动化审计工具链、UX 认知心理学法则与界面设计走查体系，覆盖从 WCAG 2.2 / WAI-ARIA APG、axe-core / Playwright / Storybook / Guidepup 工程化门禁，到 Laws of UX / Refactoring UI / Checklist Design 设计规范，以及 2025-2026 年 Vercel Web Interface Guidelines、Chrome DevTools MCP 等 AI Agent 实时界面审计前沿生态。 ｜ 📖 [阅读本分类深度综述、实操路线与 Mermaid 图谱 →](categories/09-a11y-ux-audit.md)

| 名称 | 子分类 | 类型 | 推荐 | Stars | 核心简介 |
| :--- | :--- | :--- | :-: | :-: | :--- |
| [**axe-core**](https://github.com/dequelabs/axe-core) | 自动化审计引擎 | `Framework` | 必看核心 | ⭐ 8.09k | Deque Systems 开源的行业事实标准 Web 无障碍自动化检测引擎，支持在真实 DOM、单测、E2E 与浏览器扩展中高效识别程序化 WCAG 违规。 |
| [**eslint-plugin-jsx-a11y**](https://github.com/jsx-eslint/eslint-plugin-jsx-a11y) | 静态代码分析 | `Tool` | 必看核心 | ⭐ 3.63k | 针对 JSX/React 语法树的静态 AST 无障碍检查插件，将语义与交互规范前置至 IDE 实时提示与 Git Pre-commit 检查环节。 |
| [**Vercel Web Interface Guidelines**](https://github.com/vercel-labs/web-interface-guidelines) | AI Agent 界面规范与审计 | `Agent Skill` | 必看核心 | ⭐ 1.56k | Vercel Labs 开源的现代 Web 界面工程与微交互规范库，并已封装为可被 AI 编程智能体直接调用的自动化代码审计技能。 |
| [**WAI-ARIA Authoring Practices Guide (APG)**](https://www.w3.org/WAI/ARIA/apg/) | 无障碍标准与规范 | `Guide` | 必看核心 | ⭐ 1.38k | W3C 官方维护的 WAI-ARIA 交互设计模式权威指南，系统规范了现代 Web 复杂控件的语义结构、键盘导航协议与屏幕阅读器播报行为。 |
| [**Playwright Accessibility Testing (@axe-core/playwright)**](https://playwright.dev/docs/accessibility-testing) | 端到端自动化测试 | `Workflow` | 必看核心 | ⭐ 751 | Playwright 官方推荐的端到端无障碍测试工作流，结合 `@axe-core/playwright` 在真实用户旅程与动态交互状态中自动拦截 WCAG 回归。 |
| [**10 Usability Heuristics for User Interface Design**](https://www.nngroup.com/articles/ten-usability-heuristics/) | 启发式可用性评估 | `Guide` | 必看核心 | — | Nielsen Norman Group 提出的十条经典界面可用性启发式法则，构成近三十年来全球 UX 评估与界面审计最权威的方法论基石。 |
| [**Laws of UX**](https://lawsofux.com/) | UX 认知心理学法则 | `Platform` | 必看核心 | — | 设计师与前端工程师必备的 UX 心理学原则百科，将人因工程与认知心理学研究成果转化为直观可落地的界面设计法则。 |
| [**WCAG 2.2 (Web Content Accessibility Guidelines 2.2)**](https://www.w3.org/TR/WCAG22/) | 无障碍标准与规范 | `Guide` | 必看核心 | — | W3C 发布的现行 Web 内容无障碍指南正式推荐标准，围绕可感知、可操作、可理解、健壮性 (POUR) 四大原则定义可测试的 A/AA/AAA 合规门槛。 |
| [**Web.dev Learn Accessibility**](https://web.dev/learn/accessibility) | 系统化学习教程 | `Guide` | 必看核心 | — | Google web.dev 出品的免费现代 Web 无障碍系统课程，由浅入深覆盖从基础语义到复杂交互与测试验收的全链路知识体系。 |
| [**Google Lighthouse**](https://github.com/GoogleChrome/lighthouse) | 综合质量与页面审计 | `Tool` | 强烈推荐 | ⭐ 31.5k | Google 开源的自动化网页质量综合审计平台，提供涵盖无障碍、性能、最佳实践与 SEO 的量化打分与可执行修复建议。 |
| [**Pa11y**](https://github.com/pa11y/pa11y) | CI/CD 与命令行审计 | `Tool` | 强烈推荐 | ⭐ 4.62k | 基于 Headless Chrome 的开源命令行与 CI 自动化无障碍测试工具套件，支持可插拔多引擎 (`axe` / `htmlcs`) 批量扫描整站页面。 |
| [**The A11Y Project**](https://www.a11yproject.com/) | 社区核查清单与知识库 | `Platform` | 强烈推荐 | ⭐ 3.92k | 由开源社区长期共建的数字无障碍知识与工具门户，以极高易读性的 WCAG 落地核查清单和高质量实践指南闻名。 |
| [**Microsoft Accessibility Insights for Web**](https://github.com/microsoft/accessibility-insights-web) | 浏览器扩展与人工核验 | `Tool` | 强烈推荐 | ⭐ 964 | 微软开源的 Chrome/Edge 无障碍深度审计扩展，将 `axe-core` 自动扫描与结构化人工核验引导无缝结合。 |
| [**Inclusive Components**](https://inclusive-components.design/) | 无障碍组件设计模式 | `Guide` | 强烈推荐 | ⭐ 28 | 知名无障碍专家 Heydon Pickering 打造的包容性组件设计指南，从底层 HTML/CSS/ARIA 原理出发手把手构建健壮的通用界面模式。 |
| [**Checklist Design**](https://www.checklist.design/) | UI/UX 设计审计清单 | `Platform` | 强烈推荐 | — | 面向产品设计师与前端工程师的最佳实践核查清单库，覆盖高频界面元素、核心业务流与边缘交互状态的完整性审计。 |
| [**Refactoring UI**](https://refactoringui.com) | 实用界面视觉与重构方法论 | `Guide` | 强烈推荐 | — | Tailwind CSS 创始团队打造的开发者向界面设计实战方法论，系统拆解视觉层级、排版、留白、色彩与组件重构的工程化技巧。 |
| [**APCA (Accessible Perceptual Contrast Algorithm / apca-w3)**](https://github.com/Myndex/apca-w3) | 色彩对比度与前沿标准 | `GitHub Repo` | 前沿追踪 | ⭐ 221 | 面向自发光屏幕与下一代 WCAG 3.0 标准的感知色彩对比度开源算法实现，提供更贴近人类视觉生理机制的可读性量化评估。 |
| [**Guidepup**](https://github.com/guidepup/guidepup) | 屏幕阅读器自动化测试 | `Framework` | 进阶扩展 | ⭐ 616 | 面向屏幕阅读器的自动化测试驱动框架，使研发团队能够在 Playwright/Jest 中以代码方式验证真实的听觉播报与辅助技术导航体验。 |

<details><summary>📥 本分类预留更新槽位（7 项待追踪，点击展开）</summary>

- [ ] 持续追踪 W3C WCAG 3.0 (Working Draft) 评分模型演进及 APCA 感知对比度算法在浏览器 DevTools 与设计工具中的标准化落地进展
- [ ] 跟进 2025-2026 欧洲无障碍法案 (EAA) 与全球无障碍监管合规动态，补充跨区域合规检查清单与 VPAT/ACR 自动化报告工具
- [ ] 扩充 AI Agent 驱动的视觉与 UX 启发式自动审查评测基准 (Benchmark) 及基于 Chrome DevTools MCP / Playwright MCP 的自动修复闭环案例
- [ ] 关注 CSS Color Module Level 5 (`contrast-color()`)、`prefers-contrast`、`prefers-reduced-transparency` 与 Open UI / 原生 Popover API 对传统 ARIA 复杂模式的简化替代
- [ ] 补充面向多模态、低视力放大 (400% Reflow)、认知无障碍 (COGA) 及深色模式 Design Tokens 级自动对比度门禁的开源工具
- [ ] 定时巡检主流组件无障碍原语库 (React Aria / Radix UI / Ark UI / Base UI) 与 `axe-core`、`@storybook/addon-vitest` 对 WCAG 2.2+ 新规则的兼容更新
- [ ] 新增移动端 Web 与混合应用触控目标尺寸、手势替代方案及移动屏幕阅读器 (TalkBack / VoiceOver iOS) 自动化审计子类目

</details>

<a id="cat-10-performance-cwv"></a>

### 10. 前端性能、Core Web Vitals 与视觉回归测试（19 条）

> 系统梳理现代前端性能工程、Core Web Vitals (LCP/INP/CLS) 度量调优、视觉回归测试及 Rust 极速构建工具链的核心开源生态。覆盖从 Biome/Oxc 静态检查、Vite 8+Rolldown 构建与包体积剖析，到 React Compiler/React Scan/Partytown 渲染提速，再到 Playwright/Vitest Browser Mode/Argos 像素级回归门禁与 Chrome DevTools MCP 驱动的 AI 性能闭环调试全链路。 ｜ 📖 [阅读本分类深度综述、实操路线与 Mermaid 图谱 →](categories/10-performance-cwv.md)

| 名称 | 子分类 | 类型 | 推荐 | Stars | 核心简介 |
| :--- | :--- | :--- | :-: | :-: | :--- |
| [**React Compiler (babel-plugin-react-compiler)**](https://github.com/react/react) | 前端渲染与主线程优化 | `Framework` | 必看核心 | ⭐ 251.7k | Meta 官方推出的 React 编译期自动优化器，通过静态分析组件语义自动注入等效于 React.memo、useMemo 与 useCallback 的细粒度记忆化逻辑。 |
| [**Playwright**](https://github.com/microsoft/playwright) | 浏览器测试与视觉回归测试 | `Framework` | 必看核心 | ⭐ 103.7k | 微软开源的现代跨浏览器端到端自动化测试框架，集高可靠自动等待、网络模拟、时间线追踪与内置截图视觉回归能力于一身。 |
| [**Vite（含 Rolldown 演进）**](https://github.com/vitejs/vite) | Rust 极速工具链与包体积分析 | `Framework` | 必看核心 | ⭐ 85.1k | 现代前端生态事实标准的开发服务器与构建工具，正通过深度融合 Rust 打包器 Rolldown 全面迈向统一极速构建新时代。 |
| [**Biome**](https://github.com/biomejs/biome) | Rust 极速工具链与包体积分析 | `Tool` | 必看核心 | ⭐ 26.6k | 基于 Rust 构建的高性能 Web 前端一体化格式化与代码静态检查工具链，原生支持 JS/TS/JSX/JSON/CSS，大幅缩短本地保存与 CI 质检耗时。 |
| [**React Scan**](https://github.com/aidenybai/react-scan) | 前端渲染与主线程优化 | `Tool` | 必看核心 | ⭐ 21.9k | 开箱即用的 React 渲染性能诊断工具，自动检测并实时可视化标出应用中的不必要重渲染与性能瓶颈，帮助开发者秒级锁定拖慢 INP 的低效组件。 |
| [**Vitest Browser Mode**](https://github.com/vitest-dev/vitest) | 浏览器测试与视觉回归测试 | `Framework` | 必看核心 | ⭐ 17.7k | 基于 Vite 的下一代测试框架及其真实浏览器运行模式，允许组件测试直接在 Playwright 或 WebDriverIO 驱动的真实浏览器中执行并原位完成截图回归断言。 |
| [**web-vitals**](https://github.com/GoogleChrome/web-vitals) | Core Web Vitals 与站点审计 | `GitHub Repo` | 必看核心 | ⭐ 8.73k | Google 官方轻量级 JavaScript 指标采集库，用于在生产环境真实用户设备上精准测量 Core Web Vitals 现场数据（Field Data）并上报至自建 RUM 平台。 |
| [**web.dev Core Web Vitals 官方指南**](https://web.dev/articles/vitals) | AI 性能调试与权威规范 | `Guide` | 必看核心 | — | Google 官方发布的 Core Web Vitals 权威规范与性能优化知识库，持续同步最新浏览器渲染机制、指标口径变更及一线实操优化清单。 |
| [**Partytown**](https://github.com/QwikDev/partytown) | 前端渲染与主线程优化 | `Tool` | 强烈推荐 | ⭐ 13.8k | 基于 Web Worker 的懒加载第三方脚本卸载库，专为解决营销统计、客服插件及广告 SDK 抢占浏览器主线程导致的交互卡顿与 CWV 劣化问题。 |
| [**Webpack Bundle Analyzer**](https://github.com/webpack/webpack-bundle-analyzer) | Rust 极速工具链与包体积分析 | `Tool` | 强烈推荐 | ⭐ 12.7k | Webpack 生态最经典的产物体积剖析插件与 CLI 工具，通过交互式矩形树图直观呈现各 Chunk 与第三方依赖的体积构成。 |
| [**Lighthouse CI (LHCI)**](https://github.com/GoogleChrome/lighthouse-ci) | Core Web Vitals 与站点审计 | `Workflow` | 强烈推荐 | ⭐ 7.21k | 将 Google Lighthouse 深度集成至 CI/CD 流水线的官方自动化工具集，用于在每次 PR 合并前执行性能预算校验，严防 Core Web Vitals 分数退化。 |
| [**Unlighthouse**](https://github.com/harlan-zw/unlighthouse) | Core Web Vitals 与站点审计 | `Tool` | 强烈推荐 | ⭐ 5.02k | 基于 Google Lighthouse 的全站自动爬虫与批量性能审计工具，可自动发现 Sitemap 与站内链接，一次性完成全路由扫描并在统一仪表盘或 CI 中输出聚合报告。 |
| [**Rollup Plugin Visualizer**](https://github.com/btd/rollup-plugin-visualizer) | Rust 极速工具链与包体积分析 | `Tool` | 强烈推荐 | ⭐ 2.43k | Vite、Rollup 及 Rolldown 生态最常用的开源产物体积可视化分析插件，用于生成直观的模块占比图谱以指导代码分割与依赖瘦身。 |
| [**Rsdoctor**](https://github.com/web-infra-dev/rsdoctor) | Rust 极速工具链与包体积分析 | `Tool` | 强烈推荐 | ⭐ 1.16k | Rstack 生态打造的一站式构建与产物体积全链路诊断分析平台，深度支持 Rspack 与 Webpack，将黑盒构建过程完全可视化。 |
| [**Argos (Argos CI)**](https://github.com/argos-ci/argos) | 浏览器测试与视觉回归测试 | `Platform` | 强烈推荐 | ⭐ 684 | 开源视觉回归测试平台与 CI 审查工作流，专为前端团队解决 Git 仓库存图膨胀及跨环境截图差异难以协同审批的工程难题。 |
| [**BrowserStack Percy (@percy/cli)**](https://github.com/percy/cli) | 浏览器测试与视觉回归测试 | `Platform` | 强烈推荐 | ⭐ 87 | BrowserStack 旗下成熟的企业级云端视觉测试与审查平台，核心 CLI 与各测试框架 SDK 开源托管于 GitHub，适合对跨浏览器兼容性有严苛要求的中大型团队。 |
| [**Oxc (The Oxidation Compiler)**](https://github.com/oxc-project/oxc) | Rust 极速工具链与包体积分析 | `Tool` | 前沿追踪 | ⭐ 24.1k | VoidZero 支持的 Rust 高性能 JavaScript/TypeScript 编译工具基础设施集合，是新一代 Vite/Rolldown 生态的底层解析与静态分析心脏。 |
| [**Million.js**](https://github.com/aidenybai/million) | 前端渲染与主线程优化 | `Framework` | 进阶扩展 | ⭐ 17.7k | 面向 React 的超轻量级 Block Virtual DOM 编译器与渲染加速器，针对复杂数据视图替代默认树遍历 Diff 算法，显著降低客户端更新延迟。 |
| [**Lost Pixel（已归档选型警示）**](https://github.com/lost-pixel/lost-pixel) | 浏览器测试与视觉回归测试 | `GitHub Repo` | 进阶扩展 | ⭐ 1.68k | 曾广受欢迎的开源视觉回归测试引擎，主打与 Storybook、Ladle、Histoire 及全页面截图的开箱即用集成，现已完成历史使命并归档。 |

<details><summary>📥 本分类预留更新槽位（7 项待追踪，点击展开）</summary>

- [ ] 【持续追踪】VoidZero 统一前端工具链（Vite 8+ / Rolldown / Oxc / oxfmt / Vitest）在大型 Monorepo 的生产迁移基准与插件兼容度。
- [ ] 【持续追踪】Biome 2.x 内置轻量级类型推断引擎的规则覆盖率，以及与 typescript-eslint、oxlint-tsgolint 的类型感知检查性能对比。
- [ ] 【前沿槽位】Agentic Performance Debugging：持续收录基于 Chrome DevTools MCP、Unlighthouse MCP 与 Agent Skills 的自动化性能溯源及 PR 自动修复工作流。
- [ ] 【标准演进】浏览器新性能 API 落地实践：Long Animation Frames (LoAF) 脚本归因、scheduler.yield() 切分长任务、Speculation Rules 零延迟导航与 View Transitions 渲染开销评测。
- [ ] 【生态变局】Lost Pixel 归档（2026-04 团队加入 Figma）后的视觉回归替代格局，重点追踪 Argos CI、Vitest 原生 toMatchScreenshot 与 Figma 原生设计-代码一致性检测动向。
- [ ] 【待补子类目】真实用户监控（RUM）开源方案与 Web 性能剖析工具补充槽位（如 Sitespeed.io、WebPageTest、Sentry Performance、OpenTelemetry Browser SDK、Statoscope）。
- [ ] 【巡检关键词】定期检索关键词："Core Web Vitals INP LoAF"、"chrome-devtools-mcp"、"vitest toMatchScreenshot"、"rolldown vite"、"oxlint oxfmt"、"react-scan"、"visual regression AI"。

</details>

<a id="cat-11-mobile-crossplatform"></a>

### 11. 移动端 Web/PWA 与跨端原生 UI 设计（20 条）

> 覆盖 2025-2026 移动端 Web/PWA、React Native / Expo 原生跨端、新兴双线程原生引擎（Lynx）及 Tauri v2 轻量桌面与移动跨端 UI 的完整技术图谱，聚焦 120 FPS 手势动效、Tailwind v4 样式编译与平台原生体验。 ｜ 📖 [阅读本分类深度综述、实操路线与 Mermaid 图谱 →](categories/11-mobile-crossplatform.md)

| 名称 | 子分类 | 类型 | 推荐 | Stars | 核心简介 |
| :--- | :--- | :--- | :-: | :-: | :--- |
| [**Tauri v2 (桌面与跨端 Web UI 生态)**](https://github.com/tauri-apps/tauri) | Rust 轻量桌面与跨端 WebView 生态 | `Framework` | 必看核心 | ⭐ 114.3k | 以 Rust 为安全核心、复用系统原生 WebView（WRY）的新一代跨端桌面与移动应用框架，让前端团队用现代 Web UI 生态构建超低内存占用、极致轻量的原生感客户端。 |
| [**Expo & Expo Router**](https://github.com/expo/expo) | 跨端应用框架与原生渲染底座 | `Framework` | 必看核心 | ⭐ 54.3k | React Native 生态的事实标准全栈应用框架与通用文件系统路由方案，提供从本地开发、原生模块（CNG）到 EAS 云端构建与 OTA 更新的一体化跨端开发体验。 |
| [**Capacitor**](https://github.com/ionic-team/capacitor) | 移动端 Web、PWA 与混合容器生态 | `Framework` | 必看核心 | ⭐ 17.4k | 现代 Web 原生跨端运行时，能够将现有移动端 Web 或 PWA 项目直接打包为可上架 App Store / Google Play 的 iOS 与 Android 原生应用，是 Web-first 混合跨端的首选底座。 |
| [**React Native Reanimated**](https://github.com/software-mansion/react-native-reanimated) | 原生级动效、手势与交互微件 | `Framework` | 必看核心 | ⭐ 11.2k | React Native 旗舰级 UI 线程动画引擎，支持 60-120 FPS 丝滑交互动效，在 v4 版本打通了 Web CSS 关键帧过渡语法与 Worklet 连续手势物理动画。 |
| [**NativeWind**](https://github.com/nativewind/nativewind) | 跨端样式引擎与原子化 CSS | `Tool` | 必看核心 | ⭐ 8.15k | React Native 生态普及率最高的 Tailwind CSS 通用样式编译器与运行时，帮助 Web 前端团队以零心智切换成本编写跨 iOS、Android 和 Web 的统一原子化样式。 |
| [**React Native Gesture Handler**](https://github.com/software-mansion/react-native-gesture-handler) | 原生级动效、手势与交互微件 | `Framework` | 必看核心 | ⭐ 6.82k | 面向 React Native 的原生平台触摸与手势识别系统，直接调用 iOS UIGestureRecognizer 与 Android 原生触摸机制，是实现不掉帧移动端原生交互的必备底层库。 |
| [**Ionic Framework**](https://github.com/ionic-team/ionic-framework) | 移动端 Web、PWA 与混合容器生态 | `Design System` | 强烈推荐 | ⭐ 52.9k | 历经长期验证的跨端移动端 Web UI 组件框架，为 React、Vue 和 Angular 开发者提供覆盖导航、转场、动作表与表单的拟真原生体验组件。 |
| [**React Native Paper**](https://github.com/callstack/react-native-paper) | 跨端组件库与设计系统 | `Design System` | 强烈推荐 | ⭐ 14.5k | 由 React Native 核心贡献团队 Callstack 维护的老牌高可靠 Material Design 跨端组件库，适合企业级应用与需要开箱即用规范体验的团队快速交付。 |
| [**Tamagui**](https://github.com/tamagui/tamagui) | 跨端组件库与设计系统 | `Design System` | 强烈推荐 | ⭐ 14.4k | 集样式系统、跨端静态优化编译器与高质量通用 UI 组件库于一体的全栈设计体系，专为追求 React Native 与 Next.js Web 端极致代码复用与渲染性能的项目打造。 |
| [**React Native Bottom Sheet**](https://github.com/gorhom/react-native-bottom-sheet) | 原生级动效、手势与交互微件 | `GitHub Repo` | 强烈推荐 | ⭐ 9.11k | React Native 社区公认的标杆级原生手势底部抽屉组件库，提供媲美系统原生交互质感的多档吸附、阻尼回弹与手势跟手体验。 |
| [**React Native Reusables**](https://github.com/founded-labs/react-native-reusables) | 跨端组件库与设计系统 | `Design System` | 强烈推荐 | ⭐ 8.78k | 将 Web 端流行的 shadcn/ui 设计哲学与交互组件完整引入 React Native 及 Web 通用生态的开源组件集合，兼具完全代码掌控力与高审美默认样式。 |
| [**gluestack-ui**](https://github.com/gluestack/gluestack-ui) | 跨端组件库与设计系统 | `Design System` | 强烈推荐 | ⭐ 5.40k | 由原 NativeBase 团队打造的通用、无障碍、源码可定制 React 与 React Native 组件库，结合 Tailwind 原子化样式与拷贝式架构降低大型设计系统的升级锁定风险。 |
| [**PWABuilder**](https://github.com/pwa-builder/PWABuilder) | 移动端 Web、PWA 与混合容器生态 | `Platform` | 强烈推荐 | ⭐ 3.90k | 由 Microsoft 发起的权威 PWA 诊断、开发与多平台应用商店打包工具链，大幅降低 Progressive Web App 上架各大移动端与桌面端应用商店的门槛。 |
| [**React Native Unistyles**](https://github.com/jpudysz/react-native-unistyles) | 跨端样式引擎与原子化 CSS | `Tool` | 强烈推荐 | ⭐ 2.99k | 面向极致性能场景的 React Native StyleSheet 超集样式库，通过 C++ 核心在主题切换、屏幕旋转和动态字体缩放时避免整个组件树重渲染。 |
| [**Zeego**](https://github.com/nandorojo/zeego) | 原生级动效、手势与交互微件 | `GitHub Repo` | 强烈推荐 | ⭐ 2.25k | 跨平台原生菜单组件库，为 React Native 与 Web 应用提供开箱即用的原生下拉菜单（Dropdown Menu）和长按上下文菜单（Context Menu）。 |
| [**Burnt**](https://github.com/nandorojo/burnt) | 原生级动效、手势与交互微件 | `GitHub Repo` | 强烈推荐 | ⭐ 1.56k | 轻量级跨端原生命令式 Toast 与 Alert 通知库，让 React Native 应用以一行代码呼出具备系统原生态触感与动效的顶部提示和加载状态。 |
| [**Lynx (ReactLynx)**](https://github.com/lynx-family/lynx) | 跨端应用框架与原生渲染底座 | `Framework` | 前沿追踪 | ⭐ 15.3k | 字节跳动（TikTok）开源的高性能跨端原生 UI 框架，允许开发者以 React（ReactLynx）与 Web CSS 技能编写高帧率原生移动及多端消费级界面，历经亿级流量验证。 |
| [**HeroUI Native**](https://github.com/heroui-inc/heroui-native) | 跨端组件库与设计系统 | `Design System` | 前沿追踪 | ⭐ 3.75k | HeroUI 官方推出的新一代 React Native 现代高质感组件库，面向追求精致审美、高可定制性与 Tailwind v4 工程体验的 iOS/Android 移动应用。 |
| [**Uniwind**](https://github.com/uni-stack/uniwind) | 跨端样式引擎与原子化 CSS | `Tool` | 前沿追踪 | ⭐ 1.76k | 面向 React Native 的新一代高性能 Tailwind CSS v4 绑定引擎，在保留完整 Tailwind 开发体验的同时，显著降低运行时开销并提升动态主题切换帧率。 |
| [**Konsta UI**](https://github.com/konstaui/konsta) | 移动端 Web、PWA 与混合容器生态 | `Design System` | 进阶扩展 | ⭐ 4.32k | 基于 Tailwind CSS 的轻量级移动端 Web UI 组件库，专注在浏览器与混合容器中复刻原生 iOS 与 Android 的细节视觉规范。 |

<details><summary>📥 本分类预留更新槽位（7 项待追踪，点击展开）</summary>

- [ ] 追踪 @expo/ui 与 React Native New Architecture 演进：重点跟进 SwiftUI Liquid Glass 与 Jetpack Compose Material 3 Expressive 原生控件覆盖度及桥接性能。
- [ ] 巡检 Tailwind CSS v4 跨端样式引擎格局：持续对比 NativeWind 新版与 Uniwind / Unistyles 在构建速度、CSS 变量响应与动态主题切换上的基准表现。
- [ ] 跟进 Lynx (lynx-family) 与 ReactLynx 开源生态：关注 @lynx-js/lynx-ui 无头组件、社区插件及在 iOS/Android/HarmonyOS 多端落地的生产案例。
- [ ] 补充高性能虚拟列表专项评测：定期更新 Shopify FlashList v2（免估算高度）与 Legend List 在复杂聊天流、瀑布流与低端安卓机上的帧率对比。
- [ ] 追踪 PWA 离线工程化与移动端 Web 原生能力：持续收录 Serwist、vite-plugin-pwa 以及 View Transitions API、iOS Safari Push/Badging API 的最新兼容性实践。
- [ ] 扩展 Tauri v2 桌面与移动原生感 UI 子类目：追踪 tauri-apps/plugins-workspace 移动端能力成熟度，以及 macOS Vibrancy/Windows Mica 原生窗口视觉与菜单栏模板。
- [ ] 定时巡检关键词：Expo SDK 55+、Reanimated 4 CSS Animations、HeroUI Native、React Native Reusables、Lynx UI、Tauri v2 mobile、PWA iOS capabilities。

</details>

<a id="cat-12-icons-assets-inspiration"></a>

### 12. 开源图标、插画素材与顶级设计灵感库（22 条）

> 涵盖现代前端高频使用的开源矢量图标库、跨集合图标编译引擎、2025–2026 兴起的 Motion 微交互动态图标、可商用开源插画与程序化头像，以及面向产品拆解、视觉创意与 AI 编程时代的顶级设计灵感库与 Awesome 目录。 ｜ 📖 [阅读本分类深度综述、实操路线与 Mermaid 图谱 →](categories/12-icons-assets-inspiration.md)

| 名称 | 子分类 | 类型 | 推荐 | Stars | 核心简介 |
| :--- | :--- | :--- | :-: | :-: | :--- |
| [**Design Resources for Developers**](https://github.com/bradtraversy/design-resources-for-developers) | Awesome 设计与前端目录 | `Awesome List` | 必看核心 | ⭐ 67.7k | 由知名技术布道师 Brad Traversy 维护的超高星开源设计资源大全，专为缺乏专职设计支持的开发者打造。 |
| [**Lucide Icons**](https://lucide.dev) | 主流开源 UI 图标库 | `GitHub Repo` | 必看核心 | ⭐ 26.8k | 由社区驱动的 Feather Icons 精神续作，是目前现代 React、Next.js 与 Tailwind CSS 生态中装机量最高的轻量级线性开源图标库。 |
| [**Simple Icons**](https://simpleicons.org) | 图标聚合引擎与品牌 Logo 库 | `GitHub Repo` | 必看核心 | ⭐ 26.4k | 全网覆盖面最广的开源单色品牌 SVG 图标库，是技术文档、登录鉴权按钮与生态集成墙的基础设施级选择。 |
| [**Heroicons**](https://heroicons.com) | 主流开源 UI 图标库 | `GitHub Repo` | 必看核心 | ⭐ 24.0k | 由 Tailwind CSS 原班团队手工打磨的开源 SVG 图标集，以克制的体量换取极高的光学对齐精度与 Tailwind 原生契合度。 |
| [**Iconify**](https://iconify.design) | 图标聚合引擎与品牌 Logo 库 | `Framework` | 必看核心 | ⭐ 6.47k | 开源图标界的统一底层协议与聚合框架，一套代码即可无缝调用全网主流开源图标集。 |
| [**Phosphor Icons**](https://phosphoricons.com) | 主流开源 UI 图标库 | `GitHub Repo` | 必看核心 | ⭐ 439 | 以多字重一致性著称的几何亲和风开源图标体系，兼顾高辨识度与精致的视觉质感，广受设计工程师与高品质 SaaS 产品青睐。 |
| [**Awwwards**](https://www.awwwards.com) | 顶级产品与网页设计灵感库 | `Platform` | 必看核心 | — | 全球最具权威性的网页设计与前沿创意开发奖项平台，持续定义交互体验与视觉叙事的行业新高度。 |
| [**Godly**](https://godly.website) | 顶级产品与网页设计灵感库 | `Platform` | 必看核心 | — | 高密度、强动效展示的全球顶级创意网站精选画廊，是打造高辨识度科技品牌与创意落地页的首选灵感源。 |
| [**Mobbin**](https://mobbin.com) | 顶级产品与网页设计灵感库 | `Platform` | 必看核心 | — | 全球公认规模最大、颗粒度最细的真实移动与 Web 应用 UI/UX 设计模式及用户旅程参考库。 |
| [**unDraw**](https://undraw.co) | 开源插画与程序化头像 | `Platform` | 必看核心 | — | 开发者友好度最高的开源免版权 SVG 场景插画库，解决无专职插画师团队的空状态、引导页与营销视觉痛点。 |
| [**Tabler Icons**](https://tabler.io/icons) | 主流开源 UI 图标库 | `GitHub Repo` | 强烈推荐 | ⭐ 23.2k | 超大体量的 MIT 开源像素级精工图标库，特别适合企业级中后台、复杂仪表盘与多业务线 Web 应用。 |
| [**Awesome Design**](https://github.com/gztchan/awesome-design) | Awesome 设计与前端目录 | `Awesome List` | 强烈推荐 | ⭐ 17.9k | 社区驱动的经典开源 UI/UX 设计资源与灵感百科全书，覆盖从灵感发现到设计系统交付的全链路资源。 |
| [**DiceBear**](https://www.dicebear.com) | 开源插画与程序化头像 | `GitHub Repo` | 强烈推荐 | ⭐ 10.4k | 跨语言、多风格的开源确定性 SVG 头像生成引擎，是社交产品、协作工具与团队空间默认头像的工业级方案。 |
| [**svgl**](https://svgl.app) | 图标聚合引擎与品牌 Logo 库 | `Tool` | 强烈推荐 | ⭐ 6.47k | 高审美、强精选的现代科技与开发者品牌彩色 SVG Logo 检索平台，精准补足 Simple Icons 仅提供单色剪影的空白。 |
| [**unplugin-icons**](https://github.com/unplugin/unplugin-icons) | 图标聚合引擎与品牌 Logo 库 | `Tool` | 强烈推荐 | ⭐ 4.96k | 由 Anthony Fu 主导的构建期按需图标编译插件，将 Iconify 的海量图标转化为零运行时开销的本地静态组件。 |
| [**Hugeicons**](https://hugeicons.com) | 主流开源 UI 图标库 | `GitHub Repo` | 强烈推荐 | ⭐ 1.26k | 近年快速崛起的超大规模现代圆润风图标库，在免费开源体量与商业多风格扩展能力之间取得出色平衡。 |
| [**Land-book**](https://land-book.com) | 顶级产品与网页设计灵感库 | `Platform` | 强烈推荐 | — | 历史悠久、更新稳定的高转化 Landing Page 与商业网站排版灵感库，兼顾现代审美与实用落地性。 |
| [**Open Peeps**](https://www.openpeeps.com) | 开源插画与程序化头像 | `Design System` | 强烈推荐 | — | 极具辨识度的手绘风模块化人物矢量插画库，以组件化拼装思维打造高亲和力的产品视觉叙事。 |
| [**Refero**](https://refero.design) | 顶级产品与网页设计灵感库 | `Platform` | 强烈推荐 | — | 专注真实 Web SaaS 与 iOS 产品的界面模式与交互流灵感库，在桌面端复杂业务界面覆盖度上表现突出。 |
| [**Awesome DESIGN.md**](https://github.com/VoltAgent/awesome-design-md) | Awesome 设计与前端目录 | `Awesome List` | 前沿追踪 | ⭐ 148.0k | 面向 AI Coding Agent 的纯文本 DESIGN.md 设计系统灵感与模板精选库，推动设计资产从「给人看」迈向「给 Agent 读」。 |
| [**lucide-animated (pqoqubbw/icons)**](https://lucide-animated.com) | 动态微交互图标 (2025–2026) | `GitHub Repo` | 前沿追踪 | ⭐ 8.46k | 引爆 2025–2026 前端微交互风潮的开源动态图标标杆项目，为静态 Lucide 图标注入克制而丝滑的弹簧动效。 |
| [**Its Hover (itshover)**](https://www.itshover.com) | 动态微交互图标 (2025–2026) | `GitHub Repo` | 前沿追踪 | ⭐ 2.77k | 面向 React、Tailwind CSS 与 motion/react 的新一代开源意图驱动微交互图标库，主打 hover 与事件触发反馈。 |

<details><summary>📥 本分类预留更新槽位（7 项待追踪，点击展开）</summary>

- [ ] 【留空槽位】多框架动态图标生态扩张：持续追踪 heroicons-animated、phosphor-animated 及纯 CSS/WAAPI 零依赖微交互图标方案。
- [ ] 【留空槽位】AI 原生设计规范与 MCP 资产接入：关注 DESIGN.md 生态演进以及支持 MCP（Model Context Protocol）直连检索 SVG/品牌 Logo 的工具链（如 svgl / Hugeicons MCP）。
- [ ] 【留空槽位】微交互与 60fps 动效灵感细分库：待补充收录 Design Spells、60fps.design、Layers.to 等专注交互细节与动效拆解的新锐灵感站。
- [ ] 【留空槽位】轻量开源 3D 图标与低多边形/毛玻璃视觉素材：追踪支持 WebGPU/Spline/Rive 交互式矢量动效的免版权资产库。
- [ ] 【留空槽位】品牌 Logo 商标合规与自动巡检：定时巡检 Simple Icons 与 svgl 因品牌更名/商标维权导致的下架变更，防范生产构建断链。
- [ ] 【留空槽位】Tailwind CSS v4 纯 CSS Mask 图标与零 JS 方案：跟进 Iconify Tailwind 插件与 unplugin-icons 在 Rolldown / Vite 下一代构建器中的性能实践。
- [ ] 【定时巡检关键词】GitHub Trending 检索 `animated icons shadcn`、`design.md`、`iconify`、`svg logo api`、`open-source illustrations`。

</details>

## 🗓️ 未来更新留空区与定时自动更新机制

### 1. 预留重点扩充槽位（Reserved Slots）

| 槽位编号 | 所属分类 | 预留主题 | 状态 | 备注 |
| :--- | :--- | :--- | :-: | :--- |
| `FE-SLOT-01` | `agent-skills` | 下一代 SKILL.md / MCP App 交互式前端组件生成 Skill | 🟡 待补充 | 持续追踪 skills.sh 与开源社区新增高星前端设计 Skill |
| `FE-SLOT-02` | `css-tailwind-typography` | CSS Anchor Positioning / Scroll-Driven Animations 生产实践库 | 🟡 待补充 | 跟进浏览器全平台兼容后的原生无 JS 动效方案 |
| `FE-SLOT-03` | `3d-webgl-shaders` | WebGPU TSL (Three.js Shading Language) 视觉特效合集 | 🟡 待补充 | 预留 WebGPU 普及后的新一代着色器工程模板 |
| `FE-SLOT-04` | `figma-design2code` | 多模态设计系统自动化同步与视觉 Diff 闭环 Agent | 🟡 待补充 | 持续收录 Figma / Penpot 双向代码同步新工具 |
| `FE-SLOT-05` | `a11y-ux-audit` | AI 界面交互模式库 (Generative UI / Agentic UX Patterns) | 🟡 待补充 | 预留对话式/多智能体协同界面设计规范专栏 |

当前待审核自动发现候选数：**0** 条（详见 [BACKLOG.md](BACKLOG.md) 与 `data/pending_inbox.json`）。

### 2. GitHub Actions 定时自动更新流水线

本仓库内置完整的自动化巡检与文档重渲染管线，无需人工手动维护数据：

1. **定时触发**：`.github/workflows/scheduled-update.yml` 每周一 `02:00 UTC`（北京时间 `10:00`）自动运行，也可在 GitHub Actions 页面一键点击 **Run workflow** 手动触发。
2. **元数据保鲜**：`scripts/scheduled_update.py` 通过 GitHub GraphQL API 批量刷新 `data/catalog.json` 中全部开源仓库的最新 Stars、Forks、最近推送日期与归档状态。
3. **增量趋势发现**：按 `data/watch_queries.json` 中的关键词检索新晋高星项目，自动去重后写入 `data/pending_inbox.json` 留空候选池，绝不破坏已精选主表结构。
4. **文档与可视化同步**：自动调用 `scripts/render_docs.py` 重新渲染 `README.md`、`INDEX.md`、`BACKLOG.md`、`categories/*.md` 与 `docs/` 数据，并触发 GitHub Pages 自动部署。

```bash
# 本地一键重渲染全部 Markdown 文档与可视化门户数据
python scripts/render_docs.py
```

## 📄 License

本项目采用 [MIT License](LICENSE) 开源，欢迎 Star、Fork 或通过 [Issue 表单](.github/ISSUE_TEMPLATE/submit-resource.yml) 提交优质新资源。
