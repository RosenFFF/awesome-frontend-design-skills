# 📥 未来更新留空区与定时发现池 — Awesome Frontend Design Skills & Projects

[← 返回 README](README.md) · [📋 全量索引表](INDEX.md) · [🌐 在线可视化门户](https://rosenfff.github.io/awesome-frontend-design-skills/)

> 最后同步时间：`2026-12-29`。本文件用于集中管理后续新增条目、各方向追踪清单以及每周 GitHub Actions 自动发现的新项目候选。

## 1. 顶层预留主题槽位（Reserved Slots）

| 槽位 ID | 目标分类 | 预留扩展方向 | 当前状态 | 说明 |
| :--- | :--- | :--- | :-: | :--- |
| `FE-SLOT-01` | `agent-skills` | 下一代 SKILL.md / MCP App 交互式前端组件生成 Skill | 🟡 待补充 | 持续追踪 skills.sh 与开源社区新增高星前端设计 Skill |
| `FE-SLOT-02` | `css-tailwind-typography` | CSS Anchor Positioning / Scroll-Driven Animations 生产实践库 | 🟡 待补充 | 跟进浏览器全平台兼容后的原生无 JS 动效方案 |
| `FE-SLOT-03` | `3d-webgl-shaders` | WebGPU TSL (Three.js Shading Language) 视觉特效合集 | 🟡 待补充 | 预留 WebGPU 普及后的新一代着色器工程模板 |
| `FE-SLOT-04` | `figma-design2code` | 多模态设计系统自动化同步与视觉 Diff 闭环 Agent | 🟡 待补充 | 持续收录 Figma / Penpot 双向代码同步新工具 |
| `FE-SLOT-05` | `a11y-ux-audit` | AI 界面交互模式库 (Generative UI / Agentic UX Patterns) | 🟡 待补充 | 预留对话式/多智能体协同界面设计规范专栏 |

## 2. 定时巡检自动发现候选池（Auto-Discovered Inbox）

> 🟢 当前候选池为空。每周一定时工作流（或手动运行 `scheduled-update.yml`）会自动将新发现的高星项目填充到此处与 `data/pending_inbox.json`。

## 3. 手动快速录入模板（复制到 `data/catalog.json` 对应分类后运行 `python scripts/render_docs.py`）

```json
{
  "id": "custom-01",
  "name": "待补充项目或文章名称",
  "url": "https://github.com/owner/repo",
  "github_repo": "owner/repo",
  "category_id": "agent-skills",
  "category_title": "AI Agent 前端设计 Skills 生态",
  "subcategory": "子分类名",
  "resource_type": "GitHub Repo",
  "summary": "一句话清晰说明核心价值与适用场景",
  "highlights": "关键亮点或实测指标",
  "tags": [
    "Tag1",
    "Tag2"
  ],
  "author_or_org": "作者或机构",
  "year_or_status": "2026",
  "install_or_usage": "可选安装命令或入口",
  "recommended_level": "强烈推荐"
}
```

## 4. 12 大分类细分追踪清单（Watchlist）

### 01. AI Agent 前端设计 Skills 生态

- [ ] 【新标准演进】追踪 agentskills.io 规范升级、skills-lock.json 供应链安全校验与跨 IDE（Claude Code / Cursor / Codex / Gemini CLI / Antigravity）的原生兼容矩阵。
- [ ] 【视觉自检闭环】持续跟进结合 Playwright / Chrome DevTools MCP / agent-browser 的多模态视觉回归与自动修复型前端 Skills（Vision-in-the-Loop UI Audits）。
- [ ] 【设计系统同步】关注 Figma Variables、Tokens Studio 与代码端 DESIGN.md / Tailwind v4 CSS Tokens 双向同步的官方及社区 MCP Skills。
- [ ] 【反 AI Slop 细分】扩充面向 B 端复杂工作台、数据可视化大屏、移动端原生交互（iOS HIG / Material 3）及中文排版审美的垂直反套路 Skills。
- [ ] 【动效与 WebGL】追踪面向 Motion/Framer Motion、GSAP、View Transitions API 与 React Three Fiber 的高阶交互与物理动效 Skills。
- [ ] 【评估基准】建立前端设计 Skills 的客观评测维度（审美辨识度、WCAG 2.2 合规率、Core Web Vitals 达标率、Token 占用开销），追踪社区 Benchmark 仓库。
- [ ] 【定时巡检关键词】定期检索 GitHub 与 skills.sh 榜单关键词："SKILL.md frontend", "npx skills add", "no-ai-slop", "DESIGN.md skill", "ui-skills", "figma mcp skill"。

### 02. 设计系统与 Design Tokens

- [ ] 跟踪 W3C DTCG 规范 2026+ 迭代：重点关注 Multi-theme Resolver 模块深化、Design Tools 原生导入导出兼容性（Figma / Penpot / Sketch）以及 Typography/Motion 复合 Token 扩展。
- [ ] 追踪 AI Agent 与设计系统融合趋势：重点收录 Figma MCP Server + Code Connect 协同工作流、面向 LLM 的 Design System llms.txt / Token Schema 规范与自动合规审计工具。
- [ ] 关注宽色域与感知对比度标准演进：持续追踪 OKLCH、Display P3 与 APCA（WCAG 3 候选算法）在主流 Token 生成器及浏览器原生 `color-mix()` / `light-dark()` 中的落地实践。
- [ ] 监测企业级设计系统向 Web Components 与零运行时 CSS 的收敛：重点关注 Shopify Polaris、Adobe Spectrum 2、IBM Carbon Web Components 与 Ant Design v6 `zeroRuntime` 演进。
- [ ] 补齐跨端交互新范式的 Web 适配方案：跟踪 Google Material 3 Expressive 动态形状/物理弹簧动效与 Apple Liquid Glass 材质规范在 Web CSS/WebGL 中的标准化转译资源。
- [ ] 扩充国内与垂直领域高潜力子类目：计划补充 Tencent TDesign、Element Plus、Vant、shadcn/ui 风格 Token 主题生态（如 Tailwind CSS v4 `@theme` 结合 DTCG）等精选条目。
- [ ] 建立 DesignOps 治理与度量指标巡检清单：定期检索 Token 覆盖率扫描器、样式漂移（Style Drift）CI 门禁、自动化视觉回归与多品牌主题回归测试工具。

### 03. 现代 UI 组件库与无头原语

- [ ] 持续追踪 Base UI (mui/base-ui) v1.x/v2 演进与 shadcn/ui 双原语 (Base UI vs Radix UI) 生态分化及迁移工具链
- [ ] 跟踪浏览器原生 Web 平台原语 (Popover API、CSS Anchor Positioning、@starting-style、Customizable Select) 对无头 JS 运行时体积的替代进展
- [ ] 监测主流组件库 AI-Ready 与 MCP Server 生态 (shadcn MCP、HeroUI MCP、Mantine Agent Skills 等) 的标准化落地
- [ ] 巡检高审美 Registry 新锐组件库 (如 Motion Primitives、Animate UI、21st.dev 聚合生态、Skiper UI、Kokonut UI) 的开源化与许可变动
- [ ] 追踪 Vue 3 无头底座 Reka UI (unovue/reka-ui) 与 Svelte 5 Runes 原语 (Bits UI / Melt UI Next) 的跨版本兼容性与性能基准
- [ ] 关注 React 19.2+ 新特性 (Activity、View Transitions API) 在 Mantine、React Aria 与动效组件库中的生产级融合
- [ ] 定时巡检关键检索词：base-ui shadcn default、react-aria spectrum 2、tailwind v4 component library、ui registry mcp server

### 04. 现代 CSS、Tailwind、排版与色彩系统

- [ ] [前沿规范追踪] 持续跟进 W3C CSS Color Level 5（relative color syntax、color-mix()、light-dark()、contrast-color()）在主流浏览器 Baseline 的全量落地情况。
- [ ] [核心引擎演进] 追踪 Tailwind CSS v4.2+ 迭代、UnoCSS presetWind4 与 StyleX unplugin 的生态兼容与构建性能基准对比。
- [ ] [待补充子类目] 补充现代原生 CSS 布局与交互新原语专题（Anchor Positioning、@scope、Scroll-driven Animations、View Transitions、Subgrid）。
- [ ] [对比度标准升级] 跟进 WCAG 3 与 APCA（Advanced Perceptual Contrast Algorithm）算法标准化进展，及自动化 Lint/CI 对比度门禁工具。
- [ ] [字体与排版自动化] 追踪可变字体（Variable Fonts）中文字体子集化（CN Font Split）与 CSS text-box-trim / text-wrap: pretty 的跨端排版实践。
- [ ] [主题生态巡检] 定时巡检 shadcn/ui Registry 与 Tweakcn 社区主题格式规范演进，以及 Design Tokens Format Module（DTCG）与 CSS @theme 的双向同步工具链。
- [ ] [色彩计算引擎扩展] 待补充程序化色彩工程库专题对比（Color.js、Culori、Adobe Leonardo），服务多品牌白标与动态主题换肤场景。

### 05. Web 动效、微交互、手势与页面转场

- [ ] 【CSS 原生演进】持续追踪 CSS Scroll-Driven Animations（`animation-timeline: scroll()/view()`）跨浏览器 Baseline 达标情况与 Polyfill 退出节点，巡检关键词：`scroll-driven-animations`、`CSS animation-timeline baseline`。
- [ ] 【跨文档转场】跟进 View Transitions Level 2（MPA `@view-transition`、局部 Scoped View Transitions、Nested View Transition Groups）及 Next.js / Astro / React `<ViewTransition>` 的生产级路由集成模式。
- [ ] 【拖拽引擎代际切换】重点追踪 `dnd-kit` 新一代跨框架架构（`@dnd-kit/react`）与 `atlassian/pragmatic-drag-and-drop` 在超大虚拟列表、树形嵌套与移动端触控场景的性能基准对比。
- [ ] 【动效组件库与无头原语】预留槽位持续收录新一代设计工程微交互组件套件（如 Animate UI、Magic UI 精选交互原语），以及 Base UI / Radix 对原生抽屉、Toast 与弹层手势的整合进展。
- [ ] 【AI 动效开发与 MCP 工具链】追踪 `npx motion-ai`、Easing Wizard MCP Server 等面向 AI 编程助手的动效参数调优、缓动审计与可中断动画代码生成能力。
- [ ] 【实时图形与 WebGPU 动效】跟进 Anime.js v5、Rive Data Binding / WebGL2 渲染器以及 React Three Fiber 与手势/弹簧库在 WebGPU 时代的融合实践。

### 06. 3D、WebGL、WebGPU 与创意 Shader 编程

- [ ] 【WebGPU 跨端普及与 WGSL/TSL 生态成熟度】持续追踪 Three.js WebGPURenderer + TSL 节点图、@react-three/tsl、TresJS/Threlte WebGPU 入口在 Safari/移动端上的生产稳定性与 Compute Shader 实战案例。
- [ ] 【3D Gaussian Splatting 与神经渲染 Web 化】重点跟踪 Spark (World Labs)、PlayCanvas SuperSplat、Babylon.js Splat Streaming 等方案在流式 LoD、动态形变及压缩格式 (.spz / .sog / .rad) 上的行业收敛。
- [ ] 【类型安全 GPU 编程与浏览器端物理/AI 算子】追踪 TypeGPU (@typegpu/kit) 与 WebGPU Compute 在浏览器端粒子物理、流体仿真及端侧 AI 推理融合场景的新一代工具链。
- [ ] 【AI 驱动与 MCP 化的可视化 WebGL 创作平台】关注 Unicorn Studio、Spline 等平台将自然语言生成、2.5D 自动深度图重光照及 MCP Agent 协议接入前端设计-开发工作流的新范式。
- [ ] 【WebXR、空间计算与轻量 UI Shader 组件】留空追踪 VisionOS / WebXR 空间交互框架、React 19 并发渲染下的 3D 离屏 Canvas (OffscreenCanvas) 优化，以及零依赖微体积质感 Shader 组件库的新星项目。
- [ ] 【定期巡检关键词与数据源】定时巡检 GitHub Topics (webgpu, threejs, tsl, glsl, wgsl, gaussian-splatting, r3f)、Poimandres (pmndrs) 组织新仓库、Three.js/Babylon.js 月度发版日志与 SIGGRAPH Web 图形专题。

### 07. 数据可视化、图表与无限画布引擎

- [ ] WebGPU 全面普及与计算着色器下沉：持续追踪 deck.gl v10、luma.gl 与 AntV G 在百万级点云、轨迹流及 GPU 力导向布局上的生产落地。
- [ ] AI Agent 与画布的双向协议融合：重点跟踪 tldraw SDK v5 的 MCP 协议集成、Excalidraw 对话式 Text-to-Diagram 闭环以及 Mermaid 到 XYFlow/白板的自动转译管线。
- [ ] 无浏览器服务端出图引擎演进：跟进 Mermaid 下一代无头快速 SVG 内核实验分支、D2 排版引擎迭代及 Node.js/Edge SSR 图表静态化方案。
- [ ] 无限画布开源协议与 MIT 替代阵营：持续监控 tldraw 商业授权边界变化，以及 quickdrawjs/quickdraw、maxGraph/maxGraph、dgmjs/dgmjs 等开源替代引擎的成熟度。
- [ ] 极端性能与细分垂直赛道补位：待补充超轻量高频时序监控引擎（leeoniya/uPlot）与百万节点 WebGL 网络分析库（jacomyal/sigma.js、Cosmograph）的横向 Benchmark。
- [ ] 现代设计系统与无障碍合规（A11y）：追踪 Tailwind CSS v4 语义变量图表、Display P3/oklch 广色域渲染（Observable Plot）及图表键盘导航与屏幕阅读器规范。
- [ ] 定期巡检检索关键词：WebGPU visualization、infinite canvas SDK MIT、MCP canvas agent、React 19 charts、Diagram as Code ELK。

### 08. Figma 协作、Design-to-Code 与 AI UI 生成

- [ ] 追踪 Figma MCP 双向写画布（Code-to-Figma）与 Figma Make 生产级代码回流能力的演进与限流策略变化
- [ ] 持续监测 Storybook MCP (@storybook/addon-mcp) 与组件库 Agent Skills 标准化生态，关注多框架支持进度
- [ ] 跟进 Penpot MCP、Onlook、Google Stitch 等 AI 原生画布工具在 Design Tokens (W3C DTCG 规范) 互通上的成熟度
- [ ] 评估多轮视觉自检闭环（Playwright 截图比对 + VLM 自动打磨，如 UI2Code^N 范式）在前端 Agent 中的工程落地成本
- [ ] 补充追踪浏览器内 Agent 视觉批注与定位工具新赛道（如 React Grab、Stagewise 及同类 DOM/Fiber 源码上下文注入插件）
- [ ] 定期巡检关键词："Figma MCP"、"Design2Code benchmark"、"Storybook MCP"、"AI visual editor"、"code-to-design"、"vibe design"
- [ ] 待扩展子类目：移动端（React Native / Flutter / SwiftUI）高保真 Design-to-Code 工具链与跨端设计 Token 自动同步方案

### 09. 无障碍 (a11y)、UX 法则与界面设计审计

- [ ] 持续追踪 W3C WCAG 3.0 (Working Draft) 评分模型演进及 APCA 感知对比度算法在浏览器 DevTools 与设计工具中的标准化落地进展
- [ ] 跟进 2025-2026 欧洲无障碍法案 (EAA) 与全球无障碍监管合规动态，补充跨区域合规检查清单与 VPAT/ACR 自动化报告工具
- [ ] 扩充 AI Agent 驱动的视觉与 UX 启发式自动审查评测基准 (Benchmark) 及基于 Chrome DevTools MCP / Playwright MCP 的自动修复闭环案例
- [ ] 关注 CSS Color Module Level 5 (`contrast-color()`)、`prefers-contrast`、`prefers-reduced-transparency` 与 Open UI / 原生 Popover API 对传统 ARIA 复杂模式的简化替代
- [ ] 补充面向多模态、低视力放大 (400% Reflow)、认知无障碍 (COGA) 及深色模式 Design Tokens 级自动对比度门禁的开源工具
- [ ] 定时巡检主流组件无障碍原语库 (React Aria / Radix UI / Ark UI / Base UI) 与 `axe-core`、`@storybook/addon-vitest` 对 WCAG 2.2+ 新规则的兼容更新
- [ ] 新增移动端 Web 与混合应用触控目标尺寸、手势替代方案及移动屏幕阅读器 (TalkBack / VoiceOver iOS) 自动化审计子类目

### 10. 前端性能、Core Web Vitals 与视觉回归测试

- [ ] 【持续追踪】VoidZero 统一前端工具链（Vite 8+ / Rolldown / Oxc / oxfmt / Vitest）在大型 Monorepo 的生产迁移基准与插件兼容度。
- [ ] 【持续追踪】Biome 2.x 内置轻量级类型推断引擎的规则覆盖率，以及与 typescript-eslint、oxlint-tsgolint 的类型感知检查性能对比。
- [ ] 【前沿槽位】Agentic Performance Debugging：持续收录基于 Chrome DevTools MCP、Unlighthouse MCP 与 Agent Skills 的自动化性能溯源及 PR 自动修复工作流。
- [ ] 【标准演进】浏览器新性能 API 落地实践：Long Animation Frames (LoAF) 脚本归因、scheduler.yield() 切分长任务、Speculation Rules 零延迟导航与 View Transitions 渲染开销评测。
- [ ] 【生态变局】Lost Pixel 归档（2026-04 团队加入 Figma）后的视觉回归替代格局，重点追踪 Argos CI、Vitest 原生 toMatchScreenshot 与 Figma 原生设计-代码一致性检测动向。
- [ ] 【待补子类目】真实用户监控（RUM）开源方案与 Web 性能剖析工具补充槽位（如 Sitespeed.io、WebPageTest、Sentry Performance、OpenTelemetry Browser SDK、Statoscope）。
- [ ] 【巡检关键词】定期检索关键词："Core Web Vitals INP LoAF"、"chrome-devtools-mcp"、"vitest toMatchScreenshot"、"rolldown vite"、"oxlint oxfmt"、"react-scan"、"visual regression AI"。

### 11. 移动端 Web/PWA 与跨端原生 UI 设计

- [ ] 追踪 @expo/ui 与 React Native New Architecture 演进：重点跟进 SwiftUI Liquid Glass 与 Jetpack Compose Material 3 Expressive 原生控件覆盖度及桥接性能。
- [ ] 巡检 Tailwind CSS v4 跨端样式引擎格局：持续对比 NativeWind 新版与 Uniwind / Unistyles 在构建速度、CSS 变量响应与动态主题切换上的基准表现。
- [ ] 跟进 Lynx (lynx-family) 与 ReactLynx 开源生态：关注 @lynx-js/lynx-ui 无头组件、社区插件及在 iOS/Android/HarmonyOS 多端落地的生产案例。
- [ ] 补充高性能虚拟列表专项评测：定期更新 Shopify FlashList v2（免估算高度）与 Legend List 在复杂聊天流、瀑布流与低端安卓机上的帧率对比。
- [ ] 追踪 PWA 离线工程化与移动端 Web 原生能力：持续收录 Serwist、vite-plugin-pwa 以及 View Transitions API、iOS Safari Push/Badging API 的最新兼容性实践。
- [ ] 扩展 Tauri v2 桌面与移动原生感 UI 子类目：追踪 tauri-apps/plugins-workspace 移动端能力成熟度，以及 macOS Vibrancy/Windows Mica 原生窗口视觉与菜单栏模板。
- [ ] 定时巡检关键词：Expo SDK 55+、Reanimated 4 CSS Animations、HeroUI Native、React Native Reusables、Lynx UI、Tauri v2 mobile、PWA iOS capabilities。

### 12. 开源图标、插画素材与顶级设计灵感库

- [ ] 【留空槽位】多框架动态图标生态扩张：持续追踪 heroicons-animated、phosphor-animated 及纯 CSS/WAAPI 零依赖微交互图标方案。
- [ ] 【留空槽位】AI 原生设计规范与 MCP 资产接入：关注 DESIGN.md 生态演进以及支持 MCP（Model Context Protocol）直连检索 SVG/品牌 Logo 的工具链（如 svgl / Hugeicons MCP）。
- [ ] 【留空槽位】微交互与 60fps 动效灵感细分库：待补充收录 Design Spells、60fps.design、Layers.to 等专注交互细节与动效拆解的新锐灵感站。
- [ ] 【留空槽位】轻量开源 3D 图标与低多边形/毛玻璃视觉素材：追踪支持 WebGPU/Spline/Rive 交互式矢量动效的免版权资产库。
- [ ] 【留空槽位】品牌 Logo 商标合规与自动巡检：定时巡检 Simple Icons 与 svgl 因品牌更名/商标维权导致的下架变更，防范生产构建断链。
- [ ] 【留空槽位】Tailwind CSS v4 纯 CSS Mask 图标与零 JS 方案：跟进 Iconify Tailwind 插件与 unplugin-icons 在 Rolldown / Vite 下一代构建器中的性能实践。
- [ ] 【定时巡检关键词】GitHub Trending 检索 `animated icons shadcn`、`design.md`、`iconify`、`svg logo api`、`open-source illustrations`。
