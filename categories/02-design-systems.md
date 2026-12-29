# 02. 设计系统与 Design Tokens

[← 返回主索引](../README.md) · [📋 全量扁平索引](../INDEX.md) · [🌐 在线可视化门户](https://rosenfff.github.io/awesome-frontend-design-skills/#cat=design-systems) · [📥 待补充留空区](../BACKLOG.md)

> 系统梳理企业级开源设计系统、W3C DTCG 2025.10 Design Tokens 国际标准、跨端 Token 编译与 Figma 同步工具链、现代无障碍色彩基元，以及中西方标杆组件规范与权威目录导航，覆盖从设计源头到多端生产落地的全链路最佳实践。

**本专题统计**：收录 **21** 条精选资源 ｜ GitHub 累计 **213,511** Stars ｜ 预留追踪槽位 **7** 个

## 🧭 专题深度综述与选型指南

## 核心全景概览

现代设计系统已从静态 UI 组件库演进为以 **Design Tokens** 为单一事实来源（SSOT）的跨端工程体系。2025 年 10 月 **W3C DTCG 2025.10** 首个稳定规范落地，统一了 `$value`/`$type` 交换格式、多主题 Resolver 与 OKLCH/Display P3 宽色域表达，打破了设计工具、构建引擎与多端代码库之间的孤岛。完整技术栈可分为四层：设计编排（Figma Variables、Tokens Studio）、标准化构建（Style Dictionary v4/v5、Terrazzo）、视觉基元（Radix Colors、Open Props、Adobe Leonardo）以及组件与交付闭环（头部企业级设计系统与 Figma Code Connect）。

## 选型与架构对比

| 维度 | 代表方案 | 核心优势 | 适用场景 |
| :--- | :--- | :--- | :--- |
| **Token 构建引擎** | Style Dictionary / Terrazzo | 跨端产物全 / 原生 DTCG 与内置静态校验 | 多端大型团队 / 现代 Web 与严格规范门禁 |
| **色彩与原子基元** | Radix Colors / Open Props | 12 级语义色阶 / 零运行时 CSS 变量 | 自研设计系统冷启动、暗黑与高对比度主题 |
| **国际企业级系统** | Primer / Carbon / Spectrum / Polaris / Fluent | 三层 Token、无障碍与信息架构典范 | 开发者工具、数据密集型后台与全球化产品 |
| **国内中后台体系** | Ant Design v6 / Semi Design / Arco | 算法派生主题、纯 CSS 变量与 D2C 闭环 | 复杂中后台、多品牌换肤与 DesignOps 协同 |

## 最佳实践与避坑提示

1. **严守三层 Token 抽象**：拆分 Primitive（原始色阶/尺寸）、Semantic（语义用途如 `surface-primary`）与 Component（组件覆写），业务代码严禁直接消费原始色值，否则暗黑模式与多品牌换肤将迅速失控。
2. **优先输出纯 CSS Variables**：顺应 Ant Design v6 与现代浏览器趋势，通过 CSS Custom Properties 驱动主题切换，规避传统运行时 CSS-in-JS 的样式注入与体积开销。
3. **以自动化守住设计-代码一致性**：在 CI 中引入 Terrazzo 校验或 Style Dictionary 自动构建，结合 Figma Code Connect 消除文档漂移，切忌依赖人工复制色值与手动维护规范文档。

## ⚡ 实操落地路线

1. 1. 建立符合 W3C DTCG 2025.10 规范的三层 `.tokens.json` 结构（Primitive / Semantic / Component），并用 Radix Colors 或 Adobe Leonardo 校验亮暗模式对比度。
2. 2. 在 Figma 中配置 Variables 或接入 Tokens Studio，打通设计与 GitHub 仓库之间的 Token 变更 PR 同步流程。
3. 3. 接入 Style Dictionary v4/v5 或 Terrazzo 构建流水线，在 CI 中自动执行 Token 静态校验并编译输出 CSS Variables、TS 类型及移动端资源。
4. 4. 参考 The Component Gallery 与 Primer/Carbon/Ant Design 确定组件命名与无障碍规范，基于纯 CSS Variables 消费语义 Token 构建基础组件。
5. 5. 通过 Figma Code Connect 将代码库真实组件与属性映射回 Figma Dev Mode，形成设计评审与前端开发闭环。

## 🗺️ 领域生态图谱

```mermaid
flowchart LR
  A["设计源头 (Figma / Tokens Studio)"] --> B["W3C DTCG 2025.10 (.tokens.json)"]
  B --> C["三层 Token 架构 (Primitive / Semantic / Component)"]
  C --> D["构建与校验引擎 (Style Dictionary / Terrazzo)"]
  D --> E["Web 产物 (CSS Variables / Tailwind / TS)"]
  D --> F["移动端产物 (iOS Swift / Android Compose)"]
  E --> G["组件库与 Figma Code Connect 映射"]
  F --> G
```

## 📚 精选索引表（共 21 条）

| # | 名称与链接 | 子分类 | 类型 | 推荐度 | Stars / 更新 | 核心简介与亮点 | 快速上手 / 安装 |
| :-: | :--- | :--- | :--- | :-: | :--- | :--- | :--- |
| 1 | [**Ant Design**](https://ant.design/) ([GitHub](https://github.com/ant-design/ant-design)) | 国内大厂企业级设计系统 | `Design System` | 必看核心 | ⭐ 100.8k<br><sub>2026-12-29</sub> | 全球装机量领先的企业级中后台 React 设计语言与组件库，其算法化 Design Token 架构与平滑的 CSS Variables 演进路径极具工程借鉴价值。<br><sub>💡 首创 Seed -> Map -> Alias/Component 三级梯度 Token 与算法派生主题（默认/暗黑/紧凑）；v6 面向 React 18+/19，全面转向纯 CSS Va…</sub> | `npm install antd（可通过 `ConfigProvider` 注入 Seed Token 与算法，或开启 CSS Varia…` |
| 2 | [**Material Design 3 & Material Web**](https://m3.material.io/) ([GitHub](https://github.com/material-components/material-web)) | 国际企业级设计系统 | `Design System` | 必看核心 | ⭐ 11.6k<br><sub>2026-12-18</sub> | Google 官方跨平台设计语言 Material 3 及其 Web Components 官方实现，以科学的动态色彩算法与完备的三层 Token 规范影响整个行业。<br><sub>💡 确立 Reference/System/Component 三层 Token 体系与 HCT 动态色彩算法；2025-2026 推出 Material 3 Expressive 强化弹性形…</sub> | `npm install @material/web（Web Components 接入，可搭配 Material Theme Builde…` |
| 3 | [**Style Dictionary**](https://styledictionary.com/) ([GitHub](https://github.com/style-dictionary/style-dictionary)) | Design Tokens 标准与工具链 | `Tool` | 必看核心 | ⭐ 4.97k<br><sub>2026-12-16</sub> | 源自 Amazon、现由社区独立维护的跨平台 Design Tokens 构建系统，可将一份标准 JSON Tokens 同步编译为 Web CSS/SCSS/TS、iOS Swift 与 Android XML/Compose 产物。<br><sub>💡 行业事实标准构建管线，v4/v5 深度兼容 W3C DTCG 2025.10 格式，支持自定义 Transform/Format 插件生态，并与 `@tokens-studio/sd-tr…</sub> | `npm install -D style-dictionary && npx style-dictionary build` |
| 4 | [**W3C Design Tokens Specification (DTCG 2025.10)**](https://www.designtokens.org/TR/2025.10/) ([GitHub](https://github.com/design-tokens/community-group)) | Design Tokens 标准与工具链 | `Guide` | 必看核心 | ⭐ 2.21k<br><sub>2026-12-28</sub> | W3C Design Tokens 社区组制定的厂商中立 Design Tokens 国际交换格式标准，定义了设计决策在设计工具与多端代码仓库间无损流转的统一数据结构。<br><sub>💡 2025 年 10 月发布首个生产级稳定标准，统一 `$value`/`$type` 语法、别名引用、Color Module（OKLCH/Display P3）及多主题 Resolver…</sub> | `依据官方规范编写 `.tokens.json` 文件，并通过 Style Dictionary v4/v5 或 Terrazzo 等兼容引…` |
| 5 | [**Radix Colors**](https://www.radix-ui.com/colors) ([GitHub](https://github.com/radix-ui/colors)) | 原子 Token 与色彩系统 | `Tool` | 必看核心 | ⭐ 1.79k<br><sub>2025-12-17</sub> | 专为现代 Web UI 工程打造的开源语义化色彩系统，帮助团队直接跳过手工调色与暗黑模式对比度失衡的泥潭。<br><sub>💡 每套色系均精确定义 12 级功能语义（应用背景、悬浮态、边框、实心主色、高对比度文字），原生提供暗黑模式、Alpha 透明通道与 Display P3 宽色域，并遵循 APCA/WCAG…</sub> | `npm install @radix-ui/colors（按需引入如 `@radix-ui/colors/blue.css` 与 `blu…` |
| 6 | [**Tokens Studio for Figma**](https://tokens.studio/) ([GitHub](https://github.com/tokens-studio/figma-plugin)) | Design Tokens 标准与工具链 | `Tool` | 必看核心 | ⭐ 1.64k<br><sub>2026-12-28</sub> | Figma 生态最成熟且开源的 Design Tokens 编排管理插件（原 Figma Tokens），弥补原生变量在复合 Token 与 Git 版本流协作上的短板。<br><sub>💡 支持多品牌/多主题集合编排、复杂复合 Token（排版/阴影/边框）、数学计算公式以及与 GitHub/GitLab 仓库的双向 PR 同步，彻底打通设计端与代码端。</sub> | `在 Figma 插件市场安装 Tokens Studio，并在代码侧搭配 `npm install -D @tokens-studio/s…` |
| 7 | [**GitHub Primer（含 Primer Primitives）**](https://primer.style/) ([GitHub](https://github.com/primer/primitives)) | 国际企业级设计系统 | `Design System` | 必看核心 | ⭐ 429<br><sub>2026-12-23</sub> | GitHub 面向高信息密度开发者产品构建的开源设计系统与底层 Token 原语仓库，在可访问性、键盘交互与语义 Token 工程治理方面处于行业标杆水准。<br><sub>💡 `primer/primitives` 是业内研习 Base/Functional/Component 三层 Token 分层命名、亮暗/高对比度/色盲友好主题及 Style Dictio…</sub> | `npm install @primer/primitives @primer/react` |
| 8 | [**Apple Human Interface Guidelines (HIG)**](https://developer.apple.com/design/human-interface-guidelines/) | 平台人机规范与权威目录 | `Guide` | 必看核心 | —<br><sub>2025-2026 Liquid Gl…</sub> | Apple 官方人机界面设计指南，是跨平台视觉层级、触控反馈、空间计算、动态字体与无障碍体验设计的权威教科书。<br><sub>💡 覆盖 iOS、iPadOS、macOS、watchOS 与 visionOS 全生态交互、动效、字体与无障碍规范；2025-2026 引入 Liquid Glass 统一半透明折射材质规范…</sub> | `在线查阅官方设计原则与组件模式，并配套下载官方 Apple Design Resources（Figma/Sketch 模板）。` |
| 9 | [**Microsoft Fluent UI（Fluent 2）**](https://fluent2.microsoft.design/) ([GitHub](https://github.com/microsoft/fluentui)) | 国际企业级设计系统 | `Design System` | 强烈推荐 | ⭐ 20.5k<br><sub>2026-12-28</sub> | 支撑 Microsoft 365、Teams、Dynamics 365 与 Copilot 的跨端企业级设计系统，提供从 Token 定义、Figma 套件到 Web/iOS/Android/macOS 的全栈实现。<br><sub>💡 Fluent UI React v9 采用 Griffel 原子化 CSS 引擎与完备的 Fluent 2 Token 体系，支持组件插槽深度定制、Windows 高对比度模式与高性能大型…</sub> | `npm install @fluentui/react-components` |
| 10 | [**Semi Design**](https://semi.design/) ([GitHub](https://github.com/DouyinFE/semi-design)) | 国内大厂企业级设计系统 | `Design System` | 强烈推荐 | ⭐ 10.9k<br><sub>2026-12-22</sub> | 强调 DesignOps 与 DevOps 深度协同的现代企业级开源设计系统，是多品牌皮肤定制、无障碍中后台与 Figma-代码自动化流转的国内标杆。<br><sub>💡 内置 3,000+ 细粒度 Design Tokens，采用 Foundation/Adapter 逻辑与视图彻底解耦架构，并通过 Semi DSM 主题平台与 Figma 插件打通 C2…</sub> | `npm install @douyinfe/semi-ui（在 Semi DSM 平台定制主题包后通过插件直接注入构建）` |
| 11 | [**IBM Carbon Design System**](https://carbondesignsystem.com/) ([GitHub](https://github.com/carbon-design-system/carbon)) | 国际企业级设计系统 | `Design System` | 强烈推荐 | ⭐ 9.73k<br><sub>2026-12-28</sub> | IBM 基于 IBM Design Language 打造的开源企业级设计系统，极度擅长云控制台、数据可视化与复杂 B 端信息架构治理。<br><sub>💡 v11 推出分层 Layer Model 语义色 Token、严谨的 2x Grid 布局体系、自动化迁移 Codemod 与高标准无障碍支持，同时提供 React、Web Compone…</sub> | `npm install @carbon/react @carbon/styles` |
| 12 | [**Shopify Polaris**](https://polaris.shopify.com/) ([GitHub](https://github.com/Shopify/polaris-react-archive)) | 国际企业级设计系统 | `Design System` | 强烈推荐 | ⭐ 6.15k<br><sub>2026-09-11</sub> | Shopify 用来构建商家管理后台、结账与 POS 体验的开源设计系统，是电商与 SaaS 后台产品信息组织、体验一致性与文案规范的典范。<br><sub>💡 内置独立发布的 `@shopify/polaris-tokens`、极具实战价值的 Content Design 界面文案规范与无障碍准则，并正在积极演进现代 Web Components…</sub> | `npm install @shopify/polaris @shopify/polaris-tokens` |
| 13 | [**Open Props**](https://open-props.style/) ([GitHub](https://github.com/argyleink/open-props)) | 原子 Token 与色彩系统 | `Framework` | 强烈推荐 | ⭐ 5.64k<br><sub>2026-12-28</sub> | 轻量级、开箱即用的子原子级 CSS Custom Properties 变量集合，是快速冷启动自研设计系统或原生 CSS 项目的理想 Token 底座。<br><sub>💡 内置 500+ 覆盖 OKLCH 色彩、渐变、物理缓动、阴影、圆角与字号的精细 CSS 变量，支持 `postcss-jit-props` 按需摇树打包，零运行时且适配任意框架。</sub> | `npm install open-props（在 CSS 中 `@import "open-props/style";` 或通过 CDN…` |
| 14 | [**Figma Code Connect**](https://developers.figma.com/docs/code-connect/) ([GitHub](https://github.com/figma/code-connect)) | Design Tokens 标准与工具链 | `Tool` | 强烈推荐 | ⭐ 1.63k<br><sub>2026-12-09</sub> | Figma 官方开源的设计-代码映射工具集，用于建立 Figma 组件变体与生产代码库组件之间的强绑定关系，显著提升设计还原度与组件复用率。<br><sub>💡 直接将仓库中真实的 React、Web Components、SwiftUI 或 Compose 组件属性绑定至 Figma Dev Mode，让开发者看到的永远是可复制的真实设计系统代码…</sub> | `npm install -D @figma/code-connect && npx figma connect publish` |
| 15 | [**The Component Gallery**](https://component.gallery/) ([GitHub](https://github.com/inbn/component-gallery)) | 平台人机规范与权威目录 | `Platform` | 强烈推荐 | ⭐ 360<br><sub>2026-12-21</sub> | 聚焦 UI 组件模式与命名约定的开源横向对照库，汇总全球主流开源设计系统的真实组件文档入口。<br><sub>💡 支持按 60+ 常见 UI 组件维度横向对比近百个真实企业级设计系统的命名习惯（如 Combobox、Toast、Accordion）、API 结构与交互形态，极大减少团队组件命名争议。</sub> | `在线按组件分类检索对比各设计系统实现，或直接查阅开源仓库数据索引。` |
| 16 | [**Adobe Spectrum（Spectrum Tokens & React Spectrum）**](https://spectrum.adobe.com/) ([GitHub](https://github.com/adobe/spectrum-tokens)) | 国际企业级设计系统 | `Design System` | 强烈推荐 | ⭐ 0<br><sub>2026-03-01</sub> | 统一 Adobe 全系桌面、Web 与移动创意软件体验的企业级设计系统，向 Spectrum 2 持续演进并具备高度工程化的 Token 架构。<br><sub>💡 `adobe/spectrum-tokens` 开源了严密的跨平台 Token Schema、元数据与自动化校验规范；配合 React Spectrum / React Aria 及 Sp…</sub> | `npm install @adobe/spectrum-tokens（组件层可搭配 `@adobe/react-spectrum` 或 `…` |
| 17 | [**Design Systems Repo**](https://designsystemsrepo.com/) | 平台人机规范与权威目录 | `Platform` | 强烈推荐 | —<br><sub>持续更新</sub> | 业内广受认可的设计系统全景资源目录与情报聚合站，持续整理全球头部团队公开的设计系统规范与工程经验。<br><sub>💡 按品牌案例、设计系统文档、专题文章、经典书籍、工具链与播客多维归档全球数百家企业的真实实践，是搭建团队设计系统前开展行业对标的首选入口。</sub> | `在线按分类浏览与检索全球企业级设计系统目录及方法论资料。` |
| 18 | [**Terrazzo（原 Cobalt UI）**](https://terrazzo.app/) ([GitHub](https://github.com/terrazzoapp/terrazzo)) | Design Tokens 标准与工具链 | `Tool` | 前沿追踪 | ⭐ 517<br><sub>2026-12-25</sub> | 新一代类型安全的 W3C DTCG 原生 Design Tokens 工具链与代码生成器，专为现代前端 CI/CD 与严格设计规范校验而打造。<br><sub>💡 由原 Cobalt UI 全面重构演进而来，作为 W3C DTCG 规范参考实现之一，提供高速解析、内置 Token 静态 Linter、宽色域色彩处理与插件化 CSS/Tailwind/…</sub> | `npm install -D @terrazzo/cli @terrazzo/plugin-css && npx tz build` |
| 19 | [**Awesome Design Systems**](https://github.com/alexpate/awesome-design-systems) | 平台人机规范与权威目录 | `Awesome List` | 进阶扩展 | ⭐ 26.6k<br><sub>2026-11-13</sub> | GitHub 高星社区维护的开源设计系统精选清单，覆盖国内外众多科技公司的公开设计语言、组件文档与源码链接。<br><sub>💡 以清晰徽标标注每个企业系统是否涵盖 Design Tokens、前端代码、品牌规范、语音语调与无障碍文档，便于按需快速检索高质量开源参考实现。</sub> | `访问 GitHub 仓库按企业或特性标签检索，并结合社区 PR 追踪新增开源系统。` |
| 20 | [**Arco Design**](https://arco.design/) ([GitHub](https://github.com/arco-design/arco-design)) | 国内大厂企业级设计系统 | `Design System` | 进阶扩展 | ⭐ 5.80k<br><sub>2026-12-16</sub> | 字节跳动开源的企业级中后台设计系统，围绕「组件库 + Design Lab 主题商店 + 物料平台」构建了完整的多业务线复用模型。<br><sub>💡 同时提供 React 与 Vue 双栈组件库，配套 Design Lab 云端可视化 Token 配置台与物料市场，支持多品牌主题包即时生成与按需下发；尽管社区节奏放缓，其双栈架构与主题平…</sub> | `npm install @arco-design/web-react（Vue 技术栈对应 `@arco-design/web-vue`）` |
| 21 | [**Adobe Leonardo**](https://leonardocolor.io/) ([GitHub](https://github.com/adobe/leonardo)) | 原子 Token 与色彩系统 | `Tool` | 进阶扩展 | ⭐ 2.23k<br><sub>2026-07-08</sub> | Adobe 开源的对比度驱动自适应色彩系统与 JS 算法库，面向需要严格满足无障碍对比度与多主题色板计算的团队。<br><sub>💡 支持以目标 WCAG 2.x 或 APCA 对比度数值为约束、通过算法生成自适应多主题色阶，支持色盲模拟评估，并可直接导出 JSON/CSS Tokens 供工程集成。</sub> | `npm install @adobe/leonardo-contrast-colors（或直接访问 leonardocolor.io 在线…` |

## 📥 未来更新留空区 & 重点追踪方向

以下槽位专门预留给后续迭代与每周定时巡检任务，欢迎通过 Issue 或 PR 补充归档：

- [ ] 跟踪 W3C DTCG 规范 2026+ 迭代：重点关注 Multi-theme Resolver 模块深化、Design Tools 原生导入导出兼容性（Figma / Penpot / Sketch）以及 Typography/Motion 复合 Token 扩展。
- [ ] 追踪 AI Agent 与设计系统融合趋势：重点收录 Figma MCP Server + Code Connect 协同工作流、面向 LLM 的 Design System llms.txt / Token Schema 规范与自动合规审计工具。
- [ ] 关注宽色域与感知对比度标准演进：持续追踪 OKLCH、Display P3 与 APCA（WCAG 3 候选算法）在主流 Token 生成器及浏览器原生 `color-mix()` / `light-dark()` 中的落地实践。
- [ ] 监测企业级设计系统向 Web Components 与零运行时 CSS 的收敛：重点关注 Shopify Polaris、Adobe Spectrum 2、IBM Carbon Web Components 与 Ant Design v6 `zeroRuntime` 演进。
- [ ] 补齐跨端交互新范式的 Web 适配方案：跟踪 Google Material 3 Expressive 动态形状/物理弹簧动效与 Apple Liquid Glass 材质规范在 Web CSS/WebGL 中的标准化转译资源。
- [ ] 扩充国内与垂直领域高潜力子类目：计划补充 Tencent TDesign、Element Plus、Vant、shadcn/ui 风格 Token 主题生态（如 Tailwind CSS v4 `@theme` 结合 DTCG）等精选条目。
- [ ] 建立 DesignOps 治理与度量指标巡检清单：定期检索 Token 覆盖率扫描器、样式漂移（Style Drift）CI 门禁、自动化视觉回归与多品牌主题回归测试工具。

### ✍️ 手动留空占位槽（可直接复制扩充）

| 名称 | 链接 | 子分类 | 类型 | 一句话亮点 | 状态 |
| :--- | :--- | :--- | :--- | :--- | :-: |
| `<!-- 待补充条目 1 -->` | `https://...` | — | — | — | 🟡 待录入 |
| `<!-- 待补充条目 2 -->` | `https://...` | — | — | — | 🟡 待录入 |
