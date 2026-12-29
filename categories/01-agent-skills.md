# 01. AI Agent 前端设计 Skills 生态

[← 返回主索引](../README.md) · [📋 全量扁平索引](../INDEX.md) · [🌐 在线可视化门户](https://rosenfff.github.io/awesome-frontend-design-skills/#cat=agent-skills) · [📥 待补充留空区](../BACKLOG.md)

> 系统梳理 2025–2026 年围绕 SKILL.md 开放标准与 npx skills 分发体系构建的 AI Coding Agent 前端设计 Skills 生态，覆盖大厂官方规范、设计工程大师方法论、反 AI Slop 审美体系、Figma/DevTools 闭环工具链及 Cursor Rules 社区聚合。

**本专题统计**：收录 **22** 条精选资源 ｜ GitHub 累计 **1,299,174** Stars ｜ 预留追踪槽位 **7** 个

## 🧭 专题深度综述与选型指南

### 核心全景概览

2025 至 2026 年，AI Coding Agent 前端开发范式完成了从静态全局提示词（`.cursorrules` / `CLAUDE.md`）向**渐进式披露（Progressive Disclosure）模块化 Skills** 的跃迁。以 **`agentskills.io`** 为规范核心、**`skills.sh`（`npx skills` CLI）**为分发枢纽，前端设计 Skills 已形成清晰的四层能力栈：

1. **标准与分发基建层**：`agentskills/agentskills` 统一了 `SKILL.md` 元数据与按需加载机制，`vercel-labs/skills` 让跨 Agent（Claude Code、Cursor、Codex、Gemini CLI）安装与版本锁定成为一行命令。
2. **审美与反 AI Slop 方向层**：针对大模型默认输出紫蓝渐变、Inter 单一字体、居中三联卡片等“AI 模板味”，Anthropic `frontend-design`、`pbakaus/impeccable`、`Leonxlnx/taste-skill`、`MengTo/Skills` 与 `ui-ux-pro-max-skill` 通过强制设计简报、本地风格库检索与 `DESIGN.md` 规范，确立明确视觉语言。
3. **框架与设计工程执行层**：`vercel-labs/agent-skills`、`shadcn-ui/ui`、`expo/skills` 与 `figma/mcp-server-guide` 锚定组件边界、Token 同步与 React/Next.js 最佳实践；`emilkowalski/skills` 与 `ibelick/ui-skills` 补齐微交互、弹簧物理动效与排版间距数学。
4. **实测审计与视觉闭环层**：`addyosmani/web-quality-skills`、`ChromeDevTools/chrome-devtools-mcp`、`mblode/agent-skills` 与 `vercel-labs/agent-browser` 将 Core Web Vitals、WCAG 2.2 与真实浏览器交互验证拉入闭环，避免“盲写代码”。

### 场景选型与组合矩阵

| 核心诉求 | 首选推荐组合 | 关键价值 |
| :--- | :--- | :--- |
| **落地页 / 品牌官网防 AI 味起稿** | `anthropics/skills` (`frontend-design`) + `Leonxlnx/taste-skill` 或 `ui-ux-pro-max-skill` | 建立鲜明视觉主张、字体与色板系统，消除通用模板感 |
| **React / Next.js + shadcn 应用开发** | `vercel-labs/agent-skills` + `shadcn-ui/ui` | 感知 `components.json` 与 Tailwind v4，杜绝组件幻觉与反模式 |
| **高阶微交互与动效精修** | `emilkowalski/skills` + `ibelick/ui-skills` | 控制 300ms 内物理缓动、手势中断与基础排版纪律 |
| **Figma 设计稿 1:1 还原** | `figma/mcp-server-guide` (`implement-design`) + `shadcn-ui/ui` | 自动读取设计节点与变量 Token，严格映射本地组件体系 |
| **性能、无障碍与视觉上线验收** | `addyosmani/web-quality-skills` + `ChromeDevTools/chrome-devtools-mcp` + `vercel-labs/agent-browser` | 实测 LCP/INP/CLS 与 WCAG 2.2，驱动浏览器真机截屏排查溢出 |

### 最佳实践与避坑提示

- **严控“审美类 Skill 堆叠冲突”**：同时激活多套强观点审美 Skill（例如 `frontend-design`、`impeccable`、`taste-skill` 并存）易引发字体、留白与配色规则打架。建议每个项目只选 **1 套主审美 Skill**，再搭配 **1 套框架规范 Skill** 与 **1 套审计闭环 Skill**。
- **持久化 `DESIGN.md` 防多轮漂移**：在首次定稿后将色板、字阶、圆角与间距沉淀为仓库内 `DESIGN.md` 或 `.interface-design/system.md`，确保跨会话一致性。
- **拒绝纯文本“云评审”**：务必挂载 `chrome-devtools-mcp` 或 `agent-browser` 让 Agent 在真实渲染视口中验证极端长文本、移动端断点与键盘焦点。

## ⚡ 实操落地路线

1. 1. 使用 `npx skills find` 或查阅 `skills.sh`、`VoltAgent/awesome-agent-skills` 确定项目所需技能组合。
2. 2. 为项目选定 1 套主审美 Skill（如 `npx skills add anthropics/skills --skill frontend-design` 或 `pbakaus/impeccable`），避免多套审美规则冲突。
3. 3. 叠加框架与组件约束 Skill（如 `npx skills add vercel-labs/agent-skills` 与 `npx skills add shadcn/ui`），并生成项目级 `DESIGN.md` 固化视觉规范。
4. 4. 若涉及设计稿还原或精致动效，补充挂载 `figma/mcp-server-guide` 与 `emilkowalski/skills` 完成高保真还原和微交互精修。
5. 5. 接入 `addyosmani/web-quality-skills` 与 `ChromeDevTools/chrome-devtools-mcp`，在真实浏览器执行 Core Web Vitals 与 WCAG 2.2 实测审计。
6. 6. 通过 `vercel-labs/agent-browser` 或 `mblode/agent-skills` 执行多断点视觉与极端数据自检，修复布局溢出后将 `skills-lock.json` 提交版本控制。

## 🗺️ 领域生态图谱

```mermaid
flowchart LR
    A["需求与设计稿 (Figma MCP)"] --> B["审美与设计系统规划 (frontend-design / Impeccable / UI UX Pro Max)"]
    B --> C["组件与框架工程规范 (shadcn / Vercel Agent Skills / Expo)"]
    C --> D["微交互与动效精修 (emilkowalski / ibelick)"]
    D --> E["质量与无障碍审计 (Addy Osmani / Chrome DevTools MCP)"]
    E --> F["真机与浏览器视觉自检 (agent-browser / ui-verification)"]
    F -->|发现布局或样式缺陷| B
```

## 📚 精选索引表（共 22 条）

| # | 名称与链接 | 子分类 | 类型 | 推荐度 | Stars / 更新 | 核心简介与亮点 | 快速上手 / 安装 |
| :-: | :--- | :--- | :--- | :-: | :--- | :--- | :--- |
| 1 | [**Anthropic Frontend Design Skill**](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | 大厂官方前端 Skills | `Agent Skill` | 必看核心 | ⭐ 213.2k<br><sub>2026-12-22</sub> | Anthropic 官方开源技能库中的标杆前端设计 Skill，引导 AI 摆脱通用模板与“AI Slop”审美，以设计总监视角先规划美学方向与视觉系统，再输出生产级前端代码。<br><sub>💡 强制 Agent 先确立明确美学方向（如编辑排版、粗野主义、极简工业风），注重字体搭配、非对称构图、CSS 变量色板、动效编排与自检，大幅消除模板化紫蓝渐变 AI 味。</sub> | `npx skills add anthropics/skills --skill frontend-design` |
| 2 | [**shadcn/ui Official Agent Skill**](https://github.com/shadcn-ui/ui/tree/main/skills/shadcn) | 大厂官方前端 Skills | `Agent Skill` | 必看核心 | ⭐ 131.9k<br><sub>2026-12-28</sub> | 内置于 shadcn-ui/ui 官方主仓的 AI Agent Skill（skills/shadcn/SKILL.md），赋予 Agent 对项目 shadcn/ui 配置、语义化 Token 与组件注册表的深度上下文感知能力。<br><sub>💡 通过读取 components.json 并执行 npx shadcn@latest info --json 感知项目框架、Tailwind v3/v4 版本、路径别名与图标库，避免组件幻…</sub> | `npx skills add shadcn/ui（或 pnpm dlx skills add shadcn/ui）` |
| 3 | [**Emil Kowalski Design Engineering & Animation Skills**](https://github.com/emilkowalski/skills) | 设计工程与前端大师 Skills | `Agent Skill` | 必看核心 | ⭐ 69.0k<br><sub>2026-12-28</sub> | 知名设计工程师 Emil Kowalski（Sonner、Vaul 作者，曾任职 Vercel/Linear）开源的 UI 细节打磨与动效工程技能集，为 AI Agent 注入顶级交互品味与克制的物理动效直觉。<br><sub>💡 集成 emil-design-eng、animate、review-animations、improve-animations、apple-design、animate-expo 与 an…</sub> | `npx skills@latest add emilkowalski/skills（Claude Code 亦支持 /plugin mar…` |
| 4 | [**Chrome DevTools MCP & Agent Skills**](https://github.com/ChromeDevTools/chrome-devtools-mcp) | 大厂官方前端 Skills | `Tool` | 必看核心 | ⭐ 64.9k<br><sub>2026-12-28</sub> | Google Chrome DevTools 官方开源的 MCP 服务器及配套 Skills，让 AI Agent 能够直接操控真实 Chrome 实例，完成页面调试、Lighthouse 审计与性能瓶颈归因。<br><sub>💡 将底层 Chrome DevTools 能力封装为渐进式披露 Skills，支持 Agent 录制真实性能 Trace、诊断 LCP/内存泄漏/无障碍缺陷并结合 Source Map 检查…</sub> | `npx skills add https://github.com/chromedevtools/chrome-devtools-mcp` |
| 5 | [**skills.sh 与 Vercel Skills CLI**](https://skills.sh/) ([GitHub](https://github.com/vercel-labs/skills)) | 标准协议与分发基建 | `Platform` | 必看核心 | ⭐ 45.6k<br><sub>2026-12-29</sub> | Vercel Labs 打造的开源 Agent Skills 中央注册中心（skills.sh）与通用包管理 CLI（npx skills），已成为全网前端设计 Skills 最主流的分发与安装入口。<br><sub>💡 一站式解决 Skills 的发现、安装与版本锁定（skills-lock.json），支持按目标 Agent（Claude Code / Cursor / Codex 等）及项目/全局作用…</sub> | `npx skills find；npx skills add <owner>/<repo> --skill <skill-name> -a…` |
| 6 | [**Awesome CursorRules**](https://github.com/PatrickJS/awesome-cursorrules) | 视觉自测与 Awesome 聚合目录 | `Awesome List` | 必看核心 | ⭐ 41.3k<br><sub>2026-05-30</sub> | GitHub 上最早且星标最高的 Cursor 规则开源聚合仓库，系统收录了面向各类前端框架、组件库与状态管理方案的 .cursorrules 与 .mdc 最佳实践模板。<br><sub>💡 前端子分类极为丰富，覆盖 React、Next.js App Router、Vue 3、Nuxt、Svelte、Tailwind CSS 与无障碍实践，是传统项目规则体系向现代 SKILL…</sub> | `浏览仓库 rules/ 目录，按需复制对应前端框架的 .mdc 或 .cursorrules 文件至项目根目录/.cursor/rules…` |
| 7 | [**Vercel Agent Skills 官方前端技能集**](https://github.com/vercel-labs/agent-skills) | 大厂官方前端 Skills | `Agent Skill` | 必看核心 | ⭐ 36.5k<br><sub>2026-12-28</sub> | Vercel 官方维护的工程级前端 Agent Skills 集合，将 Vercel 团队沉淀的 Web 界面规范、React/Next.js 性能优化法则与组件设计模式封装为可按需挂载的技能包。<br><sub>💡 内置 web-design-guidelines（Web 界面设计规范审查）、react-best-practices（React/Next.js 性能与架构最佳实践）及 composit…</sub> | `npx skills add vercel-labs/agent-skills --list；npx skills add vercel-…` |
| 8 | [**Agent Skills 开放标准 (agentskills.io)**](https://agentskills.io) ([GitHub](https://github.com/agentskills/agentskills)) | 标准协议与分发基建 | `Platform` | 必看核心 | ⭐ 28.5k<br><sub>2026-11-04</sub> | 面向 AI Coding Agent 的跨平台开放技能规范与官方标准仓库，定义了模块化目录结构、按需触发的 SKILL.md 编写标准及多 Agent 兼容约定，是理解前端设计 Skills 生态的底层基石。<br><sub>💡 确立基于 SKILL.md 的渐进式披露机制，避免将海量规则全量塞入 System Prompt 导致上下文膨胀，已成为多端 Agent 事实标准。</sub> | `访问 https://agentskills.io 查阅 SKILL.md 元数据（frontmatter）、目录规范与跨平台集成指南。` |
| 9 | [**Addy Osmani Web Quality Skills**](https://github.com/addyosmani/web-quality-skills) | 设计工程与前端大师 Skills | `Agent Skill` | 必看核心 | ⭐ 3.38k<br><sub>2026-08-24</sub> | Google Chrome 团队资深专家 Addy Osmani 开源的测量优先（Measurement-first）Web 质量技能集，将 Lighthouse、Core Web Vitals 与 WCAG 2.2 标准转化为可执行的 Agent 审计与优化流程。<br><sub>💡 涵盖 web-quality-audit、performance、core-web-vitals（LCP/INP/CLS）、accessibility（WCAG 2.2）、seo 与 be…</sub> | `npx skills add addyosmani/web-quality-skills` |
| 10 | [**Figma MCP Server Guide & Agent Skills**](https://github.com/figma/mcp-server-guide) | 大厂官方前端 Skills | `Agent Skill` | 必看核心 | ⭐ 2.68k<br><sub>2026-12-17</sub> | Figma 官方推出的 MCP Server 接入指南与配套 Agent Skills 仓库，打通 Figma 设计稿节点、变量 Token 到前端代码（及代码反向生成 Figma 画布）的高保真双向链路。<br><sub>💡 涵盖 implement-design（通过 get_design_context 与视觉截图参考实现 1:1 还原）及 figma-use（安全调用 use_figma 写画布、变量与自…</sub> | `npx skills add https://github.com/figma/mcp-server-guide --skill impl…` |
| 11 | [**UI UX Pro Max Skill**](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 社区反 AI Slop 与高审美 Skills | `Agent Skill` | 强烈推荐 | ⭐ 174.9k<br><sub>2026-12-27</sub> | 社区高热度的全栈 UI/UX 设计智能技能，通过结构化的本地设计数据库驱动 AI Agent 在编码前先检索匹配行业风格、色板、排版与交互规范，避免单调模板输出。<br><sub>💡 内置可检索的本地设计知识库，涵盖数十种视觉风格（Bento Grid、Glassmorphism、Brutalism 等）、配色方案、字体组合、图表选型与多技术栈 UX 规范。</sub> | `npx skills add nextlevelbuilder/ui-ux-pro-max-skill` |
| 12 | [**Design Taste Frontend / Taste Skill**](https://github.com/Leonxlnx/taste-skill) | 社区反 AI Slop 与高审美 Skills | `Agent Skill` | 强烈推荐 | ⭐ 134.7k<br><sub>2026-12-28</sub> | 以“高品味与浏览器自检门禁”著称的社区反模板前端技能框架，旨在产出媲美一线科技公司官网（如 Figma、xAI 级别）的落地页与产品展示界面。<br><sub>💡 内置 design-taste-frontend 核心技能，强制引入美术指导、真实素材与严格排版约束，并要求 Agent 启动本地浏览器检查对齐、留白、响应式断点与极端文本溢出。</sub> | `npx skills add Leonxlnx/taste-skill（配套说明站点：https://tasteskill.dev）` |
| 13 | [**Impeccable Design Direction Suite**](https://github.com/pbakaus/impeccable) | 设计工程与前端大师 Skills | `Agent Skill` | 强烈推荐 | ⭐ 132.2k<br><sub>2026-12-29</sub> | 由 Paul Bakaus 打造的反 AI Slop 设计方向与精修技能套件，通过结构化的评审与打磨命令流，迫使 AI Agent 以明确的设计观点审视排版、对比度、无障碍与视觉层次。<br><sub>💡 提供 /shape、/critique、/audit、/polish、/typeset、/harden 等分阶段显式设计命令，强制维护 DESIGN.md 规范并系统剔除卡片套卡片、泛滥…</sub> | `npx skills add pbakaus/impeccable` |
| 14 | [**Vercel Agent Browser**](https://github.com/vercel-labs/agent-browser) | 视觉自测与 Awesome 聚合目录 | `Tool` | 强烈推荐 | ⭐ 57.0k<br><sub>2026-12-29</sub> | Vercel Labs 开源的原生 Rust 浏览器自动化 CLI 与配套 Agent Skill，专为 AI Coding Agent 执行前端视觉验收、端到端交互自测与探索性 QA 而设计。<br><sub>💡 以极简文本快照与稳定元素引用（如 @e1）取代脆弱 CSS 选择器与庞大无障碍树，让 Agent 能低 Token 成本地点击、截屏并逐帧验证前端页面交互与视觉表现。</sub> | `npx skills add vercel-labs/agent-browser（配合 Rust CLI 执行页面快照与自动化点击验证）` |
| 15 | [**Awesome Agent Skills (VoltAgent)**](https://github.com/VoltAgent/claude-code-skills) | 视觉自测与 Awesome 聚合目录 | `Awesome List` | 强烈推荐 | ⭐ 38.7k<br><sub>2026-12-27</sub> | 高质量跨平台 Agent Skills 开源精选目录，系统追踪主流大厂与开源社区发布的工程及前端设计技能，是持续巡检生态新项目的核心雷达。<br><sub>💡 严格按开放 SKILL.md 标准收录官方与社区精选技能包，覆盖 Claude Code、Cursor、Codex 与 Gemini CLI，便于横向发掘前端、测试与自动化新秀仓库。</sub> | `查阅仓库 README 分类索引，直接复制对应仓库的 npx skills add 命令按需安装。` |
| 16 | [**MengTo Skills (no-ai-design-slop)**](https://github.com/MengTo/Skills) | 社区反 AI Slop 与高审美 Skills | `Agent Skill` | 强烈推荐 | ⭐ 14.5k<br><sub>2026-12-21</sub> | DesignCode 创始人 Meng To 开源的前端设计技能合集，重点围绕反 AI 味 UI 门禁（no-ai-design-slop）与真实设计系统一致性，帮助开发者快速提升成品视觉质感。<br><sub>💡 核心技能 no-ai-design-slop 充当生成阶段的质量门禁，阻止模型条件反射式堆砌发光胶囊徽章、居中三联卡片与默认灰紫配色，强制遵循本地 Token 与产品语境。</sub> | `npx skills add MengTo/Skills --skill no-ai-design-slop` |
| 17 | [**ibelick UI Skills**](https://github.com/ibelick/ui-skills) | 设计工程与前端大师 Skills | `Agent Skill` | 强烈推荐 | ⭐ 12.8k<br><sub>2026-12-26</sub> | 知名 UI 设计师兼工程师 Julien Thibeaut（ibelick）维护的设计工程技能集，聚焦基础 UI 约束（baseline-ui）、间距数学、Tailwind 纪律与低开销视觉审计。<br><sub>💡 包含 baseline-ui、improve-ui、动效性能与无障碍审计、create-design-md 及从视觉素材提取品味（extract-taste）等高度模块化的轻量规则。</sub> | `npx skills add ibelick/skills 或使用交互式命令 npx ui-skills` |
| 18 | [**Expo Official Agent Skills**](https://github.com/expo/skills) | 大厂官方前端 Skills | `Agent Skill` | 强烈推荐 | ⭐ 4.48k<br><sub>2026-12-18</sub> | Expo 官方维护的 React Native 与 Expo 跨端 UI 开发技能包，帮助 AI Agent 规避过时路由和三方包推荐，构建符合移动端原生质感的界面与交互。<br><sub>💡 包含 building-native-ui（Expo Router 与 Apple HIG 原生样式、语义色彩）、expo-tailwind-setup（Tailwind v4 + Nat…</sub> | `npx skills add expo/skills（或 bunx skills add expo/skills）` |
| 19 | [**Cursor Directory (cursor.directory)**](https://cursor.directory/) ([GitHub](https://github.com/cursor/community-plugins)) | 标准协议与分发基建 | `Platform` | 强烈推荐 | ⭐ 4.03k<br><sub>2026-12-17</sub> | 最受欢迎的社区驱动 Cursor 规则与提示词目录平台（开源后端为 pontusab/directories），汇集海量经实战验证的前端框架与 UI 工程规则模板。<br><sub>💡 覆盖 Next.js、React、Tailwind CSS、Shadcn UI、TypeScript 等主流前端栈的实战规则与 MCP 配置，支持一键复制或直接拉取至项目。</sub> | `访问 https://cursor.directory/ 按前端技术栈筛选规则并复制到项目的 .cursor/rules/*.mdc 文件…` |
| 20 | [**Awesome Claude Skills (ComposioHQ)**](https://github.com/ComposioHQ/awesome-claude-skills) | 视觉自测与 Awesome 聚合目录 | `Awesome List` | 进阶扩展 | ⭐ 82.4k<br><sub>2026-09-18</sub> | 社区规模领先的 Claude Code 及通用兼容代理技能索引库，汇总了大量可直接复用的模块化前端、设计评审与开发工作流技能。<br><sub>💡 星标体量庞大、更新频率极高，涵盖前端 UI 生成、设计评审、文档导出、浏览器自动化与 MCP 集成等丰富生态条目。</sub> | `在仓库目录中检索目标领域技能，通过 Claude Code 插件命令或 npx skills add 集成到本地环境。` |
| 21 | [**Interface Design Craft & Deslop Plugin**](https://github.com/Dammyjay93/interface-design) | 社区反 AI Slop 与高审美 Skills | `Agent Skill` | 进阶扩展 | ⭐ 6.27k<br><sub>2026-06-20</sub> | 面向 Claude Code 等代理环境打造的界面工艺插件与技能套件，强调跨会话设计系统记忆持久化与精细化去 AI 味复审，适合中大型产品的持续迭代开发。<br><sub>💡 自动维护 .interface-design/system.md 持久化设计记忆，提供 /interface-design:design-review 与 /interface-desig…</sub> | `在 Claude Code 中运行 /plugin marketplace add Dammyjay93/interface-design…` |
| 22 | [**mblode Agent Skills (ui-design & ui-verification)**](https://github.com/mblode/agent-skills) | 社区反 AI Slop 与高审美 Skills | `Agent Skill` | 进阶扩展 | ⭐ 277<br><sub>2026-12-24</sub> | 以“绝不无意间发布 AI Slop”为核心理念的前端工程技能库，将 UI 设计构建、排版与交互审计以及真实浏览器探针验证串联为可落地的交付防线。<br><sub>💡 提供 ui-design（视觉方向、极限数据压测与防 Slop 审计）与 ui-verification（作用域浏览器探针，检测焦点、点击热区、溢出、主题与请求异常）的完整闭环组合。</sub> | `npx skills add mblode/agent-skills` |

## 📥 未来更新留空区 & 重点追踪方向

以下槽位专门预留给后续迭代与每周定时巡检任务，欢迎通过 Issue 或 PR 补充归档：

- [ ] 【新标准演进】追踪 agentskills.io 规范升级、skills-lock.json 供应链安全校验与跨 IDE（Claude Code / Cursor / Codex / Gemini CLI / Antigravity）的原生兼容矩阵。
- [ ] 【视觉自检闭环】持续跟进结合 Playwright / Chrome DevTools MCP / agent-browser 的多模态视觉回归与自动修复型前端 Skills（Vision-in-the-Loop UI Audits）。
- [ ] 【设计系统同步】关注 Figma Variables、Tokens Studio 与代码端 DESIGN.md / Tailwind v4 CSS Tokens 双向同步的官方及社区 MCP Skills。
- [ ] 【反 AI Slop 细分】扩充面向 B 端复杂工作台、数据可视化大屏、移动端原生交互（iOS HIG / Material 3）及中文排版审美的垂直反套路 Skills。
- [ ] 【动效与 WebGL】追踪面向 Motion/Framer Motion、GSAP、View Transitions API 与 React Three Fiber 的高阶交互与物理动效 Skills。
- [ ] 【评估基准】建立前端设计 Skills 的客观评测维度（审美辨识度、WCAG 2.2 合规率、Core Web Vitals 达标率、Token 占用开销），追踪社区 Benchmark 仓库。
- [ ] 【定时巡检关键词】定期检索 GitHub 与 skills.sh 榜单关键词："SKILL.md frontend", "npx skills add", "no-ai-slop", "DESIGN.md skill", "ui-skills", "figma mcp skill"。

### ✍️ 手动留空占位槽（可直接复制扩充）

| 名称 | 链接 | 子分类 | 类型 | 一句话亮点 | 状态 |
| :--- | :--- | :--- | :--- | :--- | :-: |
| `<!-- 待补充条目 1 -->` | `https://...` | — | — | — | 🟡 待录入 |
| `<!-- 待补充条目 2 -->` | `https://...` | — | — | — | 🟡 待录入 |
