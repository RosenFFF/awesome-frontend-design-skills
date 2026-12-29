# 09. 无障碍 (a11y)、UX 法则与界面设计审计

[← 返回主索引](../README.md) · [📋 全量扁平索引](../INDEX.md) · [🌐 在线可视化门户](https://rosenfff.github.io/awesome-frontend-design-skills/#cat=a11y-ux-audit) · [📥 待补充留空区](../BACKLOG.md)

> 聚焦前端无障碍 (a11y) 合规标准、自动化审计工具链、UX 认知心理学法则与界面设计走查体系，覆盖从 WCAG 2.2 / WAI-ARIA APG、axe-core / Playwright / Storybook / Guidepup 工程化门禁，到 Laws of UX / Refactoring UI / Checklist Design 设计规范，以及 2025-2026 年 Vercel Web Interface Guidelines、Chrome DevTools MCP 等 AI Agent 实时界面审计前沿生态。

**本专题统计**：收录 **18** 条精选资源 ｜ GitHub 累计 **57,227** Stars ｜ 预留追踪槽位 **7** 个

## 🧭 专题深度综述与选型指南

### 核心全景概览

现代前端界面的工程质量由**无障碍合规 (a11y)**、**UX 认知体验法则**与**视觉交互精细度审计**三大支柱构成。在合规侧，**WCAG 2.2** 已成为全球无障碍基准（如欧美 EAA/ADA 合规），重点强化焦点不被遮挡、24×24 CSS 像素最小触控目标与无障碍身份认证，而 **WCAG 3.0** 与 **APCA** 感知对比度算法正引领下一代可读性标准。在设计侧，**Laws of UX**、**NN/g 十大启发式原则**、**Refactoring UI** 与 **Checklist Design** 将抽象的“好用与好看”沉淀为可量化检查的交互与视觉层级准则。2025-2026 年的最大范式演进在于 **AI Agent 驱动的实证审计**：以 **Vercel Web Interface Guidelines**、`web-quality-skills` 与 **Chrome DevTools MCP** 为代表，将静态规则与真实浏览器无障碍树、焦点流及 Lighthouse 诊断接入编码闭环。

### 分阶段工具选型与能力对比

| 研发阶段 | 代表工具 / 规范 | 核心检测能力 | 典型盲区 |
| :--- | :--- | :--- | :--- |
| 设计与规范 | Laws of UX / Refactoring UI / Component Gallery / Checklist Design | 信息层级、认知负荷、组件全状态（空/错/载）覆盖 | 缺乏代码级语义校验 |
| 编码左移 | `eslint-plugin-jsx-a11y` / WAI-ARIA APG / Inclusive Components | JSX 静态语义、标签关联、原生键盘模式参考 | 无法计算最终 CSS 对比度与动态焦点 |
| 组件与 CI 门禁 | Storybook `addon-a11y` + Vitest / Playwright + `axe-core` / Pa11y | 真实渲染 DOM 扫描、WCAG 2.2 规则回归拦截 | 难以判定读屏听感与逻辑 Tab 顺序 |
| 人工与 AI 深度审计 | Accessibility Insights / Guidepup / Chrome DevTools MCP / Vercel Guidelines | 键盘 Tab 路径可视化、真机读屏验证、微交互与文案细节审查 | 执行成本较高，需重点覆盖核心转化路径 |

### 最佳实践与高频避坑

- **破除“自动化 100% 合规”幻觉**：`axe-core` 等引擎约可稳定捕获 30%–50% 的 WCAG 问题（主打零误报），键盘陷阱、逻辑阅读顺序、语义准确性与认知负担必须结合 **Accessibility Insights FastPass** 与 **Guidepup** 进行人工与读屏验收。
- **恪守 ARIA 第一法则**：优先使用原生 `<button>`、`<a>`、`<dialog>` 与 `<label>`；错误的 ARIA 角色往往比不加 ARIA 更破坏辅助技术体验，复杂控件须严格对照 **WAI-ARIA APG** 实现键盘映射。
- **Pa11y 引擎避坑**：其默认 `htmlcs` 运行器对 WCAG 2.2 支持滞后，生产 CI 务必在配置中显式指定 `"runners": ["axe"]` 或双引擎并用。
- **将表单与微交互纳入代码评审**：落地 **Vercel Web Interface Guidelines**——严禁屏蔽粘贴事件、确保骨架屏防布局偏移 (CLS)、使用 `tabular-nums` 对齐数值并提供明确可操作的错误修复引导。

## ⚡ 实操落地路线

1. 设计评审阶段对照 Laws of UX、NN/g 十大启发式原则与 Checklist Design 走查核心信息层级与空/错/载全状态，并参考 Component Gallery 统一组件语义命名
2. 编码阶段启用 eslint-plugin-jsx-a11y 推荐或严格规则，优先编写原生语义 HTML，复杂富交互控件严格依照 WAI-ARIA APG 与 Inclusive Components 实现键盘导航
3. 组件与集成测试阶段在 Storybook 集成 @storybook/addon-a11y 与 @storybook/addon-vitest，同时在 Playwright E2E 关键路径中引入 @axe-core/playwright 拦截 wcag22aa 违规
4. CI 发布门禁配置 Pa11y（显式启用 axe 运行器）与 Lighthouse 自动化回归，并对深色模式和核心字体色阶结合 APCA 算法校验感知对比度
5. 上线前使用 Microsoft Accessibility Insights FastPass 人工巡检 Tab 焦点顺序与键盘可达性，核心高优流程辅以 Guidepup 读屏测试及 Vercel Web Interface Guidelines / Chrome DevTools MCP AI 实证终审

## 🗺️ 领域生态图谱

```mermaid
flowchart LR
    A["设计与UX走查 (Laws of UX / Refactoring UI / Checklist Design)"] --> B["编码左移 (WAI-ARIA APG / eslint-plugin-jsx-a11y)"]
    B --> C["组件与E2E门禁 (Storybook a11y + Vitest / Playwright + axe-core)"]
    C --> D["CI批量巡检 (Pa11y / Lighthouse)"]
    D --> E["人工与读屏验证 (Accessibility Insights / Guidepup)"]
    E --> F["AI实时浏览器审计 (Vercel Guidelines / Chrome DevTools MCP)"]
    F -.->|"发现缺陷并闭环修复"| B
```

## 📚 精选索引表（共 18 条）

| # | 名称与链接 | 子分类 | 类型 | 推荐度 | Stars / 更新 | 核心简介与亮点 | 快速上手 / 安装 |
| :-: | :--- | :--- | :--- | :-: | :--- | :--- | :--- |
| 1 | [**axe-core**](https://github.com/dequelabs/axe-core) | 自动化审计引擎 | `Framework` | 必看核心 | ⭐ 8.09k<br><sub>2026-12-24</sub> | Deque Systems 开源的行业事实标准 Web 无障碍自动化检测引擎，支持在真实 DOM、单测、E2E 与浏览器扩展中高效识别程序化 WCAG 违规。<br><sub>💡 业界公认的底层自动化无障碍规则引擎（驱动 Lighthouse、Playwright a11y、Storybook addon-a11y 等众多工具），秉持零误报 (Zero False…</sub> | ``npm install --save-dev axe-core`；在浏览器或测试上下文调用 `axe.run(context, { ru…` |
| 2 | [**eslint-plugin-jsx-a11y**](https://github.com/jsx-eslint/eslint-plugin-jsx-a11y) | 静态代码分析 | `Tool` | 必看核心 | ⭐ 3.63k<br><sub>2026-01-06</sub> | 针对 JSX/React 语法树的静态 AST 无障碍检查插件，将语义与交互规范前置至 IDE 实时提示与 Git Pre-commit 检查环节。<br><sub>💡 在开发者敲代码与提交 Commit 阶段即时拦截缺失 `alt`、无效 ARIA 属性、非交互元素绑定点击事件缺失键盘监听、表单控件缺少 Label 等低级错误，是前端“无障碍左移 (Sh…</sub> | ``npm install --save-dev eslint-plugin-jsx-a11y`，在 ESLint Flat Config…` |
| 3 | [**Vercel Web Interface Guidelines**](https://github.com/vercel-labs/web-interface-guidelines) | AI Agent 界面规范与审计 | `Agent Skill` | 必看核心 | ⭐ 1.56k<br><sub>2026-10-05</sub> | Vercel Labs 开源的现代 Web 界面工程与微交互规范库，并已封装为可被 AI 编程智能体直接调用的自动化代码审计技能。<br><sub>💡 提炼了极高密度的生产级 UI/UX 硬性准则（如严禁阻止输入框粘贴、表单类型与 `autocomplete` 完整标注、优先内联提示而非 Tooltip、骨架屏防偏移、`tabular-n…</sub> | `运行 `npx skills add https://github.com/vercel-labs/agent-skills --skil…` |
| 4 | [**WAI-ARIA Authoring Practices Guide (APG)**](https://www.w3.org/WAI/ARIA/apg/) ([GitHub](https://github.com/w3c/aria-practices)) | 无障碍标准与规范 | `Guide` | 必看核心 | ⭐ 1.38k<br><sub>2026-12-28</sub> | W3C 官方维护的 WAI-ARIA 交互设计模式权威指南，系统规范了现代 Web 复杂控件的语义结构、键盘导航协议与屏幕阅读器播报行为。<br><sub>💡 提供 Dialog、Combobox、Tabs、Accordion、Menu、Tree View 等数十种复杂富交互组件的权威 ARIA 角色/状态映射、标准键盘快捷键约定及可运行代码范例…</sub> | `开发或自研设计系统基础组件前直接查阅对应 Pattern 页面的 Keyboard Interaction 与 WAI-ARIA Role…` |
| 5 | [**Playwright Accessibility Testing (@axe-core/playwright)**](https://playwright.dev/docs/accessibility-testing) ([GitHub](https://github.com/dequelabs/axe-core-npm)) | 端到端自动化测试 | `Workflow` | 必看核心 | ⭐ 751<br><sub>2026-12-23</sub> | Playwright 官方推荐的端到端无障碍测试工作流，结合 `@axe-core/playwright` 在真实用户旅程与动态交互状态中自动拦截 WCAG 回归。<br><sub>💡 可在真实多浏览器内核中先驱动复杂交互（打开模态框、展开下拉菜单、触发表单校验态、切换暗黑主题），再对当前动态 DOM 状态执行局部或整页 `AxeBuilder` 扫描与差异快照断言，彻底…</sub> | ``npm install -D @axe-core/playwright`，在测试中使用 `await new AxeBuilder({…` |
| 6 | [**10 Usability Heuristics for User Interface Design**](https://www.nngroup.com/articles/ten-usability-heuristics/) | 启发式可用性评估 | `Guide` | 必看核心 | —<br><sub>行业基石 (持续修订，UX 启发式审计…</sub> | Nielsen Norman Group 提出的十条经典界面可用性启发式法则，构成近三十年来全球 UX 评估与界面审计最权威的方法论基石。<br><sub>💡 确立了系统状态可见性、贴合现实世界、用户控制与自由、一致性与标准、防错优于纠错、识别优于回忆、灵活高效、极简美学、错误诊断恢复及帮助文档十大经典启发式评估维度，是开展低成本专家走查 (He…</sub> | `组建 3–5 名跨职能评审者，围绕核心用户路径逐项对照十大启发式原则打分并按严重级别 (0–4) 排序输出 UX 审计报告。` |
| 7 | [**Laws of UX**](https://lawsofux.com/) | UX 认知心理学法则 | `Platform` | 必看核心 | —<br><sub>持续更新 (全球 UX 认知法则标杆参…</sub> | 设计师与前端工程师必备的 UX 心理学原则百科，将人因工程与认知心理学研究成果转化为直观可落地的界面设计法则。<br><sub>💡 提炼菲茨定律 (Fitts's Law)、希克定律 (Hick's Law)、雅各布定律、米勒定律、格式塔接近性/相似性原则、多尔蒂阈值 (<400ms 响应) 与峰终定律等 30 余条核…</sub> | `在原型评审与设计走查中，将具体体验问题映射到对应 UX 定律（如选项过多违背希克定律、主按钮过小违背菲茨定律）以提供客观论据。` |
| 8 | [**WCAG 2.2 (Web Content Accessibility Guidelines 2.2)**](https://www.w3.org/TR/WCAG22/) | 无障碍标准与规范 | `Guide` | 必看核心 | —<br><sub>W3C Recommendation…</sub> | W3C 发布的现行 Web 内容无障碍指南正式推荐标准，围绕可感知、可操作、可理解、健壮性 (POUR) 四大原则定义可测试的 A/AA/AAA 合规门槛。<br><sub>💡 在 WCAG 2.1 基础上新增 9 条成功标准（重点强化焦点不被遮挡、焦点外观、拖拽替代、24×24px 最小目标尺寸与无障碍身份认证），同时废弃过时的 4.1.1 解析条款，是现行国际…</sub> | `作为工程验收与 CI 规则标签基准（如在 axe-core 中指定 `wcag22aa`），建议对照 W3C Quick Referenc…` |
| 9 | [**Web.dev Learn Accessibility**](https://web.dev/learn/accessibility) | 系统化学习教程 | `Guide` | 必看核心 | —<br><sub>持续更新 (Google 官方免费权威…</sub> | Google web.dev 出品的免费现代 Web 无障碍系统课程，由浅入深覆盖从基础语义到复杂交互与测试验收的全链路知识体系。<br><sub>💡 以工程实战视角拆解语义化 HTML、文档结构、键盘焦点、色彩对比度、ARIA、表单、音视频字幕、动效减弱 (`prefers-reduced-motion`) 与自动化/手工测试方法，每节…</sub> | `直接在线按模块学习，建议作为前端团队新成员 Onboarding 与建立统一无障碍工程认知的必修教材。` |
| 10 | [**Google Lighthouse**](https://github.com/GoogleChrome/lighthouse) | 综合质量与页面审计 | `Tool` | 强烈推荐 | ⭐ 31.5k<br><sub>2026-12-29</sub> | Google 开源的自动化网页质量综合审计平台，提供涵盖无障碍、性能、最佳实践与 SEO 的量化打分与可执行修复建议。<br><sub>💡 内置基于 `axe-core` 的 Accessibility 专项评分体系，并与 Performance (CWV)、SEO、Best Practices 统一输出可视化报告；支持 De…</sub> | ``npx lighthouse https://example.com --only-categories=accessibility -…` |
| 11 | [**Pa11y**](https://github.com/pa11y/pa11y) | CI/CD 与命令行审计 | `Tool` | 强烈推荐 | ⭐ 4.62k<br><sub>2026-12-26</sub> | 基于 Headless Chrome 的开源命令行与 CI 自动化无障碍测试工具套件，支持可插拔多引擎 (`axe` / `htmlcs`) 批量扫描整站页面。<br><sub>💡 提供开箱即用的 CLI、Node.js API 与批量路由回归工具 `pa11y-ci`，支持模拟登录/点击前置动作与阈值门禁；实战中推荐显式配置 `"runners": ["axe"]`…</sub> | ``npm install -g pa11y` 后运行 `pa11y --runner axe https://example.com`，或…` |
| 12 | [**The A11Y Project**](https://www.a11yproject.com/) ([GitHub](https://github.com/a11yproject/a11yproject.com)) | 社区核查清单与知识库 | `Platform` | 强烈推荐 | ⭐ 3.92k<br><sub>2026-11-09</sub> | 由开源社区长期共建的数字无障碍知识与工具门户，以极高易读性的 WCAG 落地核查清单和高质量实践指南闻名。<br><sub>💡 将晦涩的 WCAG 规范翻译为前端与设计师可直接勾选执行的“A11Y Project Checklist”，并汇集了覆盖屏幕阅读器使用指南、无障碍模式范例、色彩工具与社区实战文章的精选目录。</sub> | `在版本发布前的 QA/设计走查环节直接打开官网 Checklist 页面逐项核验内容结构、键盘、图片、表单与移动端适配项。` |
| 13 | [**Microsoft Accessibility Insights for Web**](https://github.com/microsoft/accessibility-insights-web) | 浏览器扩展与人工核验 | `Tool` | 强烈推荐 | ⭐ 964<br><sub>2026-12-28</sub> | 微软开源的 Chrome/Edge 无障碍深度审计扩展，将 `axe-core` 自动扫描与结构化人工核验引导无缝结合。<br><sub>💡 独创“FastPass”两步极速排查（自动化扫描 + 可视化 Tab Stops 焦点路径编号连线）以及覆盖 WCAG 全部手工条款的 Guided Assessment 引导流程，是打通…</sub> | `在 Chrome / Edge 商店安装 Accessibility Insights for Web 扩展，打开目标页面启动 FastP…` |
| 14 | [**Inclusive Components**](https://inclusive-components.design/) ([GitHub](https://github.com/Heydon/Inclusive-Components)) | 无障碍组件设计模式 | `Guide` | 强烈推荐 | ⭐ 28<br><sub>2018-06-05</sub> | 知名无障碍专家 Heydon Pickering 打造的包容性组件设计指南，从底层 HTML/CSS/ARIA 原理出发手把手构建健壮的通用界面模式。<br><sub>💡 以“渐进增强 + 极简可靠”为哲学，深度剖析开关按钮、卡片、折叠面板、待办列表、数据表格、主题切换器、通知提示与弹窗等高频 UI 组件的设计取舍，深刻揭示为何过度工程化的 JS/ARIA…</sub> | `在线阅读各组件深度解析文章，并可参考配套 GitHub 仓库源码提取无障碍且不依赖特定框架的组件交互骨架。` |
| 15 | [**Checklist Design**](https://www.checklist.design/) | UI/UX 设计审计清单 | `Platform` | 强烈推荐 | —<br><sub>持续更新 (行业广泛采用的 UI/UX…</sub> | 面向产品设计师与前端工程师的最佳实践核查清单库，覆盖高频界面元素、核心业务流与边缘交互状态的完整性审计。<br><sub>💡 按网站页面（登录、定价、404、结账）、核心组件（按钮、表单、表格、弹窗、Toast）、关键用户流与暗色/空状态等维度拆解细粒度检查项，专治真实业务开发中极易遗漏的边界状态与体验断点。</sub> | `在前端提测与设计验收前，按所开发页面类型调取对应 Checklist 逐项核对加载态、错误态、空数据态与响应式微细节。` |
| 16 | [**Refactoring UI**](https://refactoringui.com) | 实用界面视觉与重构方法论 | `Guide` | 强烈推荐 | —<br><sub>常青标杆 (面向前端工程师最具影响力的…</sub> | Tailwind CSS 创始团队打造的开发者向界面设计实战方法论，系统拆解视觉层级、排版、留白、色彩与组件重构的工程化技巧。<br><sub>💡 摒弃空泛美学理论，用大量“改前 vs 改后”对照案例传授可工程化的视觉决策策略：通过字重与色彩建立层级而非仅放大字号、减少边框依赖改用留白与微妙阴影、构建 9 阶色板与语义化间距系统、合理…</sub> | `将书中视觉层级、留白节奏、表单排布与图标尺寸原则内化为团队前端 UI Review 清单与 Tailwind CSS Design Tok…` |
| 17 | [**APCA (Accessible Perceptual Contrast Algorithm / apca-w3)**](https://github.com/Myndex/apca-w3) | 色彩对比度与前沿标准 | `GitHub Repo` | 前沿追踪 | ⭐ 221<br><sub>2026-05-06</sub> | 面向自发光屏幕与下一代 WCAG 3.0 标准的感知色彩对比度开源算法实现，提供更贴近人类视觉生理机制的可读性量化评估。<br><sub>💡 突破 WCAG 2.x 简单亮度比公式对深色模式与字重不敏感的局限，引入人眼视觉感知、极性（深底浅字 vs 浅底深字）、字号与字重权重计算 Lc 感知对比度，已成为 WCAG 3.0 草案…</sub> | ``npm install apca-w3`，可在 Design Tokens 构建脚本或色彩系统校验中调用 `calcAPCA(textC…` |
| 18 | [**Guidepup**](https://github.com/guidepup/guidepup) | 屏幕阅读器自动化测试 | `Framework` | 进阶扩展 | ⭐ 616<br><sub>2026-12-22</sub> | 面向屏幕阅读器的自动化测试驱动框架，使研发团队能够在 Playwright/Jest 中以代码方式验证真实的听觉播报与辅助技术导航体验。<br><sub>💡 弥补传统 DOM 规则扫描无法感知“读屏实际播报内容”的重大盲区，既支持在 E2E 中驱动真实 macOS VoiceOver、Windows NVDA 与 Linux Orca，也提供轻…</sub> | ``npm install --save-dev @guidepup/guidepup @guidepup/playwright`（或 `@…` |

## 📥 未来更新留空区 & 重点追踪方向

以下槽位专门预留给后续迭代与每周定时巡检任务，欢迎通过 Issue 或 PR 补充归档：

- [ ] 持续追踪 W3C WCAG 3.0 (Working Draft) 评分模型演进及 APCA 感知对比度算法在浏览器 DevTools 与设计工具中的标准化落地进展
- [ ] 跟进 2025-2026 欧洲无障碍法案 (EAA) 与全球无障碍监管合规动态，补充跨区域合规检查清单与 VPAT/ACR 自动化报告工具
- [ ] 扩充 AI Agent 驱动的视觉与 UX 启发式自动审查评测基准 (Benchmark) 及基于 Chrome DevTools MCP / Playwright MCP 的自动修复闭环案例
- [ ] 关注 CSS Color Module Level 5 (`contrast-color()`)、`prefers-contrast`、`prefers-reduced-transparency` 与 Open UI / 原生 Popover API 对传统 ARIA 复杂模式的简化替代
- [ ] 补充面向多模态、低视力放大 (400% Reflow)、认知无障碍 (COGA) 及深色模式 Design Tokens 级自动对比度门禁的开源工具
- [ ] 定时巡检主流组件无障碍原语库 (React Aria / Radix UI / Ark UI / Base UI) 与 `axe-core`、`@storybook/addon-vitest` 对 WCAG 2.2+ 新规则的兼容更新
- [ ] 新增移动端 Web 与混合应用触控目标尺寸、手势替代方案及移动屏幕阅读器 (TalkBack / VoiceOver iOS) 自动化审计子类目

### ✍️ 手动留空占位槽（可直接复制扩充）

| 名称 | 链接 | 子分类 | 类型 | 一句话亮点 | 状态 |
| :--- | :--- | :--- | :--- | :--- | :-: |
| `<!-- 待补充条目 1 -->` | `https://...` | — | — | — | 🟡 待录入 |
| `<!-- 待补充条目 2 -->` | `https://...` | — | — | — | 🟡 待录入 |
