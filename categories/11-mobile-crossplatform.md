# 11. 移动端 Web/PWA 与跨端原生 UI 设计

[← 返回主索引](../README.md) · [📋 全量扁平索引](../INDEX.md) · [🌐 在线可视化门户](https://rosenfff.github.io/awesome-frontend-design-skills/#cat=mobile-crossplatform) · [📥 待补充留空区](../BACKLOG.md)

> 覆盖 2025-2026 移动端 Web/PWA、React Native / Expo 原生跨端、新兴双线程原生引擎（Lynx）及 Tauri v2 轻量桌面与移动跨端 UI 的完整技术图谱，聚焦 120 FPS 手势动效、Tailwind v4 样式编译与平台原生体验。

**本专题统计**：收录 **20** 条精选资源 ｜ GitHub 累计 **353,130** Stars ｜ 预留追踪槽位 **7** 个

## 🧭 专题深度综述与选型指南

## 全景概览

2025—2026 年，移动端 Web/PWA 与跨端原生 UI 生态已完成从「能跑通」向「**原生级质感（Native Feel）**」的代际跃迁。一方面，React Native 全面迈入 **New Architecture（Fabric + JSI）** 默认时代，**Expo（含已合入主仓的 Expo Router）** 成为绝对开发底座；**Reanimated 4** 带来 Web 标准的 CSS Animations/Transitions，**@expo/ui** 更是打通了 JSX 直出 **SwiftUI（含 Liquid Glass 材质）** 与 **Jetpack Compose** 的最后一公里，而字节跳动开源的 **Lynx** 则以双线程架构切入超高性能原生渲染赛道。另一方面，样式引擎正围绕 **Tailwind CSS v4** 重构（**Uniwind**、**Unistyles v3** 与 **NativeWind** 同台竞技），推动 **React Native Reusables**、**HeroUI Native**、**gluestack-ui** 等现代组件库爆发。在 Web-First 与桌面端，**Capacitor + Ionic/Konsta UI + Vaul + PWABuilder** 夯实了轻量化触达，**Tauri v2** 凭借 Rust 与系统 WebView 成为兼顾桌面与移动端的轻量客户端首选。

## 四大技术路线对比

| 技术路线 | 代表组合 | 核心优势 | 适用场景 |
| :--- | :--- | :--- | :--- |
| **Expo 原生跨端** | Expo Router + Reanimated 4 + Uniwind/NativeWind + `@expo/ui` + Zeego/Burnt | 真原生渲染、120 FPS 手势、可直调 SwiftUI/Compose 与硬件能力 | 主力 C 端 App、高交互复杂度与强原生体验产品 |
| **新兴原生双线程** | Lynx (ReactLynx) + `@lynx-js/lynx-ui` | 主/后台线程物理隔离，Web CSS 写法直出原生节点 | 重动效信息流、电商/内容消费级高频列表页面 |
| **Mobile Web / PWA & 混合** | Vite/Next.js + Vaul + Konsta UI/Ionic + Capacitor + PWABuilder | 一套 Web 代码直达浏览器与双端商店，研发与发版成本最低 | 内容型、工具型、已有成熟 Web 端需快速移动化产品 |
| **Rust 轻量桌面/全端** | Tauri v2 + Web UI (shadcn/ui / HeroUI) + `plugins-workspace` | MB 级安装包、极低内存、细粒度安全模型，支持桌面+移动 | 效率工具、AI 本地客户端、开发者工具与跨端专业软件 |

## 最佳实践与避坑提示

1. **优先拥抱原生系统微件而非 JS 拟态**：菜单用 **Zeego**、提示用 **Burnt**、底部抽屉用 **Gorhom Bottom Sheet**（Web 端用 **Vaul**）、iOS 系统控件与毛玻璃优先评估 **`@expo/ui`**，可显著消除「跨端塑料感」。
2. **确认 New Architecture 与样式方案匹配**：**Reanimated 4** 与 **FlashList v2** 强依赖 New Architecture；若新项目直接选用 Tailwind v4，建议重点评估 **Uniwind + HeroUI Native / RN Reusables**，高频动态主题或性能敏感页可采用 **Unistyles**。
3. **重列表场景警惕默认 FlatList 掉帧**：聊天流、瀑布流与动态变高长列表务必切换至 **Shopify FlashList v2**（免估算高度）或纯 TS 的 **Legend List**。
4. **Mobile Web 与 Tauri 的原生化细节治理**：移动端网页必须处理 `100dvh` 视口跳动、`env(safe-area-inset-*)` 刘海屏安全区、`touch-action` 手势冲突与 iOS 点击高亮；Tauri/Capacitor 则需防范不同系统版本 WebView（尤其是低版本 Android System WebView）的 CSS 特性兼容差异。

## ⚡ 实操落地路线

1. 明确目标端与体验边界：高交互原生 App 选 Expo (New Architecture)，轻量 Web 复用选 Capacitor/PWA，桌面优先全端选 Tauri v2。
2. 初始化工程底座：移动端使用 create-expo-app 搭建 Expo Router 文件路由并确认开启 New Architecture；混合/桌面端初始化 Vite + Capacitor 或 create-tauri-app。
3. 确立样式引擎与设计系统：按团队习惯配置 NativeWind / Uniwind (Tailwind v4) 或 Tamagui / Unistyles，并引入 RN Reusables、HeroUI Native、gluestack-ui 或 Konsta UI。
4. 接入原生级交互与反馈原语：装配 Reanimated 4、Gesture Handler、Gorhom Bottom Sheet（Web 端用 Vaul），并用 Zeego、Burnt 或 @expo/ui 替换简陋的 JS 拟态组件。
5. 补齐工程化性能与平台能力：长列表替换为 FlashList v2 / Legend List；PWA 通过 PWABuilder 校验 Manifest 与离线缓存；Tauri/Capacitor 按最小权限原则注册原生插件。
6. 真机全链路质感验收：在低端 Android 与 iOS 真机实测 120 FPS 手势跟手度、键盘避让、安全区适配、暗黑模式及无障碍（VoiceOver/TalkBack）支持。

## 🗺️ 领域生态图谱

```mermaid
flowchart TD
  Start["移动端与跨端 UI 架构选型 (2025-2026)"] --> Q1{"核心交互与原生体验诉求"}
  Q1 -->|"极致原生手感与 120 FPS 手势"| RN["React Native / Expo (New Architecture)"]
  Q1 -->|"超大规模高帧率消费端 / Web CSS 习惯"| Lynx["Lynx (ReactLynx 双线程原生引擎)"]
  Q1 -->|"Web 资产复用 / 轻量触达 / 离线安装"| Web["Mobile Web / PWA / Capacitor"]
  Q1 -->|"桌面端优先 + 兼顾移动端轻量包体"| Tauri["Tauri v2 (Rust + 系统 WebView)"]
  RN --> RNStyle["样式层: NativeWind / Uniwind / Unistyles"]
  RN --> RNUI["组件层: Tamagui / gluestack-ui / RN Reusables / HeroUI Native / Paper"]
  RN --> RNNative["原生质感层: Reanimated 4 + Gesture Handler + @expo/ui + Zeego + Burnt + Bottom Sheet"]
  Web --> WebUI["UI 与交互: Ionic / Konsta UI / Vaul"]
  Web --> WebShip["工程与分发: PWABuilder / Capacitor 原生封装"]
  Tauri --> TauriUI["前端 UI: React/Vue/Svelte + shadcn/ui 或 HeroUI"]
  Tauri --> TauriCore["系统能力: tauri-apps/plugins-workspace"]
```

## 📚 精选索引表（共 20 条）

| # | 名称与链接 | 子分类 | 类型 | 推荐度 | Stars / 更新 | 核心简介与亮点 | 快速上手 / 安装 |
| :-: | :--- | :--- | :--- | :-: | :--- | :--- | :--- |
| 1 | [**Tauri v2 (桌面与跨端 Web UI 生态)**](https://github.com/tauri-apps/tauri) | Rust 轻量桌面与跨端 WebView 生态 | `Framework` | 必看核心 | ⭐ 114.3k<br><sub>2026-12-28</sub> | 以 Rust 为安全核心、复用系统原生 WebView（WRY）的新一代跨端桌面与移动应用框架，让前端团队用现代 Web UI 生态构建超低内存占用、极致轻量的原生感客户端。<br><sub>💡 Tauri v2 正式支持 macOS/Windows/Linux 桌面端与 iOS/Android 移动端全平台构建；前端完全框架无关（可自由搭配 React/Vue/Svelte +…</sub> | `npm create tauri-app@latest` |
| 2 | [**Expo & Expo Router**](https://github.com/expo/expo) | 跨端应用框架与原生渲染底座 | `Framework` | 必看核心 | ⭐ 54.3k<br><sub>2026-12-28</sub> | React Native 生态的事实标准全栈应用框架与通用文件系统路由方案，提供从本地开发、原生模块（CNG）到 EAS 云端构建与 OTA 更新的一体化跨端开发体验。<br><sub>💡 原独立仓库 expo/router 已于 2025 年 3 月归档并合入 expo/expo Monorepo（packages/expo-router）；全面默认开启 New Archi…</sub> | `npx create-expo-app@latest my-app` |
| 3 | [**Capacitor**](https://github.com/ionic-team/capacitor) | 移动端 Web、PWA 与混合容器生态 | `Framework` | 必看核心 | ⭐ 17.4k<br><sub>2026-12-28</sub> | 现代 Web 原生跨端运行时，能够将现有移动端 Web 或 PWA 项目直接打包为可上架 App Store / Google Play 的 iOS 与 Android 原生应用，是 Web-first 混合跨端的首选底座。<br><sub>💡 不绑定特定前端框架（兼容 React/Vue/Svelte/Angular/Vite），通过标准插件桥接调用相机、生物识别、本地文件系统与推送等原生能力，且直接保留 Xcode 与 And…</sub> | `npm install @capacitor/core @capacitor/cli && npx cap init` |
| 4 | [**React Native Reanimated**](https://github.com/software-mansion/react-native-reanimated) | 原生级动效、手势与交互微件 | `Framework` | 必看核心 | ⭐ 11.2k<br><sub>2026-12-28</sub> | React Native 旗舰级 UI 线程动画引擎，支持 60-120 FPS 丝滑交互动效，在 v4 版本打通了 Web CSS 关键帧过渡语法与 Worklet 连续手势物理动画。<br><sub>💡 Reanimated 4 严格基于 React Native New Architecture (Fabric)，将 Worklet 运行时拆分为独立包 react-native-work…</sub> | `npx expo install react-native-reanimated react-native-worklets` |
| 5 | [**NativeWind**](https://github.com/nativewind/nativewind) | 跨端样式引擎与原子化 CSS | `Tool` | 必看核心 | ⭐ 8.15k<br><sub>2026-12-14</sub> | React Native 生态普及率最高的 Tailwind CSS 通用样式编译器与运行时，帮助 Web 前端团队以零心智切换成本编写跨 iOS、Android 和 Web 的统一原子化样式。<br><sub>💡 通过构建期样式编译与轻量运行时，将标准 Tailwind CSS className 写法带入 iOS/Android 原生 StyleSheet 与 Web 端，生态插件与第三方组件库兼…</sub> | `npx expo install nativewind tailwindcss` |
| 6 | [**React Native Gesture Handler**](https://github.com/software-mansion/react-native-gesture-handler) | 原生级动效、手势与交互微件 | `Framework` | 必看核心 | ⭐ 6.82k<br><sub>2026-12-28</sub> | 面向 React Native 的原生平台触摸与手势识别系统，直接调用 iOS UIGestureRecognizer 与 Android 原生触摸机制，是实现不掉帧移动端原生交互的必备底层库。<br><sub>💡 完全绕过传统 JS 触摸事件桥接，通过 GestureDetector 声明式组合点击、拖拽、捏合、滑动与长按等复合手势；安装 Reanimated 时默认自动绑定至 UI 线程执行。</sub> | `npx expo install react-native-gesture-handler` |
| 7 | [**Ionic Framework**](https://github.com/ionic-team/ionic-framework) | 移动端 Web、PWA 与混合容器生态 | `Design System` | 强烈推荐 | ⭐ 52.9k<br><sub>2026-12-28</sub> | 历经长期验证的跨端移动端 Web UI 组件框架，为 React、Vue 和 Angular 开发者提供覆盖导航、转场、动作表与表单的拟真原生体验组件。<br><sub>💡 基于 Web Components 构建，内置平台自适应渲染引擎：同一套代码在 iOS 自动呈现 Cupertino 视觉与转场动画，在 Android 自动切换为 Material De…</sub> | `npm install -g @ionic/cli && ionic start myApp tabs` |
| 8 | [**React Native Paper**](https://github.com/callstack/react-native-paper) | 跨端组件库与设计系统 | `Design System` | 强烈推荐 | ⭐ 14.5k<br><sub>2026-12-22</sub> | 由 React Native 核心贡献团队 Callstack 维护的老牌高可靠 Material Design 跨端组件库，适合企业级应用与需要开箱即用规范体验的团队快速交付。<br><sub>💡 严格遵循 Google Material Design 3（Material You）视觉与交互规范，提供 30+ 经生产验证的表单、导航、弹窗与反馈组件，开箱即支持动态取色主题与 RTL…</sub> | `npm install react-native-paper react-native-safe-area-context` |
| 9 | [**Tamagui**](https://github.com/tamagui/tamagui) | 跨端组件库与设计系统 | `Design System` | 强烈推荐 | ⭐ 14.4k<br><sub>2026-12-26</sub> | 集样式系统、跨端静态优化编译器与高质量通用 UI 组件库于一体的全栈设计体系，专为追求 React Native 与 Next.js Web 端极致代码复用与渲染性能的项目打造。<br><sub>💡 内置静态优化编译器，可在构建期将复杂样式组件扁平化为纯原生 View 或原子 CSS 类，显著减少视图层级；同时附带多子主题系统、Sheet、Popover 等完整无障碍组件集。</sub> | `npm create tamagui@latest` |
| 10 | [**React Native Bottom Sheet**](https://github.com/gorhom/react-native-bottom-sheet) | 原生级动效、手势与交互微件 | `GitHub Repo` | 强烈推荐 | ⭐ 9.11k<br><sub>2026-05-09</sub> | React Native 社区公认的标杆级原生手势底部抽屉组件库，提供媲美系统原生交互质感的多档吸附、阻尼回弹与手势跟手体验。<br><sub>💡 v5 深度集成 Reanimated 与 Gesture Handler，支持内容自适应动态高度、类 Apple Maps 堆叠弹窗、原生键盘平滑避让、FlashList 滚动联动及 Re…</sub> | `npm install @gorhom/bottom-sheet` |
| 11 | [**React Native Reusables**](https://github.com/founded-labs/react-native-reusables) | 跨端组件库与设计系统 | `Design System` | 强烈推荐 | ⭐ 8.78k<br><sub>2026-11-17</sub> | 将 Web 端流行的 shadcn/ui 设计哲学与交互组件完整引入 React Native 及 Web 通用生态的开源组件集合，兼具完全代码掌控力与高审美默认样式。<br><sub>💡 沿用 shadcn/ui 的源码拷贝与 CLI 管理工作流，结合跨端无头无障碍原语（RN Primitives）与 NativeWind / Uniwind 样式，特别契合 AI 辅助编码…</sub> | `npx @react-native-reusables/cli@latest init` |
| 12 | [**gluestack-ui**](https://github.com/gluestack/gluestack-ui) | 跨端组件库与设计系统 | `Design System` | 强烈推荐 | ⭐ 5.40k<br><sub>2026-12-13</sub> | 由原 NativeBase 团队打造的通用、无障碍、源码可定制 React 与 React Native 组件库，结合 Tailwind 原子化样式与拷贝式架构降低大型设计系统的升级锁定风险。<br><sub>💡 基于 NativeWind（Tailwind CSS）构建，支持通过 CLI 按需拷贝组件源码至项目仓库；内置完整 ARIA/原生无障碍属性、多模式主题与组件组合模式，兼顾 React N…</sub> | `npx gluestack-ui init` |
| 13 | [**PWABuilder**](https://github.com/pwa-builder/PWABuilder) | 移动端 Web、PWA 与混合容器生态 | `Platform` | 强烈推荐 | ⭐ 3.90k<br><sub>2026-12-29</sub> | 由 Microsoft 发起的权威 PWA 诊断、开发与多平台应用商店打包工具链，大幅降低 Progressive Web App 上架各大移动端与桌面端应用商店的门槛。<br><sub>💡 提供 Web App Manifest 与 Service Worker 自动化检测打分、离线能力增强模板，并一键生成符合规范的 Android TWA、iOS WebKit 包装工程与…</sub> | `访问在线平台或使用 CLI / VS Code 插件扫描目标 PWA URL 并生成多端商店安装包` |
| 14 | [**React Native Unistyles**](https://github.com/jpudysz/react-native-unistyles) | 跨端样式引擎与原子化 CSS | `Tool` | 强烈推荐 | ⭐ 2.99k<br><sub>2026-12-28</sub> | 面向极致性能场景的 React Native StyleSheet 超集样式库，通过 C++ 核心在主题切换、屏幕旋转和动态字体缩放时避免整个组件树重渲染。<br><sub>💡 底层采用 C++ 配合 JSI / Nitro 模块实现真正的零 React 重渲染（Zero-re-render）样式更新，原生支持多主题、响应式断点、媒体查询与组件 Variants。</sub> | `npm install react-native-unistyles react-native-nitro-modules` |
| 15 | [**Zeego**](https://github.com/nandorojo/zeego) | 原生级动效、手势与交互微件 | `GitHub Repo` | 强烈推荐 | ⭐ 2.25k<br><sub>2026-01-28</sub> | 跨平台原生菜单组件库，为 React Native 与 Web 应用提供开箱即用的原生下拉菜单（Dropdown Menu）和长按上下文菜单（Context Menu）。<br><sub>💡 采用受 Radix UI 启发的统一声明式组合 API，在 iOS 与 Android 渲染真正的原生系统菜单（含模糊背景、图标与触觉反馈），在 Web 端自动回落为无障碍 Radix 菜…</sub> | `npm install zeego` |
| 16 | [**Burnt**](https://github.com/nandorojo/burnt) | 原生级动效、手势与交互微件 | `GitHub Repo` | 强烈推荐 | ⭐ 1.56k<br><sub>2025-12-15</sub> | 轻量级跨端原生命令式 Toast 与 Alert 通知库，让 React Native 应用以一行代码呼出具备系统原生态触感与动效的顶部提示和加载状态。<br><sub>💡 借助 Expo 原生模块机制绕过 JS 状态重渲染，iOS 底层封装 SPIndicator 与 AlertKit 实现类系统灵动胶囊提示，Android 调用原生反馈，Web 端支持平滑…</sub> | `npm install burnt` |
| 17 | [**Lynx (ReactLynx)**](https://github.com/lynx-family/lynx) | 跨端应用框架与原生渲染底座 | `Framework` | 前沿追踪 | ⭐ 15.3k<br><sub>2026-12-29</sub> | 字节跳动（TikTok）开源的高性能跨端原生 UI 框架，允许开发者以 React（ReactLynx）与 Web CSS 技能编写高帧率原生移动及多端消费级界面，历经亿级流量验证。<br><sub>💡 采用主线程（C++ PrimJS 引擎）与后台线程分离的双线程架构，天然规避 JS 阻塞掉帧；原生支持标准 CSS Flexbox/Grid/选择器并直出原生 UI 节点，配套 @lynx…</sub> | `npm create rspeedy@latest` |
| 18 | [**HeroUI Native**](https://github.com/heroui-inc/heroui-native) | 跨端组件库与设计系统 | `Design System` | 前沿追踪 | ⭐ 3.75k<br><sub>2026-12-28</sub> | HeroUI 官方推出的新一代 React Native 现代高质感组件库，面向追求精致审美、高可定制性与 Tailwind v4 工程体验的 iOS/Android 移动应用。<br><sub>💡 基于 Tailwind CSS v4 与 Uniwind 构建，支持细粒度 Component Slots 样式定制、内置流畅交互动效与完善 TypeScript 类型，并提供配套官方 F…</sub> | `npm install heroui-native uniwind` |
| 19 | [**Uniwind**](https://github.com/uni-stack/uniwind) | 跨端样式引擎与原子化 CSS | `Tool` | 前沿追踪 | ⭐ 1.76k<br><sub>2026-12-22</sub> | 面向 React Native 的新一代高性能 Tailwind CSS v4 绑定引擎，在保留完整 Tailwind 开发体验的同时，显著降低运行时开销并提升动态主题切换帧率。<br><sub>💡 由 Unistyles 团队打造，原生面向 Tailwind CSS v4 规范设计，结合构建期预编译与类 Unistyles 的超快样式引擎，已被 HeroUI Native 等新一代组…</sub> | `npm install uniwind tailwindcss` |
| 20 | [**Konsta UI**](https://github.com/konstaui/konsta) | 移动端 Web、PWA 与混合容器生态 | `Design System` | 进阶扩展 | ⭐ 4.32k<br><sub>2026-12-02</sub> | 基于 Tailwind CSS 的轻量级移动端 Web UI 组件库，专注在浏览器与混合容器中复刻原生 iOS 与 Android 的细节视觉规范。<br><sub>💡 纯 Tailwind CSS 驱动，提供高度还原的 iOS（Cupertino）与 Material Design 移动端像素级组件（Navbar、Tabbar、Sheet、List 等）…</sub> | `npm install konsta` |

## 📥 未来更新留空区 & 重点追踪方向

以下槽位专门预留给后续迭代与每周定时巡检任务，欢迎通过 Issue 或 PR 补充归档：

- [ ] 追踪 @expo/ui 与 React Native New Architecture 演进：重点跟进 SwiftUI Liquid Glass 与 Jetpack Compose Material 3 Expressive 原生控件覆盖度及桥接性能。
- [ ] 巡检 Tailwind CSS v4 跨端样式引擎格局：持续对比 NativeWind 新版与 Uniwind / Unistyles 在构建速度、CSS 变量响应与动态主题切换上的基准表现。
- [ ] 跟进 Lynx (lynx-family) 与 ReactLynx 开源生态：关注 @lynx-js/lynx-ui 无头组件、社区插件及在 iOS/Android/HarmonyOS 多端落地的生产案例。
- [ ] 补充高性能虚拟列表专项评测：定期更新 Shopify FlashList v2（免估算高度）与 Legend List 在复杂聊天流、瀑布流与低端安卓机上的帧率对比。
- [ ] 追踪 PWA 离线工程化与移动端 Web 原生能力：持续收录 Serwist、vite-plugin-pwa 以及 View Transitions API、iOS Safari Push/Badging API 的最新兼容性实践。
- [ ] 扩展 Tauri v2 桌面与移动原生感 UI 子类目：追踪 tauri-apps/plugins-workspace 移动端能力成熟度，以及 macOS Vibrancy/Windows Mica 原生窗口视觉与菜单栏模板。
- [ ] 定时巡检关键词：Expo SDK 55+、Reanimated 4 CSS Animations、HeroUI Native、React Native Reusables、Lynx UI、Tauri v2 mobile、PWA iOS capabilities。

### ✍️ 手动留空占位槽（可直接复制扩充）

| 名称 | 链接 | 子分类 | 类型 | 一句话亮点 | 状态 |
| :--- | :--- | :--- | :--- | :--- | :-: |
| `<!-- 待补充条目 1 -->` | `https://...` | — | — | — | 🟡 待录入 |
| `<!-- 待补充条目 2 -->` | `https://...` | — | — | — | 🟡 待录入 |
