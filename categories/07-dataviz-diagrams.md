# 07. 数据可视化、图表与无限画布引擎

[← 返回主索引](../README.md) · [📋 全量扁平索引](../INDEX.md) · [🌐 在线可视化门户](https://rosenfff.github.io/awesome-frontend-design-skills/#cat=dataviz-diagrams) · [📥 待补充留空区](../BACKLOG.md)

> 全面覆盖现代前端数据可视化、声明式统计图表、Diagram-as-Code 文本出图、结构化节点编排、自由无限画布白板以及 WebGL/WebGPU 大规模图网络与地理空间引擎。本专题精选 22 个经核实的行业标杆与 2025-2026 前沿项目，助开发者在渲染后端（SVG/Canvas/WebGL/WebGPU）、框架集成（React 19/Tailwind v4/SSR）与商业许可边界间做出精准架构选型。

**本专题统计**：收录 **21** 条精选资源 ｜ GitHub 累计 **751,581** Stars ｜ 预留追踪槽位 **7** 个

## 🧭 专题深度综述与选型指南

## 核心全景概览

2025–2026 年，前端数据可视化与画布生态完成了三大架构跃迁：**渲染管线向多后端与 WebGPU 演进**（`deck.gl v10` 与 `AntV G6 v5` 突破百万级元素瓶颈）、**React 仪表盘迈向“源码归属 + Tailwind v4”范式**（`shadcn/ui Charts`、`Tremor` 与 `Recharts v3` / `Visx v4` 主导现代 SaaS 开发），以及**无限画布与 AI/文本出图打通闭环**（`Mermaid v11` 与 `Excalidraw`/`tldraw` 双向互转，`tldraw SDK v5` 率先集成 MCP 协议供 Agent 实时操作画布）。

## 主流路线选型对比

| 应用场景 | 首选引擎 | 核心渲染后端 | 适用边界与关键特征 |
| :--- | :--- | :--- | :--- |
| **中后台大屏 / 复杂 BI** | Apache ECharts 6 / AntV G2 / VChart | Canvas / SVG | 开箱图表全、防溢出排版与十万级渲染强 |
| **现代 React + Tailwind SaaS** | shadcn/ui Charts / Tremor / Recharts 3 | SVG | 源码可控、主题变量统一；超万点慎用 SVG |
| **定制图形语法 / 科研探索** | D3.js / Observable Plot / Vega-Lite / Visx 4 | SVG / Canvas | 数学原语完整，适合专属视觉规范与探索分析 |
| **文档与 AI 文本出图** | Mermaid v11 / Terrastruct D2 | SVG | 文本版本可控，支持 ELK 自动排版与 LLM 直出 |
| **AI 工作流 / 节点编排** | XYFlow (React Flow v12) / AntV X6 v3 | HTML + SVG | 节点即业务组件，支持 SSR 与复杂连线校验 |
| **自由协同白板 / 无限画布** | Excalidraw / tldraw SDK v5 | Canvas / HTML | Excalidraw 为 MIT 免费商用；tldraw 生产需授权 |
| **超大图谱 / 地理空间** | deck.gl v10 / AntV G6 v5 / Cytoscape.js | WebGPU / WebGL | GPU 并行加速海量空间点云、轨迹与图论分析 |

## 工程落地最佳实践与避坑指南

1. **按数据量级严控渲染后端**：常规业务报表（< 2,000 点）优先 SVG 以获得清晰度与 DOM 无障碍支持；高频流式监控或万级以上数据直接切换 Canvas（ECharts、Chart.js 或 `uPlot`）；十万至百万级空间/网络数据必须上 WebGL/WebGPU（`deck.gl`、`G6 v5`）。
2. **严查无限画布商业许可边界**：嵌入商业 SaaS 前务必核对协议——`Excalidraw`、`XYFlow` 核心包（MIT）与新兴替代品 `Quickdraw` 可自由商用，而 `tldraw` 生产环境需购买商业 License Key，切忌上线前夕踩坑。
3. **打通“文本生成 → 画布微调”的 AI 体验闭环**：利用 LLM 输出 `Mermaid` 或 `Vega-Lite` JSON 规范，再通过 `@excalidraw/mermaid-to-excalidraw` 或自定义映射转入 `XYFlow`/`tldraw`，兼顾生成速度与人工拖拽编辑自由度。
4. **关注 React 19 与 SSR 水合安全**：在 Next.js/SSR 架构中，优先升级至原生解决尺寸测量与水合问题的版本（如 `Recharts v3`、`Visx v4`、`XYFlow v12`），避免首屏容器宽高为 0 引发的布局抖动。

## ⚡ 实操落地路线

1. 明确数据规模与交互范式：区分静态统计报表（<2K 点选 SVG）、高频大屏（Canvas）与百万级网络/地理数据（WebGL/WebGPU）。
2. 评估前端框架与样式契合度：Next.js + Tailwind 项目首选 shadcn/ui Charts 或 Tremor，需高度定制底层设计系统则采用 Visx v4 + D3 数学模块。
3. 画布与流程编排分层选型：强结构化节点/AI 工作流选用 XYFlow v12 或 AntV X6 v3；自由草图白板优先核查开源协议后在 Excalidraw（MIT）与 tldraw（商业授权）间决策。
4. 接入 Diagram-as-Code 管线：使用 Mermaid v11（开启 ELK 布局）或 D2 生成文档与 AI 架构图，并按需桥接至可编辑画布。
5. 实施性能与 SSR 专项压测：验证容器 ResizeObserver 响应、暗黑模式 CSS 变量同步、万级节点虚拟渲染（如 X6 scroller / G6 WebGL）与 React 19 兼容性。
6. 建立无障碍与导出规范：为关键图表补齐键盘焦点、ARIA 语义标签及 SVG/PNG/CSV 数据导出能力，保障生产级可用性。

## 🗺️ 领域生态图谱

```mermaid
flowchart TD
    A["可视化需求与场景输入"] --> B{"核心交互形态"}
    B -->|"统计报表 / BI 仪表盘"| C["声明式与组件图表层"]
    B -->|"文档 / AI 文本出图"| D["Diagram-as-Code 引擎"]
    B -->|"工作流编排 / 自由白板"| E["节点图与无限画布引擎"]
    B -->|"百万级图谱 / 地理空间"| F["WebGL / WebGPU 渲染层"]
    C --> C1["通用全能: ECharts 6 / Chart.js / VChart"]
    C --> C2["React 生态: Recharts 3 / shadcn Charts / Tremor / Visx"]
    C --> C3["图形语法: D3.js / Observable Plot / Vega-Lite / AntV G2"]
    D --> D1["文本转图: Mermaid v11 / Terrastruct D2"]
    D1 -->|"双向转换桥接"| E
    E --> E1["结构化节点流: XYFlow v12 / AntV X6 v3"]
    E --> E2["自由协同白板: Excalidraw (MIT) / tldraw SDK v5"]
    F --> F1["关系图谱与地理: AntV G6 v5 / Cytoscape.js / deck.gl v10"]
```

## 📚 精选索引表（共 21 条）

| # | 名称与链接 | 子分类 | 类型 | 推荐度 | Stars / 更新 | 核心简介与亮点 | 快速上手 / 安装 |
| :-: | :--- | :--- | :--- | :-: | :--- | :--- | :--- |
| 1 | [**Excalidraw**](https://github.com/excalidraw/excalidraw) | 节点编辑器与无限画布引擎 | `Tool` | 必看核心 | ⭐ 138.3k<br><sub>2026-12-28</sub> | 风靡全球的开源虚拟手绘白板与可嵌入 React 组件，具备极佳的触控笔/鼠标绘制手感、本地优先存储与多人实时协作能力，是技术架构头脑风暴与白板内嵌的首选。<br><sub>💡 MIT 协议完全开源可商用，标志性手绘草图美学体验极佳；v0.18.x 及生态持续强化 Mermaid 双向转换（支持 ER 图与状态图）、画布小地图、端到端加密协作与演讲模式。</sub> | `npm install @excalidraw/excalidraw` |
| 2 | [**D3.js (Data-Driven Documents)**](https://github.com/d3/d3) | 底层可视化与图形语法 | `Framework` | 必看核心 | ⭐ 114.3k<br><sub>2026-12-12</sub> | 业界最权威的底层数据驱动文档与可视化算法模块集，提供完整的比例尺、路径生成、几何计算、动画插值与布局算法，是定制复杂交互可视化不可或缺的基础设施。<br><sub>💡 Web 数据可视化的底层数学与算法基石，涵盖比例尺、力导向、地理投影与层次布局；v7.9.x 持续推进 pnpm、Vitest 与纯 ESM 现代化构建，常与 React/Visx 或 C…</sub> | `npm install d3` |
| 3 | [**Mermaid**](https://github.com/mermaid-js/mermaid) | 图表即代码与声明式架构图 | `Tool` | 必看核心 | ⭐ 91.7k<br><sub>2026-12-28</sub> | 最流行的文本驱动图表渲染引擎，利用类 Markdown 语法在浏览器或文档平台动态绘制流程图、时序图、类图、ER 图与架构图，已深度融入 GitHub、Notion 与 AI Agent 工作流。<br><sub>💡 Markdown 与 LLM 生成图表的事实标准；v11.13.x 引入 ELK 高级布局引擎、手绘与 Neo 现代主题、Langium v4 解析器，并扩展数据包图、维恩图与鱼骨图等新类…</sub> | `npm install mermaid` |
| 4 | [**Apache ECharts**](https://github.com/apache/echarts) | 通用与企业级统计图表 | `Framework` | 必看核心 | ⭐ 68.1k<br><sub>2026-12-27</sub> | Apache 顶级开源可视化图表库，支持 Canvas/SVG 双引擎、服务端渲染及数十种开箱即用图表与地图组件，是国内及全球中后台大屏与高密度 BI 系统的首选主力引擎。<br><sub>💡 企业级全能图表王者；v6.0/v6.1 带来全新默认视觉主题、新增弦图（Chord）系列与矩阵坐标系（Matrix/日历视图），大幅增强防元素溢出智能排版与十万级 Canvas 增量渲染性…</sub> | `npm install echarts` |
| 5 | [**XYFlow (React Flow / Svelte Flow)**](https://github.com/xyflow/xyflow) | 节点编辑器与无限画布引擎 | `Framework` | 必看核心 | ⭐ 39.5k<br><sub>2026-12-23</sub> | 高可定制的节点式 UI 与工作流画布构建框架，内置平滑平移缩放、小地图、多连线锚点与自定义框架组件节点，广泛应用于 AI Agent 编排器（如 Dify/LangFlow）与数据管道平台。<br><sub>💡 AI 工作流、低代码编排与节点编辑器的绝对标杆（覆盖 React Flow / Svelte Flow / Vue Flow）；v12+ 原生支持 SSR/SSG 服务端渲染、内置暗黑模式…</sub> | `npm install @xyflow/react` |
| 6 | [**Recharts**](https://github.com/recharts/recharts) | React 与现代仪表盘组件 | `Framework` | 必看核心 | ⭐ 28.0k<br><sub>2026-12-28</sub> | 基于 React 组件化思想与 D3 子模块构建的声明式 SVG 图表库，采用直观的 JSX 组合语法，是大多数 SaaS 产品和 shadcn/ui 图表层的底层引擎。<br><sub>💡 React 生态市占率最高的声明式 SVG 图表库；v3.x 主版本重构内部状态管理与尺寸探测机制（ResizeObserver/border-box），全面提升渲染性能与无障碍访问能力。</sub> | `npm install recharts` |
| 7 | [**deck.gl**](https://github.com/visgl/deck.gl) | 大规模图网络与 WebGPU 空间可视化 | `Framework` | 必看核心 | ⭐ 14.9k<br><sub>2026-12-29</sub> | 由 Uber 孵化并捐赠给 OpenJS 基金会的 GPU 加速大规模数据可视化框架，采用声明式分层渲染架构，轻松在浏览器中流畅呈现数百万级时空轨迹、热力聚合与 3D 地理要素。<br><sub>💡 大规模地理空间与百万级点云可视化的性能天花板；v9–v10 基于全新 luma.gl 底层全面拥抱 WebGPU 与 WebGL2 硬件加速，提供丰富图层组合与 React/MapLibr…</sub> | `npm install deck.gl @deck.gl/core @deck.gl/layers` |
| 8 | [**Chart.js**](https://github.com/chartjs/Chart.js) | 通用与企业级统计图表 | `Framework` | 强烈推荐 | ⭐ 67.9k<br><sub>2026-12-28</sub> | 轻量、响应式且零冗余的 HTML5 Canvas 统计图表库，内置折线、柱状、雷达、散点等经典图表类型与平滑动画，适合对包体积敏感的中小型 Web 应用与快速原型开发。<br><sub>💡 GitHub 星标数领先的轻量级 HTML5 Canvas 图表库，支持 Tree-shaking 按需打包与插件化扩展；v4.6.x 持续强化 TypeScript 类型安全与空值健壮性…</sub> | `npm install chart.js` |
| 9 | [**tldraw**](https://github.com/tldraw/tldraw) | 节点编辑器与无限画布引擎 | `Framework` | 强烈推荐 | ⭐ 52.0k<br><sub>2026-12-23</sub> | 面向类 Figma 创意工具、多人协作白板与 AI 画布应用的高性能无限画布 SDK，提供完备的自定义图形系统、箭头绑定、响应式状态引擎与多人同步方案。<br><sub>💡 性能与架构极其优雅的 React 无限画布 SDK；SDK v4/v5 带来富文本标签、统一 HTML Canvas 交互覆盖层渲染优化及原生 MCP 协议支持（供 AI Agent 读写…</sub> | `npm install tldraw` |
| 10 | [**Visx (Airbnb)**](https://github.com/airbnb/visx) | React 与现代仪表盘组件 | `Framework` | 强烈推荐 | ⭐ 21.2k<br><sub>2026-06-22</sub> | Airbnb 开源的模块化低层级 React 可视化原语集合，按包拆分坐标轴、形状、缩放、热力图与提示层，适合构建企业级专属可视化设计系统与像素级定制图表。<br><sub>💡 将 D3 数学计算与 React DOM/SVG 渲染彻底解耦的底层原语库；v4.0.0（2026 年发布）正式提供 React 19 一等支持，移除 lodash 等历史依赖并优化纯 E…</sub> | `npm install @visx/visx` |
| 11 | [**AntV G2**](https://github.com/antvis/G2) | 底层可视化与图形语法 | `Framework` | 强烈推荐 | ⭐ 12.7k<br><sub>2026-12-24</sub> | 蚂蚁集团 AntV 团队开源的现代图形语法可视化引擎，通过高度简洁的 Mark/Encode/Transform 组合范式兼顾开箱即用与复杂定制，广泛服务于中后台与金融级数据产品。<br><sub>💡 基于图形语法的渐进式统计图表引擎；v5.4.x 深度打磨声明式动画与交互状态框架，支持 3D 可视化扩展与 D3 风格自定义图形，依托 @antv/g 统一底层渲染。</sub> | `npm install @antv/g2` |
| 12 | [**AntV G6**](https://github.com/antvis/G6) | 大规模图网络与 WebGPU 空间可视化 | `Framework` | 强烈推荐 | ⭐ 12.4k<br><sub>2026-12-24</sub> | 企业级图分析与关系网络可视化引擎，内置力导向、径向、层次与鱼眼等多种图论布局及交互行为，广泛用于金融风控反欺诈、血缘链路追踪与知识图谱探索。<br><sub>💡 专注复杂关系网络与知识图谱的可视化引擎；v5.x 基于 @antv/g 全面重构，支持 Canvas/SVG/WebGL 多渲染后端无缝切换、GPU/Rust 并行布局加速与 React…</sub> | `npm install @antv/g6` |
| 13 | [**AntV X6**](https://github.com/antvis/X6) | 节点编辑器与无限画布引擎 | `Framework` | 强烈推荐 | ⭐ 6.80k<br><sub>2026-12-24</sub> | 基于 HTML/SVG 混合渲染的开源图编辑引擎，内置对齐线、撤销重做、框选、剪贴板与桩点连接校验等全套交互设施，支持直接挂载 React/Vue 自定义节点。<br><sub>💡 企业级图编辑与 DAG 流程编排引擎；v3.1.x 完成重大架构精简，将分散的插件与工具内置合并入主包，默认开启画布平移、内置图形动画并支持 scroller 虚拟渲染优化大规模画布。</sub> | `npm install @antv/x6` |
| 14 | [**Observable Plot**](https://github.com/observablehq/plot) | 底层可视化与图形语法 | `Framework` | 强烈推荐 | ⭐ 5.48k<br><sub>2026-12-28</sub> | 面向探索性数据分析的轻量级声明式 JavaScript 图表库，以简洁的 Mark、Transform 与 Facet 图形语法取代繁琐的 D3 样板代码，数行代码即可产出出版级统计图表。<br><sub>💡 由 D3 原班团队打造的声明式图形语法库；v0.6.19 新增 area 标记原生 line 脊线图支持、raster 标记 Display P3/oklch 广色域选项及独占式交互提示优…</sub> | `npm install @observablehq/plot` |
| 15 | [**Tremor**](https://github.com/tremorlabs/tremor) | React 与现代仪表盘组件 | `Design System` | 强烈推荐 | ⭐ 3.81k<br><sub>2025-10-10</sub> | 专为高密度财务分析、KPI 指标卡与管理后台打造的 React + Tailwind 仪表盘组件库，基于 Radix UI 与 Recharts 构建，帮助团队极速落地高颜值数据产品。<br><sub>💡 被 Vercel 收购后全面免费开源其仪表盘模板与模块，演进为与 shadcn 类似的源码复制模式，并已率先完成 Tailwind CSS v4 破坏性变更的原生组件适配。</sub> | `从 tremor.so 复制 Tailwind v4 组件块或 npm install @tremor/react` |
| 16 | [**D2 (Terrastruct)**](https://github.com/d2lang/d2) | 图表即代码与声明式架构图 | `Tool` | 前沿追踪 | ⭐ 26.3k<br><sub>2026-12-28</sub> | 新一代现代图表脚本语言与编译器，将可读性极佳的声明式文本编译为高颜值 SVG/PNG 架构图与系统拓扑图，支持动画演进与版本控制友好协作。<br><sub>💡 专为现代软件架构图设计的声明式绘图语言，具备极强嵌套容器排版能力、手绘草图主题、SQL/代码片嵌入与多布局引擎（Dagre/ELK/TALA）切换，视觉精致度远超传统文本绘图工具。</sub> | `curl -fsSL https://d2lang.com/install.sh \| sh -s --` |
| 17 | [**VisActor VChart**](https://github.com/VisActor/VChart) | 通用与企业级统计图表 | `Framework` | 前沿追踪 | ⭐ 1.87k<br><sub>2026-12-24</sub> | 面向数据叙事与跨端场景的新一代开源图表组件库，基于统一可视化语法与高性能渲染层构建，兼顾复杂商业报表表达力与流畅动态叙事体验。<br><sub>💡 字节跳动开源的叙事型跨端可视化图表引擎，将常规商业图表、故事线转场动画、跨端（Web/小程序/Node）渲染与多框架原生嵌入融为一体，增长势头迅猛。</sub> | `npm install @visactor/vchart` |
| 18 | [**ApexCharts**](https://github.com/apexcharts/apexcharts.js) | 通用与企业级统计图表 | `Framework` | 进阶扩展 | ⭐ 15.2k<br><sub>2026-12-26</sub> | 自带缩放、平移、导出与跨图表同步交互的现代 JavaScript 图表库，提供官方 React/Vue/Angular 封装，适合需要丰富交互控件的金融分析与实时监控面板。<br><sub>💡 交互开箱体验极佳的现代图表库；v6.0 起引入高密度数据 Canvas 渲染、手绘批注、标尺测量、跨图联动过滤与撤销重做，v8.x 进一步支持 CSS 自定义属性主题令牌及 React 1…</sub> | `npm install apexcharts react-apexcharts` |
| 19 | [**Nivo**](https://github.com/plouc/nivo) | React 与现代仪表盘组件 | `Framework` | 进阶扩展 | ⭐ 14.2k<br><sub>2026-07-21</sub> | 基于 React 与 D3 的高颜值组件化图表套件，自带流畅物理动效与交互式官网配置器，适合需要非标特色图表与服务端渲染输出的数据分析应用。<br><sub>💡 提供丰富的异形统计图表（旭日图、桑基图、和弦图、日历热图、网络图等），同一图表常同时提供 SVG、Canvas 与 HTML 变体并原生支持 SSR 静态渲染。</sub> | `npm install @nivo/core @nivo/bar` |
| 20 | [**Cytoscape.js**](https://github.com/cytoscape/cytoscape.js) | 大规模图网络与 WebGPU 空间可视化 | `Framework` | 进阶扩展 | ⭐ 11.3k<br><sub>2026-12-09</sub> | 纯 JavaScript 编写的开源图论分析与网络可视化库，支持类 CSS 选择器样式声明与无头模式图算法计算，是科研管线与复杂拓扑分析领域的权威工具。<br><sub>💡 生物信息学、图论研究与复杂网络分析的常青标杆，拥有最丰富的图论算法（最短路径、中心性、社群发现）与第三方布局扩展生态，v3.35.x 持续稳定迭代且支持无头 Node.js 运算。</sub> | `npm install cytoscape` |
| 21 | [**Vega-Lite**](https://github.com/vega/vega-lite) | 底层可视化与图形语法 | `Framework` | 进阶扩展 | ⭐ 5.60k<br><sub>2026-12-29</sub> | 学术界与 BI 平台广泛采用的声明式 JSON 交互图形语法，将简洁规范自动编译为底层 Vega 渲染管线，支持多视图联动刷选、分面统计与跨前后端无损复现。<br><sub>💡 基于纯 JSON 规范的高层可视化语法，天然适合 LLM 生成图表与跨语言序列化；v6.5.x 全面转向原生 ESM，内置 ResizeObserver 自适应容器与指数移动平均变换，兼容…</sub> | `npm install vega vega-lite vega-embed` |

## 📥 未来更新留空区 & 重点追踪方向

以下槽位专门预留给后续迭代与每周定时巡检任务，欢迎通过 Issue 或 PR 补充归档：

- [ ] WebGPU 全面普及与计算着色器下沉：持续追踪 deck.gl v10、luma.gl 与 AntV G 在百万级点云、轨迹流及 GPU 力导向布局上的生产落地。
- [ ] AI Agent 与画布的双向协议融合：重点跟踪 tldraw SDK v5 的 MCP 协议集成、Excalidraw 对话式 Text-to-Diagram 闭环以及 Mermaid 到 XYFlow/白板的自动转译管线。
- [ ] 无浏览器服务端出图引擎演进：跟进 Mermaid 下一代无头快速 SVG 内核实验分支、D2 排版引擎迭代及 Node.js/Edge SSR 图表静态化方案。
- [ ] 无限画布开源协议与 MIT 替代阵营：持续监控 tldraw 商业授权边界变化，以及 quickdrawjs/quickdraw、maxGraph/maxGraph、dgmjs/dgmjs 等开源替代引擎的成熟度。
- [ ] 极端性能与细分垂直赛道补位：待补充超轻量高频时序监控引擎（leeoniya/uPlot）与百万节点 WebGL 网络分析库（jacomyal/sigma.js、Cosmograph）的横向 Benchmark。
- [ ] 现代设计系统与无障碍合规（A11y）：追踪 Tailwind CSS v4 语义变量图表、Display P3/oklch 广色域渲染（Observable Plot）及图表键盘导航与屏幕阅读器规范。
- [ ] 定期巡检检索关键词：WebGPU visualization、infinite canvas SDK MIT、MCP canvas agent、React 19 charts、Diagram as Code ELK。

### ✍️ 手动留空占位槽（可直接复制扩充）

| 名称 | 链接 | 子分类 | 类型 | 一句话亮点 | 状态 |
| :--- | :--- | :--- | :--- | :--- | :-: |
| `<!-- 待补充条目 1 -->` | `https://...` | — | — | — | 🟡 待录入 |
| `<!-- 待补充条目 2 -->` | `https://...` | — | — | — | 🟡 待录入 |
