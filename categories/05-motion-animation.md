# 05. Web 动效、微交互、手势与页面转场

[← 返回主索引](../README.md) · [📋 全量扁平索引](../INDEX.md) · [🌐 在线可视化门户](https://rosenfff.github.io/awesome-frontend-design-skills/#cat=motion-animation) · [📥 待补充留空区](../BACKLOG.md)

> 全面覆盖现代 Web 动效引擎、平滑滚动、手势拖拽、矢量交互状态机、高质感微交互原语、原生 View Transitions 页面转场以及缓动与弹簧曲线调试工具，助力设计工程师打造 60fps 丝滑且克制的界面体验。

**本专题统计**：收录 **24** 条精选资源 ｜ GitHub 累计 **353,186** Stars ｜ 预留追踪槽位 **6** 个

## 🧭 专题深度综述与选型指南

### 核心全景概览

2025–2026 年，Web 动效领域完成了从“堆砌重型 JS 动画库”向“**原生能力下沉 + 物理手势统一 + 设计工程微交互原语化**”的格局重构。平台层，**View Transitions API** 步入 Baseline 2025 并衍生出 React 19 `<ViewTransition>`，CSS `linear()` 让零 JS 物理弹簧曲线成为现实；引擎层，**Framer Motion** 正式升级为跨框架的 **Motion**，**GSAP** 在 Webflow 收购后全面免费开放所有高级插件，**Anime.js v4** 重写并打通 WebGPU/3D 管线；交互层，以 **Vaul**、**Sonner**、**cmdk**、**Motion Primitives** 和 **NumberFlow** 为代表的精雕原语，与 **Rive** 状态机、**dotLottie** 共同将产品质感拉升至原生应用水准。

### 主流方案选型对比

| 核心场景 | 首选方案 | 进阶 / 替代方案 | 关键优势与定位 |
| :--- | :--- | :--- | :--- |
| React / Vue 通用 UI 与布局 | **Motion** (`motion/react`) | AutoAnimate（极简列表） | WAAPI 混合加速、共享 `layoutId`、手势一体 |
| 复杂时间轴与滚动叙事 | **GSAP** + **Lenis** | Anime.js v4 | 全插件免费、精准时间轴编排与丝滑滚动同步 |
| 拖拽排序与复杂看板 | **dnd-kit** | Pragmatic drag and drop | 前者 React 无障碍生态强；后者仅 4.7kB、跨框架虚拟列表极快 |
| 自定义多点手势与物理惯性 | **@use-gesture** + **React Spring** | Motion 手势 + 弹簧 | 真正速度驱动、任意时刻可中断的物理动力学 |
| 矢量动画与交互角色 | **dotLottie Web** / **Rive** | Lottie Web（存量兼容） | dotLottie 体积更小性能更强；Rive 专注状态机实时交互 |
| 页面转场与共享元素 | **View Transitions API** | React `<ViewTransition>` | 浏览器原生合成层快照插值，几乎零 JS 包体积 |

### 最佳实践与避坑提示

1. **严守合成层属性**：高频动效只驱动 `transform`、`opacity` 与 `clip-path`，规避触发布局重排的 `width/height/top/left`；必要时借助 FLIP（Motion `layout` / GSAP `Flip`）转换几何变化。
2. **可中断性与节奏克制**：高频微交互控制在 `150ms–300ms`，优先选用 `ease-out`（如 `cubic-bezier(0.16, 1, 0.3, 1)`）或弹簧物理，确保用户连续点击与快速打断时无卡顿闪跳。
3. **强制尊重无障碍**：全局响应 `@media (prefers-reduced-motion: reduce)`，在 Motion 中使用 `<MotionConfig reducedMotion="user">`，将位移动效降级为柔和淡入淡出。
4. **避免过度劫持原生交互**：谨慎在信息密集型 SaaS 中开启全局平滑滚动；在移动端抽屉、轮播与拖拽区域显式配置 `touch-action` 以防滚动穿透。

## ⚡ 实操落地路线

1. 按场景分层选型：页面转场优先原生 View Transitions API，通用 UI 微交互选 Motion，复杂滚动叙事选 GSAP + Lenis，矢量状态机选 Rive 或 dotLottie。
2. 高频交互部件直接采用成熟无头原语（Sonner 通知、Vaul 抽屉、cmdk 命令面板、dnd-kit 或 Pragmatic DnD 拖拽），避免手写手势边界与无障碍焦点管理。
3. 借助 Easings.net、Cubic-Bezier.com 或 Easing Wizard 建立统一的全局动效 Token（时长档位、缓动与 CSS `linear()` 弹簧曲线），避免页面动效风格割裂。
4. 用 Chrome DevTools Performance 与 Rendering 面板核验合成层属性、滚动帧率稳定性及内存回收，确保长页面与多动画并发不掉帧。
5. 全局接入 `prefers-reduced-motion` 降级策略，并验证键盘焦点、屏幕阅读器播报与移动端 `touch-action` 手势冲突处理。

## 🗺️ 领域生态图谱

```mermaid
flowchart LR
    A["Web 动效与交互需求"] --> B{"核心场景决策"}
    B -->|"页面路由与共享元素"| C["View Transitions API / React ViewTransition"]
    B -->|"组件微交互与原语"| D["Motion / AutoAnimate / Sonner / Vaul / cmdk"]
    B -->|"时间轴与滚动叙事"| E["GSAP (全插件免费) + Lenis / Anime.js v4"]
    B -->|"拖拽排序与跟手手势"| F["dnd-kit / Pragmatic DnD / use-gesture + React Spring"]
    B -->|"矢量资产与交互状态机"| G["dotLottie Web / Rive Runtime"]
    C --> H["缓动与弹簧调优 (Easings.net / Cubic-Bezier / Easing Wizard)"]
    D --> H
    E --> H
    F --> H
    G --> H
    H --> I["生产验收 (GPU 合成层 + prefers-reduced-motion)"]
```

## 📚 精选索引表（共 24 条）

| # | 名称与链接 | 子分类 | 类型 | 推荐度 | Stars / 更新 | 核心简介与亮点 | 快速上手 / 安装 |
| :-: | :--- | :--- | :--- | :-: | :--- | :--- | :--- |
| 1 | [**Motion (原 Framer Motion)**](https://motion.dev) ([GitHub](https://github.com/motiondivision/motion)) | 通用动画引擎 | `Framework` | 必看核心 | ⭐ 37.6k<br><sub>2026-12-28</sub> | 现代前端最主流的声明式与混合驱动动画引擎，原生兼顾 React/Vue/Vanilla JS，提供顶级的布局过渡、弹簧物理与滚动交互能力。<br><sub>💡 由 Framer Motion 全面升级并独立品牌化，现已突破 React 单一框架，形成 React (`motion/react`)、Vanilla JS (`motion`) 与 V…</sub> | `npm install motion # React 中推荐 import { motion } from "motion/react"` |
| 2 | [**GSAP (GreenSock Animation Platform)**](https://gsap.com) ([GitHub](https://github.com/greensock/GSAP)) | 通用动画引擎 | `Framework` | 必看核心 | ⭐ 33.3k<br><sub>2026-11-04</sub> | 框架无关的高性能时间轴动画工业标杆，现已全插件免费开放，擅长复杂序列编排、滚动驱动叙事、SVG 形变与 Canvas/WebGL 属性补间。<br><sub>💡 Webflow 收购 GreenSock 后正式宣布 GSAP 生态 100% 免费（含商业用途），原先高价的 Club GSAP 全部插件——包括 SplitText、MorphSVG、…</sub> | `npm install gsap # 配合 ScrollTrigger / SplitText / Flip 等免费官方插件使用` |
| 3 | [**dnd-kit**](https://github.com/clauderic/dnd-kit) | 平滑滚动与手势拖拽 | `Framework` | 必看核心 | ⭐ 18.1k<br><sub>2026-12-21</sub> | 现代 React 生态最普及的模块化无障碍拖拽排序工具箱，以低耦合架构、丰富传感器和完善的键盘/读屏无障碍能力著称。<br><sub>💡 针对 React 深度设计的模块化无头拖拽工具箱，内置指针、鼠标、触摸与键盘多传感器，支持自定义碰撞检测算法、自动滚动、拖拽覆盖层（DragOverlay）以及屏幕阅读器实时播报，是看板、…</sub> | `npm install @dnd-kit/core @dnd-kit/sortable` |
| 4 | [**Sonner**](https://github.com/emilkowalski/sonner) | 高质感微交互与 UI 原语 | `GitHub Repo` | 必看核心 | ⭐ 13.8k<br><sub>2026-12-21</sub> | 高度打磨的现代 React Toast 通知组件库，兼具堆叠动效、滑动手势关闭与 Promise 状态联动，已成为现代 SaaS 界面默认标配。<br><sub>💡 以极高的默认审美与微交互克制感风靡 React 生态：原生提供多条通知三维堆叠与悬停扇形展开、左右/上下滑动关闭手势、`toast.promise()` 异步状态丝滑流转以及自动高度平滑过…</sub> | `npm install sonner # 挂载 <Toaster /> 后在任意位置调用 toast.success('已保存')` |
| 5 | [**cmdk**](https://github.com/dip/cmdk) | 高质感微交互与 UI 原语 | `GitHub Repo` | 必看核心 | ⭐ 13.5k<br><sub>2025-10-29</sub> | 专为现代效率型 Web 应用打造的极速无样式命令面板（Command Palette）React 组件，兼具无障碍合规与丝滑键盘体验。<br><sub>💡 极速、无样式且完全可组合的 `Cmd+K` 命令面板原语，原生内建高性能模糊搜索过滤、自动分组隐藏、完整 ARIA 无障碍语义与零延迟键盘上下导航，轻松构建类似 Raycast、Linea…</sub> | `npm install cmdk # 组合 <Command.Dialog>、<Command.Input> 与 <Command.Lis…` |
| 6 | [**Easings.net**](https://easings.net/) ([GitHub](https://github.com/ai/easings.net)) | 缓动曲线与弹簧调试工具 | `Tool` | 必看核心 | ⭐ 8.75k<br><sub>2026-04-07</sub> | 经典的 Web 缓动函数可视化速查表与开源参考工具，是选型自然加减速曲线、告别机械线性过渡的第一站。<br><sub>💡 前端动效设计经久不衰的数学缓动曲线百科全书，涵盖 Sine、Quad、Cubic、Quart、Expo、Circ、Back、Elastic 与 Bounce 等标准函数，提供直观位移/缩放…</sub> | `在线访问 https://easings.net/ 选择曲线并复制 CSS cubic-bezier() 或 TS/JS 缓动公式` |
| 7 | [**bezier-easing**](https://github.com/gre/bezier-easing) | 三次贝塞尔缓动曲线引擎 | `GitHub Repo` | 必看核心 | ⭐ 1.80k<br><sub>2026-12-19</sub> | 轻量高性能的三次贝塞尔曲线（Cubic Bézier）缓动计算库，将 CSS transition-timing-function 同款控制点精确复现到 JavaScript / Canvas / WebGL 动画中。<br><sub>💡 通过牛顿迭代与二分预采样实现极速求值，仅需调节两个控制点即可在 JS 帧动画中精准拿捏起步加速与收尾减速节奏。</sub> | `npm install bezier-easing` |
| 8 | [**View Transition API (MDN Web Docs)**](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API) | 浏览器原生转场与框架集成 | `Guide` | 必看核心 | —<br><sub>Baseline 2025（MPA L…</sub> | W3C 与 MDN 官方权威参考文档，系统涵盖浏览器原生 SPA/MPA 页面转场、共享元素形变与伪元素树定制标准。<br><sub>💡 浏览器原生级 DOM 状态快照插值标准：SPA 同文档过渡（`document.startViewTransition()`）已步入 Baseline 2025，同时 Level 2 跨文…</sub> | `document.startViewTransition(() => updateDOM()); // 配合 CSS view-trans…` |
| 9 | [**Anime.js**](https://github.com/juliangarnier/anime) | 通用动画引擎 | `Framework` | 强烈推荐 | ⭐ 76.7k<br><sub>2026-12-16</sub> | 轻量优雅的 JavaScript 动画引擎，v4/v5 全面迈向现代 ES 模块架构与 WebGPU/3D 场景适配，兼顾极小体积与强大交错编排能力。<br><sub>💡 v4 完成了彻底的现代化 ES 模块重写（按需 tree-shaking 导入），并将动画目标无缝扩展至 CSS、SVG、DOM 属性、Canvas、WebGL、WebGPU 与 Thre…</sub> | `npm install animejs # import { animate, stagger } from 'animejs'` |
| 10 | [**Lenis**](https://github.com/darkroomengineering/lenis) | 平滑滚动与手势拖拽 | `GitHub Repo` | 强烈推荐 | ⭐ 18.1k<br><sub>2026-12-29</sub> | 业界口碑最佳的轻量级高性能平滑滚动引擎，保留原生滚动语义的同时提供细腻的阻尼惯性体验，完美协同 ScrollTrigger 与 WebGL。<br><sub>💡 不劫持原生滚动容器与 `position: sticky`，通过轻量插值实现如丝绸般顺滑的惯性平滑滚动；对 Awwwards 级创意站点至关重要，能与 GSAP `ScrollTrigge…</sub> | `npm install lenis # React 项目可直接引入 lenis/react 的 <ReactLenis />` |
| 11 | [**AutoAnimate**](https://github.com/formkit/auto-animate) | 通用动画引擎 | `Tool` | 强烈推荐 | ⭐ 14.0k<br><sub>2026-11-24</sub> | 零配置、即插即用的轻量级自动布局过渡工具，仅需一行代码即可为 React、Vue、Svelte 或原生 JS 的 DOM 增删重排赋予丝滑动画。<br><sub>💡 以极致的零配置体验著称：只需一行 `useAutoAnimate()` Hook 或 `autoAnimate(el)` 指令绑定父容器，即可利用 MutationObserver 自动为…</sub> | `npm install @formkit/auto-animate # const [parent] = useAutoAnimate()` |
| 12 | [**Pragmatic drag and drop**](https://github.com/atlassian/pragmatic-drag-and-drop) | 平滑滚动与手势拖拽 | `Framework` | 强烈推荐 | ⭐ 12.8k<br><sub>2026-12-29</sub> | Atlassian 开源的超轻量、无框架且面向大规模生产场景的拖拽工具链，依托原生 HTML5 DnD 实现高性能虚拟列表与复杂树形拖拽。<br><sub>💡 驱动 Jira、Trello 与 Confluence 的大厂实战方案：核心包仅约 4.7kB，直接封装并驯服浏览器原生 HTML5 Drag and Drop API，彻底框架无关（Re…</sub> | `npm install @atlaskit/pragmatic-drag-and-drop` |
| 13 | [**Vaul**](https://github.com/emilkowalski/vaul) | 高质感微交互与 UI 原语 | `GitHub Repo` | 强烈推荐 | ⭐ 8.90k<br><sub>2026-12-23</sub> | 面向 React 的无样式手势抽屉组件，专注将原生 iOS 级跟手阻尼拖拽与底部弹窗交互质感带入 Web 与移动端网页。<br><sub>💡 深度还原 iOS 原生 Bottom Sheet 物理质感：支持跟手平滑拖拽、速度感知惯性甩出关闭、多级吸附点（snap points）、背景主视口优雅缩放以及移动端软键盘弹出防遮挡处理，…</sub> | `npm install vaul # import { Drawer } from 'vaul'` |
| 14 | [**Motion Primitives**](https://github.com/ibelick/motion-primitives) | 高质感微交互与 UI 原语 | `Design System` | 强烈推荐 | ⭐ 7.36k<br><sub>2026-09-28</sub> | 基于 Motion 与 Tailwind CSS 的开源高质感微交互组件套件，帮助前端工程师快速落地精致、克制且可深度定制的界面动效。<br><sub>💡 面向设计工程师打造的开源动效组件原语集，基于 Motion 与 Tailwind CSS 构建，采用类似 shadcn 的按需源码复制模式，涵盖文字流式揭示、数字滚动、聚光灯边框、磁吸按钮…</sub> | `npx motion-primitives@latest add <component-name> # 或直接复制组件源码至项目` |
| 15 | [**Animate UI**](https://github.com/imskyleen/animate-ui) | 微交互动效组件库 | `GitHub Repo` | 强烈推荐 | ⭐ 5.61k<br><sub>2026-12-21</sub> | 基于 React、TypeScript、Tailwind CSS、Motion 与 Radix/Base 原语构建的开源全动效 UI 组件集合，支持通过 shadcn CLI 按需拷贝源码到项目。<br><sub>💡 开关回弹、按钮等待完成态、动态图标、流畅展开面板等微交互开箱即用，源码完全可控且易于定制。</sub> | `npx shadcn@latest add @animate-ui/...` |
| 16 | [**Rive Web & React Runtime**](https://rive.app/docs) ([GitHub](https://github.com/rive-app/rive-wasm)) | 矢量动效与交互状态机 | `Platform` | 强烈推荐 | ⭐ 1.08k<br><sub>2026-12-29</sub> | 以可视化状态机为核心的实时交互式矢量动画平台与 WebAssembly 运行时，非常适合复杂拟人角色、交互引导页与高质感产品插画。<br><sub>💡 超越“被动播放动画”的交互式实时矢量引擎：设计师可在 Rive 编辑器中直接编排可视化的状态机（State Machine）、混合树、骨骼动画与响应触发器，前端通过 `rive-app/r…</sub> | `npm install @rive-app/react-canvas # 底层运行时为 @rive-app/canvas (rive-ap…` |
| 17 | [**dotLottie Web**](https://github.com/LottieFiles/dotlottie-web) | 矢量动效与交互状态机 | `Framework` | 强烈推荐 | ⭐ 992<br><sub>2026-12-28</sub> | LottieFiles 官方推出的新一代 WASM/Canvas 矢量动画运行时，全面支持 `.lottie` 压缩容器格式与高性能多动画并发播放。<br><sub>💡 Lottie 生态的下一代 Web 播放器，原生解析 `.lottie` 高压缩容器格式（可将 JSON 与外链图片打包压缩至原体积数分之一，支持单文件多动画与主题切换）并采用 WebAs…</sub> | `npm install @lottiefiles/dotlottie-web # React 可选 @lottiefiles/dotlot…` |
| 18 | [**Cubic-Bezier.com**](https://cubic-bezier.com/) | 缓动曲线与弹簧调试工具 | `Tool` | 强烈推荐 | —<br><sub>经典常青工具</sub> | 直观高效的交互式 CSS `cubic-bezier()` 可视化调参器与对比实验室，适合快速微调按钮反馈、弹窗展开与抽屉收起节奏。<br><sub>💡 CSS 专家 Lea Verou 打造的经典贝塞尔曲线实验室，允许自由拖拽两个控制点（含超出 `[0, 1]` 的过冲回弹区间），实时与标准预设曲线进行同屏竞速对比，直观校验微交互的起步响…</sub> | `在线访问 https://cubic-bezier.com/ 拖拽调参并导出 cubic-bezier(x1, y1, x2, y2)` |
| 19 | [**NumberFlow**](https://github.com/barvian/number-flow) | 高质感微交互与 UI 原语 | `GitHub Repo` | 前沿追踪 | ⭐ 8.11k<br><sub>2026-12-26</sub> | 专为丝滑数字滚动与格式过渡打造的无依赖微交互组件，广泛用于金融行情、定价页切换与实时数据看板的细节打磨。<br><sub>💡 专注解决仪表盘、实时价格、计时器与电商购物车数字跳变生硬的痛点：零外部依赖、原生集成 `Intl.NumberFormat` 货币与千分位格式化、对读屏器完全无障碍，并支持自定义 `tra…</sub> | `npm install @number-flow/react # <NumberFlow value={1234} format={{ s…` |
| 20 | [**Easing Wizard**](https://easingwizard.com/) | 缓动曲线与弹簧调试工具 | `Tool` | 前沿追踪 | —<br><sub>2025-2026 前沿工具（含 MC…</sub> | 面向现代 CSS `linear()` 标准的交互式物理弹簧与复杂缓动生成器，支持无 JS 落地弹簧动效并提供 AI MCP 工具集成。<br><sub>💡 代表 2025-2026 新一代“Spring Studio”级缓动生成范式：突破传统 `cubic-bezier()` 无法表达多段回弹的限制，支持可视化调校物理弹簧（Spring）、弹…</sub> | `在线访问 https://easingwizard.com/ 可视化调试弹簧参数并导出 CSS linear()，或接入官方 MCP Se…` |
| 21 | [**React <ViewTransition>**](https://react.dev/reference/react/ViewTransition) | 浏览器原生转场与框架集成 | `Guide` | 前沿追踪 | —<br><sub>2025-2026 React 19…</sub> | React 19 官方原生集成的声明式转场组件，以零额外 JS 动画引擎开销优雅桥接 React 并发状态更新与浏览器底层视图转场。<br><sub>💡 React 官方内置的声明式视图转场原语，将浏览器的原生 View Transition API 深度接入 React 并发渲染生命周期：搭配 `startTransition`、Susp…</sub> | `import { ViewTransition } from 'react'; // 包裹由 startTransition 触发切换的组…` |
| 22 | [**Lottie Web**](https://github.com/airbnb/lottie-web) | 矢量动效与交互状态机 | `GitHub Repo` | 进阶扩展 | ⭐ 33.5k<br><sub>2025-09-01</sub> | Airbnb 开源的经典 After Effects JSON 矢量动画解析与渲染引擎，支持 SVG/Canvas/HTML 渲染，是设计到开发矢量动效的行业基石。<br><sub>💡 奠定全行业 After Effects 到多端矢量动效标准工作流的开源基石，完整支持 SVG、Canvas 与 HTML 三种渲染管线；当项目需要高度细粒度的 SVG DOM 节点级操控或…</sub> | `npm install lottie-web # lottie.loadAnimation({ container, renderer:…` |
| 23 | [**React Spring**](https://github.com/pmndrs/react-spring) | 通用动画引擎 | `Framework` | 进阶扩展 | ⭐ 29.4k<br><sub>2026-12-28</sub> | 基于弹簧动力学模型的跨平台 React 动画引擎，专为需要高真实物理惯性与手势可中断性的 Web、移动端及 3D 场景打造。<br><sub>💡 摒弃僵硬的固定时长曲线，完全以质量（mass）、张力（tension）与摩擦力（friction）构建可随时打断的自然弹簧物理运动；原生跨越 React DOM、React Native…</sub> | `npm install @react-spring/web # 3D 场景使用 @react-spring/three` |
| 24 | [**@use-gesture**](https://github.com/pmndrs/use-gesture) | 平滑滚动与手势拖拽 | `GitHub Repo` | 进阶扩展 | ⭐ 9.64k<br><sub>2024-07-15</sub> | 功能完备的跨端鼠标与触控手势绑定库，擅长为自定义画布、图片缩放、可滑卡片和复杂物理交互注入精准跟手的手势动力学数据。<br><sub>💡 提供统一的声明式手势原语，覆盖拖拽（drag）、双指捏合缩放（pinch）、滚轮（wheel）、滚动（scroll）、移动（move）与悬停（hover），自动计算速度、方向、偏移、边界橡…</sub> | `npm install @use-gesture/react # 原生 JS 使用 @use-gesture/vanilla` |

## 📥 未来更新留空区 & 重点追踪方向

以下槽位专门预留给后续迭代与每周定时巡检任务，欢迎通过 Issue 或 PR 补充归档：

- [ ] 【CSS 原生演进】持续追踪 CSS Scroll-Driven Animations（`animation-timeline: scroll()/view()`）跨浏览器 Baseline 达标情况与 Polyfill 退出节点，巡检关键词：`scroll-driven-animations`、`CSS animation-timeline baseline`。
- [ ] 【跨文档转场】跟进 View Transitions Level 2（MPA `@view-transition`、局部 Scoped View Transitions、Nested View Transition Groups）及 Next.js / Astro / React `<ViewTransition>` 的生产级路由集成模式。
- [ ] 【拖拽引擎代际切换】重点追踪 `dnd-kit` 新一代跨框架架构（`@dnd-kit/react`）与 `atlassian/pragmatic-drag-and-drop` 在超大虚拟列表、树形嵌套与移动端触控场景的性能基准对比。
- [ ] 【动效组件库与无头原语】预留槽位持续收录新一代设计工程微交互组件套件（如 Animate UI、Magic UI 精选交互原语），以及 Base UI / Radix 对原生抽屉、Toast 与弹层手势的整合进展。
- [ ] 【AI 动效开发与 MCP 工具链】追踪 `npx motion-ai`、Easing Wizard MCP Server 等面向 AI 编程助手的动效参数调优、缓动审计与可中断动画代码生成能力。
- [ ] 【实时图形与 WebGPU 动效】跟进 Anime.js v5、Rive Data Binding / WebGL2 渲染器以及 React Three Fiber 与手势/弹簧库在 WebGPU 时代的融合实践。

### ✍️ 手动留空占位槽（可直接复制扩充）

| 名称 | 链接 | 子分类 | 类型 | 一句话亮点 | 状态 |
| :--- | :--- | :--- | :--- | :--- | :-: |
| `<!-- 待补充条目 1 -->` | `https://...` | — | — | — | 🟡 待录入 |
| `<!-- 待补充条目 2 -->` | `https://...` | — | — | — | 🟡 待录入 |
