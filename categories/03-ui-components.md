# 03. 现代 UI 组件库与无头原语

[← 返回主索引](../README.md) · [📋 全量扁平索引](../INDEX.md) · [🌐 在线可视化门户](https://rosenfff.github.io/awesome-frontend-design-skills/#cat=ui-components) · [📥 待补充留空区](../BACKLOG.md)

> 全面梳理 2025–2026 年现代前端 UI 组件库与无头原语生态全景，涵盖 React、Vue 3、Svelte 5 及框架无关的 22 个标杆项目。核心呈现三大范式演进：底层无头原语由 Radix UI 单核演进为 Base UI、React Aria、Ark UI、Reka UI 与 Bits UI 多极格局（shadcn/ui 已于 2026 年将 Base UI 设为默认底座）；分发模式全面转向源码所有权、开放 Registry 与 MCP AI 协同；视觉层形成全功能企业库、Tailwind v4 零运行时 CSS 库与高审美动效组件集三足鼎立的工程选型体系。

**本专题统计**：收录 **22** 条精选资源 ｜ GitHub 累计 **409,202** Stars ｜ 预留追踪槽位 **7** 个

## 🧭 专题深度综述与选型指南

## 核心全景概览

2025–2026 年，现代前端 UI 工程彻底完成从“单体黑盒组件库”向**“四层分治架构”**的范式迁移：底层无头原语负责 WAI-ARIA、焦点管理与状态机；中层借助 `shadcn/ui` 确立的**代码所有权与开放 Registry 协议**完成样式装配；全功能框架通过架构重写回归零运行时与高性能；顶层则涌现出大量设计工程向的微交互与动效组件集。

本周期最具标志性的三大拐点包括：其一，**Base UI (MUI)** 发布 v1 稳定版并于 2026 年 7 月正式取代 Radix UI 成为 `shadcn/ui` 默认底层原语，原 Origin UI 亦被 Cal.com 收购演进为基于 Base UI 的 **coss ui**；其二，**Tailwind CSS v4** 推动生态全面瘦身，**DaisyUI v5** 实现零依赖与 CSS 体积骤降，**HeroUI v3** 弃用 Framer Motion 转向 React Aria + 纯 CSS 动效，**Chakra UI v3** 迁移至 Ark UI 状态机，**Mantine v9** 引入原生排班套件并适配 React 19.2+；其三，非 React 生态无头底座成熟（Vue 3 的 **Reka UI / shadcn-vue**、Svelte 5 Runes 的 **Bits UI**），且 **MCP Server / Agent Skills** 已成为头部组件库赋能 AI 编程的新标配。

## 主流路线选型对比

| 技术路线 | 代表项目 | 底层原语 / 样式方案 | 最佳适用场景 | 核心权衡 |
| :--- | :--- | :--- | :--- | :--- |
| **源码所有权 + Registry** | shadcn/ui、coss ui、shadcn-vue | Base UI / Radix / Reka UI + Tailwind CSS | 追求品牌独特性、AI 辅助开发、需深度改写源码的现代 SaaS | 掌控力满格，但组件升级需自行合并源码 |
| **纯无头原语自建** | Base UI、React Aria、Ark UI、Bits UI、Ariakit | 零预设样式 / 强状态机与 WAI-ARIA | 中大型企业设计系统、跨框架统一交互基座 | 初期视觉搭建成本高，长期资产复用率最高 |
| **全功能现代框架** | Mantine、HeroUI、Chakra UI、Naive UI、Element Plus | 内置完整主题与复杂业务套件 | 复杂中后台、表单/表格/排班密集型应用、快速交付 | 研发极速，但深度突破默认设计语言存在阻力 |
| **纯 CSS 零运行时** | DaisyUI v5 | Tailwind CSS v4 + 原生 CSS 变量 / `oklch` | 内容站、多框架混编、HTMX/Astro 与极致性能项目 | 零 JS 开销，复杂浮层与无障碍逻辑需自行补齐 |
| **高审美动效扩展** | Magic UI、Aceternity、React Bits、Kokonut、Cult、Skiper | Tailwind CSS + Motion / WebGL Shaders | 官网落地页、AI 产品首屏、创意展示与品牌差异化 | 极易提升惊艳度，过度堆叠会拖累 LCP/INP |

## 最佳实践与避坑提示

1. **同一应用严禁混用多套弹层无头原语**：同时混用 Radix、Base UI 与 React Aria 的 Dialog/Popover 极易引发 Portal 层级、Focus Trap 焦点抢夺与滚轮锁定冲突，应全站锁定单一核心原语。
2. **明确区分“业务底座”与“营销动效层”**：将 `shadcn/ui`、`coss ui` 或 `Mantine` 用于核心交互，仅在 Hero 区与关键转化节点克制引入 `React Bits` / `Magic UI`，并务必尊重 `prefers-reduced-motion`。
3. **破除“AI 模板脸”**：通过调整圆角梯度、`oklch` 语义色板、字体排版比例及私有 Registry 封装，避免直接裸用默认黑白样式造成视觉同质化。
4. **善用官方 MCP 与 Registry 协作**：优先选用提供标准 `registry.json` 或官方 MCP Server 的组件体系，能显著降低 AI 生成过时 API 或幻觉属性的概率。

## ⚡ 实操落地路线

1. 依据团队技术栈（React / Vue 3 / Svelte 5）与项目属性（SaaS 定制 / 企业后台 / 营销落地页）锁定唯一核心路线
2. 确定底层无头原语底座（React 新项目优先评估 Base UI 或 React Aria，Vue 3 选 Reka UI，Svelte 5 选 Bits UI）避免混用多套浮层原语
3. 通过官方 CLI 初始化样式令牌与组件骨架（如 npx shadcn@latest init、@coss/style 或 npx shadcn-vue@latest init），统一定义 oklch 色板与间距变量
4. 按需通过 Registry 引入高频业务组件，仅在首屏或关键微交互处克制叠加 Magic UI / React Bits / Kokonut UI 等动效片段
5. 接入对应组件库官方 MCP Server 或构建团队私有 Registry，统一代码规范与 AI 协作上下文，并完成键盘无障碍与 Core Web Vitals 验真

## 🗺️ 领域生态图谱

```mermaid
flowchart LR
  Need["业务与交互诉求"] --> L1["1. 无头原语层"]
  L1 --> R1["React: Base UI / Radix / React Aria"]
  L1 --> R2["跨框架与多端: Ark UI / Reka UI / Bits UI"]
  Need --> L2["2. 源码所有权与 Registry"]
  L2 --> S1["shadcn/ui / coss ui / shadcn-vue"]
  Need --> L3["3. 全功能开箱框架"]
  L3 --> F1["React: Mantine / HeroUI / Chakra UI"]
  L3 --> F2["纯 CSS 与 Vue 3: DaisyUI / Naive UI / Element Plus"]
  Need --> L4["4. 高审美动效扩展"]
  L4 --> M1["Magic UI / Aceternity / React Bits / Kokonut / Cult / Skiper"]
  R1 --> S1
  R2 --> S1
  S1 --> M1
```

## 📚 精选索引表（共 22 条）

| # | 名称与链接 | 子分类 | 类型 | 推荐度 | Stars / 更新 | 核心简介与亮点 | 快速上手 / 安装 |
| :-: | :--- | :--- | :--- | :-: | :--- | :--- | :--- |
| 1 | [**Mantine**](https://mantine.dev) ([GitHub](https://github.com/mantinedev/mantine)) | 全功能现代 React 组件库 | `Framework` | 必看核心 | ⭐ 32.2k<br><sub>2026-12-28</sub> | 面向中后台与复杂生产力应用的 TypeScript-first 全功能 React UI 框架，涵盖表单、日期、图表、富文本、通知与排班日历等开箱即用套件，开发效率极高。<br><sub>💡 2026 年 3 月发布 v9，内置 200+ 组件与 Hooks，重磅新增原生 @mantine/schedule 日历排班套件（支持日/周/月/年拖拽），提供实验性 MCP Serve…</sub> | `npm install @mantine/core @mantine/hooks` |
| 2 | [**Radix UI Primitives**](https://www.radix-ui.com/primitives) ([GitHub](https://github.com/radix-ui/primitives)) | 无头组件原语 (React) | `Framework` | 必看核心 | ⭐ 19.9k<br><sub>2026-12-28</sub> | React 生态最具里程碑意义的无样式、开箱即用无障碍原语库，涵盖 Dialog、Popover、Dropdown Menu、Tabs 等高频交互组件，适合构建高定制设计系统。<br><sub>💡 以严谨的 WAI-ARIA 行为、细粒度按包发布和 asChild Slot 组合模式奠定现代 React 无头原语范式；虽在 shadcn/ui 新项目中让出默认位置，但仍作为稳健基石支…</sub> | `npm install radix-ui 或按需安装 npm install @radix-ui/react-dialog` |
| 3 | [**React Aria & React Spectrum**](https://react-aria.adobe.com) ([GitHub](https://github.com/adobe/react-spectrum)) | 无头组件原语 (React) | `Framework` | 必看核心 | ⭐ 16.2k<br><sub>2026-12-28</sub> | Adobe 开源的企业级无障碍 UI 原语与设计系统单仓，覆盖极其复杂的表格、日期选择器、树视图与焦点管理场景，代表 WAI-ARIA 工程实现的最高标准。<br><sub>💡 业界公认最严格的跨设备交互（鼠标/键盘/触屏/屏幕阅读器）与国际化日期/数字/日历支持，提供底层 Hooks (react-aria) 与无样式组件 (react-aria-compone…</sub> | `npm install react-aria-components（或按需引入 react-aria 与 react-stately）` |
| 4 | [**Base UI (MUI)**](https://base-ui.com) ([GitHub](https://github.com/mui/base-ui)) | 无头组件原语 (React) | `Framework` | 必看核心 | ⭐ 11.8k<br><sub>2026-12-29</sub> | 由 Material UI、早期 Radix UI 与 Floating UI 核心成员联手打造的新一代 React 无样式无障碍组件原语库，补齐了复杂表单与浮层组件的原生短板。<br><sub>💡 2025 年 12 月发布 v1.0 稳定版并迁至 @base-ui/react，2026 年迭代至 v1.10+ 且周下载量突破 600 万；原生内置 Combobox、Autocomp…</sub> | `npm install @base-ui/react` |
| 5 | [**coss ui (原 Origin UI)**](https://coss.com/ui) ([GitHub](https://github.com/cosscom/ui)) | 代码所有权与 Registry 范式 | `Design System` | 必看核心 | ⭐ 11.4k<br><sub>2026-12-04</sub> | Cal.com 开源的新一代复制粘贴式 React 设计系统与细粒度组件块集合，延续 Origin UI 极高视觉精细度，专注现代 SaaS 与 AI 应用界面工程。<br><sub>💡 由广受欢迎的 Origin UI 被 Cal.com 收购后演进而来，全面转向 Base UI + Tailwind CSS 底座，内置数百个高完成度“Particles”组件块（含表单、…</sub> | `pnpm dlx shadcn@latest init @coss/style 或 pnpm dlx shadcn@latest add…` |
| 6 | [**shadcn-vue**](https://www.shadcn-vue.com) ([GitHub](https://github.com/unovue/shadcn-vue)) | Vue 3 生态组件库与无头体系 | `Design System` | 必看核心 | ⭐ 10.9k<br><sub>2026-12-16</sub> | Vue 3 生态最具影响力的代码所有权式 UI 组件体系，将 shadcn/ui 的极简审美、Tailwind CSS 定制自由度与 Reka UI 无障碍原语完整引入 Vue 与 Nuxt 工程。<br><sub>💡 底层由 UnoVue 同源的 Vue 3 旗舰无头原语 Reka UI (unovue/reka-ui，原 Radix Vue) 驱动，深度适配 Vue 3 与 Nuxt，提供完整的复制粘…</sub> | `npx shadcn-vue@latest init && npx shadcn-vue@latest add button` |
| 7 | [**React Bits**](https://reactbits.dev) ([GitHub](https://github.com/DavidHDev/react-bits)) | 高审美动效与设计工程组件集 | `GitHub Repo` | 强烈推荐 | ⭐ 55.3k<br><sub>2026-12-26</sub> | 主打高创意视觉动效、文字动画与可交互着色器背景的开源 React 组件库，以极低的接入成本大幅提升前端界面的质感与记忆点。<br><sub>💡 2025–2026 爆火的开源动画组件合集，覆盖创意排版文字动效、WebGL/Shader 交互背景（如 Aurora、Iridescence、Particles）与弹性微交互，每个组件均…</sub> | `官网直接复制多变体代码，或使用 npx shadcn@latest add / jsrepo CLI 按需拉取组件` |
| 8 | [**DaisyUI**](https://daisyui.com) ([GitHub](https://github.com/saadeghi/daisyui)) | 全功能现代 React 组件库 | `Framework` | 强烈推荐 | ⭐ 43.3k<br><sub>2026-12-10</sub> | 基于 Tailwind CSS 的纯 CSS 语义化类名组件库，零 JS 运行时依赖且完全框架无关（支持 React、Vue、Svelte、Astro、HTMX），以极低心智负担提供多套内置主题。<br><sub>💡 2025 年发布的 v5 针对 Tailwind CSS v4 彻底重写，零第三方依赖，包体积缩减 61%、编译 CSS 缩减 75%，全面采用原生 CSS 变量、CSS Nesting…</sub> | `npm install -D daisyui@latest 并在主样式文件中添加 @plugin "daisyui";` |
| 9 | [**Chakra UI**](https://chakra-ui.com) ([GitHub](https://github.com/chakra-ui/chakra-ui)) | 全功能现代 React 组件库 | `Framework` | 强烈推荐 | ⭐ 40.8k<br><sub>2026-12-29</sub> | 模块化的现代 React 组件库，以简洁的属性式样式 API、完善的设计令牌（Design Tokens）与深色模式支持著称，v3 完成了向现代无头底层与高性能样式体系的代际跃迁。<br><sub>💡 v3 彻底重构架构并持续迭代至 v3.38+，底层迁至 Ark UI / Zag.js 无头状态机，新增 Overlay Manager、Marquee 与自动化 codemods，引入…</sub> | `npm install @chakra-ui/react 并通过 npx @chakra-ui/cli snippet add 按需生成组…` |
| 10 | [**HeroUI (原 NextUI)**](https://www.heroui.com) ([GitHub](https://github.com/heroui-inc/heroui)) | 全功能现代 React 组件库 | `Design System` | 强烈推荐 | ⭐ 31.5k<br><sub>2026-12-28</sub> | 兼具极高默认审美与严谨无障碍体验的现代 React 组件库，v3 实现零动画运行时开销与 Tailwind v4 深度融合，同时覆盖 Web 与 React Native 跨端研发。<br><sub>💡 由 NextUI 正式更名；2026 年 3 月发布彻底重写的 v3，移除 Framer Motion 运行时依赖，转向 Tailwind CSS v4 + React Aria + 纯…</sub> | `npm install @heroui/react（移动端另有 HeroUI Native）` |
| 11 | [**Headless UI**](https://headlessui.com) ([GitHub](https://github.com/tailwindlabs/headlessui)) | 无头组件原语 (React) | `Framework` | 强烈推荐 | ⭐ 28.9k<br><sub>2026-04-13</sub> | Tailwind Labs 官方维护的无样式无障碍组件库，专注与 Tailwind CSS 无缝配合，提供 Dialog、Combobox、Listbox、Popover 等核心组件，同时支持 React 与 Vue。<br><sub>💡 v2 引入内置锚点定位（集成 Floating UI）、Field/Label/Description 表单无障碍联动及原生数据属性驱动 CSS 过渡，API 精简直观、学习曲线极低。</sub> | `npm install @headlessui/react 或 npm install @headlessui/vue` |
| 12 | [**Element Plus**](https://element-plus.org) ([GitHub](https://github.com/element-plus/element-plus)) | Vue 3 生态组件库与无头体系 | `Framework` | 强烈推荐 | ⭐ 27.9k<br><sub>2026-12-28</sub> | Element UI 的官方 Vue 3 继任者，由社区长期维护的企业级桌面端组件库，主打极高的业务覆盖率、成熟规范与超大规模团队协作稳定性。<br><sub>💡 具备最完备的企业级数据表格、复杂表单校验、树形控件与 60+ 国际化语言包，生态插件、后台模板与中文排障资源最丰富，是大型政企与长期维护后台项目的稳妥之选。</sub> | `npm install element-plus（生产环境推荐配合 unplugin-vue-components 自动按需引入）` |
| 13 | [**Magic UI**](https://magicui.design) ([GitHub](https://github.com/magicuidesign/magicui)) | 高审美动效与设计工程组件集 | `Design System` | 强烈推荐 | ⭐ 24.6k<br><sub>2026-12-28</sub> | 面向设计工程师的开源 React 动效组件库，基于 TypeScript、Tailwind CSS 与 Motion 构建，是打造现代科技产品官网与交互展示页的头部组件集。<br><sub>💡 专注高转化 SaaS 落地页与营销视觉焦点，提供 Animated Beam、Bento Grid、Border Beam、Marquee、Globe 等 150+ 动效组件，深度兼容 s…</sub> | `通过 shadcn Registry CLI 按需添加，如 npx shadcn@latest add "https://magicui.…` |
| 14 | [**Naive UI**](https://www.naiveui.com) ([GitHub](https://github.com/tusen-ai/naive-ui)) | Vue 3 生态组件库与无头体系 | `Framework` | 强烈推荐 | ⭐ 18.7k<br><sub>2026-11-14</sub> | 面向 Vue 3 的高性能、TypeScript 原生组件库，提供 90+ 完整组件与高度可编程的主题定制引擎，兼顾现代轻盈审美与复杂业务场景开发效率。<br><sub>💡 全量 TypeScript 编写且类型推导极佳；独创 JS-in-CSS 主题配置与零外部 CSS 文件导入机制，内建虚拟滚动数据表、树形选择与高密度主题覆盖，在中文 Vue 3 开发者社…</sub> | `npm install naive-ui（组件开箱即用，支持 Tree-shaking 按需引入）` |
| 15 | [**Liquid Glass React**](https://github.com/rdev/liquid-glass-react) | Apple 液态玻璃质感组件 | `GitHub Repo` | 强烈推荐 | ⭐ 7.09k<br><sub>2025-06-13</sub> | 复刻 Apple Liquid Glass（液态玻璃）光学折射与边缘弯曲质感的 React 组件库，支持动态透镜畸变、色散高光、模糊度与弹性交互参数调节。<br><sub>💡 透镜边缘自然弯折背景与文字，一行组件即可为卡片、导航栏与悬浮按钮赋予 Apple 级液态玻璃光学质感。</sub> | `npm install liquid-glass-react` |
| 16 | [**Ark UI**](https://ark-ui.com) ([GitHub](https://github.com/chakra-ui/ark)) | 跨框架与多端无头原语 | `Framework` | 强烈推荐 | ⭐ 5.52k<br><sub>2026-12-28</sub> | 由 Chakra 团队打造的跨框架无头 UI 组件库，基于有限状态机引擎 Zag.js 构建，适合多技术栈组织统一跨前端框架的交互规范与设计系统底座。<br><sub>💡 所有交互逻辑沉淀于框架无关的 Zag.js 有限状态机，确保 React、Vue、Solid、Svelte 间交互行为 100% 一致；直接作为 Chakra UI v3 与 Park U…</sub> | `npm install @ark-ui/react（多框架另有 @ark-ui/vue、@ark-ui/solid、@ark-ui/sve…` |
| 17 | [**Bits UI (Svelte 5 无头原语)**](https://www.bits-ui.com) ([GitHub](https://github.com/huntabyte/bits-ui)) | 跨框架与多端无头原语 | `Framework` | 强烈推荐 | ⭐ 3.73k<br><sub>2026-12-28</sub> | Svelte 5 生态主力无样式无障碍组件库，以声明式组件 API 提供完整键盘交互与 WAI-ARIA 支持，是构建现代 Svelte 设计系统的首选原语底座。<br><sub>💡 v1 面向 Svelte 5 彻底重写，全面采用 Runes ($state/$derived/$props) 与 child Snippet 组合语法，是 shadcn-svelte 底…</sub> | `npm install bits-ui` |
| 18 | [**Aceternity UI**](https://ui.aceternity.com) | 高审美动效与设计工程组件集 | `Platform` | 强烈推荐 | —<br><sub>2026 持续更新 (平台与 Regi…</sub> | 高视觉冲击力的 React 动效组件平台，专为追求差异化品牌视觉的落地页、AI 产品展示与作品集提供开箱即复制的交互特效与背景组件。<br><sub>💡 引领近年暗黑科技风与微交互审美风潮，以 3D Card、Spotlight、Tracing Beam、Floating Navbar 等强视觉表现力组件著称；组件以官方平台与 Regist…</sub> | `从官网按组件复制源码或使用 shadcn CLI Registry 安装，依赖 Tailwind CSS 与 Motion` |
| 19 | [**Kokonut UI**](https://kokonutui.com) ([GitHub](https://github.com/kokonut-labs/kokonutui)) | 高审美动效与设计工程组件集 | `GitHub Repo` | 前沿追踪 | ⭐ 2.55k<br><sub>2026-12-29</sub> | 开源极简主义 React 动效组件集，基于 Tailwind CSS、shadcn/ui 与 Motion，擅长在克制耐看的视觉语言下注入流畅的 AI 与 SaaS 交互细节。<br><sub>💡 聚焦当代 AI 应用与精致 SaaS 微交互，提供高质量 AI Prompt 输入框、动态状态按钮、流畅卡片切换与侧边栏组件，代码简洁无冗余，全面兼容 Tailwind CSS 与 sha…</sub> | `兼容 shadcn CLI Registry 安装或直接复制 React + Tailwind CSS + Motion 组件源码` |
| 20 | [**Skiper UI**](https://skiper-ui.com) | 高审美动效与设计工程组件集 | `Platform` | 前沿追踪 | —<br><sub>2025–2026 高关注度 (Reg…</sub> | 专注于前卫创意开发与高端落地页动效的 React 组件平台，融合 Tailwind CSS、Motion 与现代排版美学，主打流畅的滚动叙事与交互视觉细节。<br><sub>💡 凭借极高视觉完成度的滚动触发动画、暗黑极简卡片交互与创意导航在前端社区走红；核心以专有 Registry 平台模式分发，适合创意官网与品牌展示类项目参考或按需采购。</sub> | `通过官方平台浏览演示并借助 shadcn Registry CLI 或复制源码集成至 React / Next.js 项目` |
| 21 | [**Ariakit**](https://ariakit.com) ([GitHub](https://github.com/ariakit/ariakit)) | 无头组件原语 (React) | `Framework` | 进阶扩展 | ⭐ 8.69k<br><sub>2026-12-29</sub> | 前身为 Reakit，聚焦深度 WAI-ARIA 合规与细粒度底层组合能力的 React 无头原语工具包，适合需要极致定制键盘导航与复合控件行为的高阶团队。<br><sub>💡 以高度透明的组合式状态 Store 和底层 Composite 焦点引擎著称，在 Combobox、Command Palette、Menubar 与嵌套浮层等极端无障碍边界场景中可控性极…</sub> | `npm install @ariakit/react` |
| 22 | [**Cult UI**](https://www.cult-ui.com) ([GitHub](https://github.com/nolly-studio/cult-ui)) | 高审美动效与设计工程组件集 | `GitHub Repo` | 进阶扩展 | ⭐ 8.28k<br><sub>2026-10-29</sub> | 面向设计工程师的 shadcn 兼容开源组件集合，强调细腻的物理阻尼、纹理质感与克制微交互，帮助应用跳出默认模板的视觉同质化。<br><sub>💡 围绕设计工程品味打磨，涵盖 Dynamic Island 动态岛、Texture Button、Popover Form、3D 轮播与 AI Agent 交互区块，适合为 shadcn/u…</sub> | `基于 shadcn/ui 与 Motion 生态，通过 CLI Registry 或源码复制集成至 React / Next.js 项目` |

## 📥 未来更新留空区 & 重点追踪方向

以下槽位专门预留给后续迭代与每周定时巡检任务，欢迎通过 Issue 或 PR 补充归档：

- [ ] 持续追踪 Base UI (mui/base-ui) v1.x/v2 演进与 shadcn/ui 双原语 (Base UI vs Radix UI) 生态分化及迁移工具链
- [ ] 跟踪浏览器原生 Web 平台原语 (Popover API、CSS Anchor Positioning、@starting-style、Customizable Select) 对无头 JS 运行时体积的替代进展
- [ ] 监测主流组件库 AI-Ready 与 MCP Server 生态 (shadcn MCP、HeroUI MCP、Mantine Agent Skills 等) 的标准化落地
- [ ] 巡检高审美 Registry 新锐组件库 (如 Motion Primitives、Animate UI、21st.dev 聚合生态、Skiper UI、Kokonut UI) 的开源化与许可变动
- [ ] 追踪 Vue 3 无头底座 Reka UI (unovue/reka-ui) 与 Svelte 5 Runes 原语 (Bits UI / Melt UI Next) 的跨版本兼容性与性能基准
- [ ] 关注 React 19.2+ 新特性 (Activity、View Transitions API) 在 Mantine、React Aria 与动效组件库中的生产级融合
- [ ] 定时巡检关键检索词：base-ui shadcn default、react-aria spectrum 2、tailwind v4 component library、ui registry mcp server

### ✍️ 手动留空占位槽（可直接复制扩充）

| 名称 | 链接 | 子分类 | 类型 | 一句话亮点 | 状态 |
| :--- | :--- | :--- | :--- | :--- | :-: |
| `<!-- 待补充条目 1 -->` | `https://...` | — | — | — | 🟡 待录入 |
| `<!-- 待补充条目 2 -->` | `https://...` | — | — | — | 🟡 待录入 |
