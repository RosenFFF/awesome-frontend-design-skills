# 06. 3D、WebGL、WebGPU 与创意 Shader 编程

[← 返回主索引](../README.md) · [📋 全量扁平索引](../INDEX.md) · [🌐 在线可视化门户](https://rosenfff.github.io/awesome-frontend-design-skills/#cat=3d-webgl-shaders) · [📥 待补充留空区](../BACKLOG.md)

> 聚焦现代前端实时图形渲染全栈生态，系统梳理从 Three.js、Babylon.js、PlayCanvas 等 WebGL/WebGPU 核心引擎，到 R3F/drei、TresJS、Threlte 等框架声明式绑定，以及 PixiJS、OGL、Spline、Theatre.js、Unicorn Studio、Paper Shaders、ShaderGradient、COBE、LYGIA、TypeGPU、Spark (3DGS) 与权威着色器教程的技术选型与演进脉络。

**本专题统计**：收录 **20** 条精选资源 ｜ GitHub 累计 **322,910** Stars ｜ 预留追踪槽位 **6** 个

## 🧭 专题深度综述与选型指南

### 核心全景概览

2025–2026 年，前端实时图形生态正经历从 **WebGL2/GLSL** 向 **WebGPU/WGSL 与通用计算着色器 (Compute Shader)** 的代际跃迁。一方面，**Three.js** 通过 `WebGPURenderer` 与节点式 **TSL (Three.js Shading Language)** 打通一套 JS/TS 代码双端编译至 WGSL 与 GLSL 3.0 的统一范式，并同步反哺 **R3F**、**TresJS**、**Threlte** 等主流声明式框架；**Babylon.js (v8/v9)**、**PlayCanvas** 与 **PixiJS v8** 亦将 WebGPU 确立为一等核心管线。另一方面，上层生态明显分化出两条高效赛道：**微体积开箱即用组件**（如 Paper Shaders、COBE、ShaderGradient、OGL）与**可视化/AI 辅助工作台**（Spline、Unicorn Studio、Theatre.js），同时以 **TypeGPU**（类型安全 TS 着色器）和 **Spark**（Three.js 3D 高斯泼溅）为代表的前沿基建正在重塑浏览器端渲染与神经重建上限。

### 核心技术栈选型矩阵

| 场景定位 | 推荐首选栈 | 核心优势 | 适用边界与成本 |
| :--- | :--- | :--- | :--- |
| **品牌官网与轻量氛围动效** | Paper Shaders / ShaderGradient / COBE / OGL | 零依赖或微体积 (<30KB)，首屏无感加载 | 不适合复杂骨骼动画与重度物理场景 |
| **设计师主导快速交付** | Spline / Unicorn Studio + Theatre.js | 可视化建模/调光/时间轴编排，研发对接快 | 需严控导出资产包体与运行态绘制开销 |
| **业务组件化 3D 应用** | Three.js + R3F & drei / TresJS / Threlte 8 | 与 React/Vue/Svelte 状态深度融合，生态完备 | 需注意框架重渲染隔离与 GPU 显存释放 |
| **重型数字孪生与 Web 游戏** | Babylon.js / PlayCanvas Engine | 内置完整物理、分簇光照、Inspector 与 WebXR | 学习曲线更陡，包体高于轻量图形库 |
| **高帧率 2D 画布与编辑器** | PixiJS v8 (+ @pixi/react) | 原生 WebGPU 批处理精灵与矢量，性能极致 | 专注 2D/2.5D，不负责真实 3D 场景管线 |
| **底层定制与前沿渲染** | TypeGPU / LYGIA / Spark (3DGS) | 类型安全计算管线、模块化着色器与实景泼溅 | 需要图形学与内存布局基础，配合权威教程落地 |

### 工程最佳实践与避坑提示

1. **WebGPU 渐进增强与降级**：优先采用支持自动回退 WebGL2 的抽象（如 Three.js `WebGPURenderer` + TSL、PixiJS v8），并在初始化前显式检测 `navigator.gpu` 与设备极限参数，避免低端移动机白屏。
2. **严格治理首屏资产与 Draw Call**：3D 模型标配 glTF + Draco/Meshopt 几何压缩与 KTX2/BasisU 纹理压缩；重复网格务必使用 `InstancedMesh` 或 `drei` 的 `<Instances>`，并配合 BVH 加速射线拾取。
3. **显存释放与上下文上限防护**：浏览器对单页活跃 WebGL Context 数量存在硬上限（通常 8–16 个）。页面多块特效优先采用单 Canvas 多视口剪裁（Scissor/`View`）方案；路由切换时务必彻底 `dispose()` Geometry、Material、Texture 与 RenderTarget 并监听 `webglcontextlost`。
4. **帧率预算与无障碍降级**：将 React/Vue 高频响应式状态与 `useFrame` 渲染循环解耦（改用 Ref 或可变对象直写 uniform），动态调节 `dpr`（如 `[1, 2]`），并尊重系统 `prefers-reduced-motion` 在低电量或后台标签页主动暂停渲染循环。

## ⚡ 实操落地路线

1. 按交互维度与体积预算选型：背景氛围优先 Paper Shaders/COBE/OGL，业务 3D 按技术栈选用 R3F+drei、TresJS 或 Threlte，重型仿真选用 Babylon.js/PlayCanvas。
2. 建立资产与构建管线：模型统一转为 glTF 并启用 Draco/Meshopt 与 KTX2 压缩，GLSL/WGSL 项目接入 LYGIA 与构建器着色器插件。
3. 优先基于 Three.js WebGPURenderer + TSL（或 PixiJS v8）搭建渐进式渲染管线，确保无 WebGPU 环境可平滑回退 WebGL2。
4. 将动效与状态解耦：复杂镜头与转场交由 Theatre.js 可视化时间轴编排，高频逐帧动画通过 Ref/Uniform 更新而非触发框架组件重渲染。
5. 落地显存与帧率治理：单页多场景复用单 Canvas 多视口，利用 Instancing、AdaptiveDpr 与卸载期 dispose() 严控 Draw Call 与 GPU 内存泄漏。
6. 在低端移动端与无 WebGPU 浏览器完成真机压测，结合 prefers-reduced-motion 与页面可见性监听实现后台停帧与优雅降级。

## 🗺️ 领域生态图谱

```mermaid
flowchart TD
    Start["明确前端图形目标"] --> Type{"维度与交互复杂度"}
    Type -->|"UI 氛围与轻量特效"| Light["创意 Shader 与微型组件"]
    Type -->|"2D 高帧率画布"| TwoD["PixiJS v8 (WebGPU/WebGL)"]
    Type -->|"交互式 3D 与空间场景"| ThreeD{"技术栈与场景规模"}
    Light --> LightStack["Paper Shaders / ShaderGradient / COBE / OGL"]
    Light --> NoCode["Spline / Unicorn Studio (可视化导出)"]
    ThreeD -->|"React 生态"| React3D["R3F + drei + Three.js (TSL/WebGPU)"]
    ThreeD -->|"Vue / Svelte 生态"| VueSvelte["TresJS (Vue) / Threlte 8 (Svelte 5)"]
    ThreeD -->|"重型游戏与数字孪生"| Engine["Babylon.js / PlayCanvas Engine"]
    React3D --> Enhance["编排与前沿增强层"]
    VueSvelte --> Enhance
    Engine --> Enhance
    Enhance --> Anim["Theatre.js (时间轴镜头编排)"]
    Enhance --> ShaderLib["LYGIA / TypeGPU (着色器与计算管线)"]
    Enhance --> Splat["Spark (3D Gaussian Splatting)"]
```

## 📚 精选索引表（共 20 条）

| # | 名称与链接 | 子分类 | 类型 | 推荐度 | Stars / 更新 | 核心简介与亮点 | 快速上手 / 安装 |
| :-: | :--- | :--- | :--- | :-: | :--- | :--- | :--- |
| 1 | [**Three.js**](https://threejs.org/) ([GitHub](https://github.com/mrdoob/three.js)) | 核心 3D 与 WebGPU 引擎 | `Framework` | 必看核心 | ⭐ 123.2k<br><sub>2026-12-29</sub> | Web 前端最具统治力的开源 3D 图形库，提供场景图、PBR 材质、相机光照、glTF 加载、后处理以及面向 WebGPU 与 TSL 的新一代统一渲染架构，是绝大多数创意网页与框架生态的基石。<br><sub>💡 原生 WebGPURenderer 已成为新一代高阶管线核心；内置 TSL (Three.js Shading Language) 可用 JS/TS 编写节点式着色器并自动编译为 WGSL…</sub> | `npm install three（现代管线可从 'three/webgpu' 与 'three/tsl' 导入节点材质与 WebGPU…` |
| 2 | [**PixiJS**](https://pixijs.com/) ([GitHub](https://github.com/pixijs/pixijs)) | 2D GPU 渲染与轻量 WebGL | `Framework` | 必看核心 | ⭐ 49.4k<br><sub>2026-12-23</sub> | 行业标杆级 2D GPU 加速图形渲染引擎，擅长海量精灵批量渲染、矢量图形、自定义滤镜、交互式数据可视化画布与富媒体动效，广泛用于设计器画布、游戏与高频交互界面。<br><sub>💡 v8 完成底层架构重写，原生统一 WebGPU 与 WebGL 渲染管线并回归单包架构；支持 3D 纹理、Storage Textures 与模块化 Extension Tree-Shak…</sub> | `npm install pixi.js` |
| 3 | [**React Three Fiber (R3F)**](https://github.com/pmndrs/react-three-fiber) | 框架声明式 3D 生态 | `Framework` | 必看核心 | ⭐ 34.8k<br><sub>2026-12-08</sub> | 面向 Three.js 的官方级 React 声明式渲染器，让开发者以组件化、状态驱动、事件冒泡与 Suspense 异步加载的方式构建可复用交互式 3D 场景，构成了前端 3D 最繁荣的社区生态。<br><sub>💡 零额外运行时开销地将 Three.js 对象映射为 React JSX 组件；v9/v10 适配 React 19 并支持异步 <Canvas> 渲染器初始化，原生兼容 WebGPURen…</sub> | `npm install three @react-three/fiber` |
| 4 | [**Babylon.js**](https://www.babylonjs.com/) ([GitHub](https://github.com/BabylonJS/Babylon.js)) | 核心 3D 与 WebGPU 引擎 | `Framework` | 必看核心 | ⭐ 26.9k<br><sub>2026-12-29</sub> | 由微软主导的企业级开源 Web 3D 与 WebXR 游戏引擎，内置完善的物理引擎集成、音频、GUI、Inspector 调试器与可视化节点材质编辑器，适合重型数字孪生、工业仿真与复杂 Web 游戏。<br><sub>💡 将 WebGPU 视为一等公民并采用原生 WGSL 核心着色器；v8–v9 引入 IBL 环境光阴影、面光源 (Area Lights)、节点渲染图 (Node Render Graph)…</sub> | `npm install @babylonjs/core @babylonjs/loaders` |
| 5 | [**@react-three/drei**](https://github.com/pmndrs/drei) | 框架声明式 3D 生态 | `GitHub Repo` | 必看核心 | ⭐ 10.4k<br><sub>2026-12-08</sub> | React Three Fiber 生态的事实标准高阶抽象与工具组件集合，覆盖相机控制、模型资源加载、环境光照、文字与 HTML 混合投影、Shader 材质及实例化性能优化，大幅减少 3D 样板代码。<br><sub>💡 内置 OrbitControls/CameraControls/ScrollControls、Html/Text/Text3D、MeshPortalMaterial、Environment…</sub> | `npm install @react-three/drei` |
| 6 | [**The Book of Shaders**](https://thebookofshaders.com/) ([GitHub](https://github.com/patriciogonzalezvivo/thebookofshaders)) | 底层图形学与 Shader 权威指南 | `Guide` | 必看核心 | ⭐ 7.12k<br><sub>2026-02-28</sub> | 创意编程与 GLSL 片元着色器领域公认的启蒙圣经，以交互式文档与直观可视化图解讲透数学函数如何映射为像素光影，是前端工程师跨入创意图形编程的第一必修课。<br><sub>💡 从零剖析 GPU 并行执行模型、片元坐标空间、造型函数 (Shaping Functions)、矩阵变换、程序化图案、分形噪点 (FBM) 与元胞自动机；网页内置实时可编辑 GLSL 沙盒…</sub> | `在线免费交互阅读（https://thebookofshaders.com/），源码托管于 GitHub` |
| 7 | [**LYGIA Shader Library**](https://lygia.xyz/) ([GitHub](https://github.com/patriciogonzalezvivo/lygia)) | Shader 模块库与前沿 WebGPU | `GitHub Repo` | 必看核心 | ⭐ 3.70k<br><sub>2026-12-28</sub> | 由 The Book of Shaders 作者打造的跨平台、高模块化多语言着色器标准函数库，彻底告别手动复制粘贴 GLSL/WGSL 工具片段，是专业 Shader 工程师的常备基础设施。<br><sub>💡 粒度精细且零冗余，涵盖数学、色彩空间、噪点 (Perlin/Simplex/FBM)、SDF 有向距离场、滤镜采样与 PBR 光照算法；跨 GLSL、WGSL、HLSL、Metal 与 C…</sub> | `npm install lygia（结合 vite-plugin-glsl 或 lygia-resolver 使用 #include "l…` |
| 8 | [**WebGPU Fundamentals**](https://webgpufundamentals.org/) ([GitHub](https://github.com/webgpu/webgpufundamentals)) | 底层图形学与 Shader 权威指南 | `Guide` | 必看核心 | ⭐ 1.07k<br><sub>2026-11-19</sub> | 最系统、最权威的开源 WebGPU 与 WGSL 底层实战教程站点，帮助前端图形开发者摆脱黑盒依赖，扎实掌握现代 GPU 渲染与通用计算管线原理。<br><sub>💡 由 WebGL Fundamentals 原班作者撰写，循序渐进覆盖 WebGPU 架构、WGSL 语法、Uniform/Storage 缓冲内存对齐、纹理贴图、光照管线、Compute…</sub> | `在线系统学习（https://webgpufundamentals.org/），全部示例源码开源可克隆本地运行` |
| 9 | [**PlayCanvas Engine**](https://github.com/playcanvas/engine) | 核心 3D 与 WebGPU 引擎 | `Framework` | 强烈推荐 | ⭐ 17.6k<br><sub>2026-12-25</sub> | 面向高性能互动广告、Web 游戏与轻量 3D 应用的开源实时图形引擎，提供组件化实体架构 (ECS)、PBR 光照管线、骨骼动画以及配套云端协同编辑工作流。<br><sub>💡 引擎原生同时支持 WebGL2 与 WebGPU，渲染开销极低、移动端首屏表现出色，在 3D Gaussian Splatting 渲染与实时协作云端编辑器生态方面具备显著优势。</sub> | `npm install playcanvas` |
| 10 | [**Theatre.js**](https://www.theatrejs.com/) ([GitHub](https://github.com/theatre-js/theatre)) | 可视化 3D 编辑器与时间轴 | `Tool` | 强烈推荐 | ⭐ 13.5k<br><sub>2024-08-14</sub> | 带有可视化时间轴工作台的开源 Web 动效编排引擎，擅长将设计师精细打磨的电影级镜位与时间序列动画直接与 WebGL/Three.js 及前端业务状态同步。<br><sub>💡 内置类似 After Effects 的浏览器端关键帧与贝塞尔曲线可视化编辑器 (@theatre/studio)，可精准编排 Three.js/R3F 相机运镜、材质灯光参数与 DOM…</sub> | `npm install @theatre/core @theatre/studio` |
| 11 | [**COBE**](https://cobe.vercel.app/) ([GitHub](https://github.com/shuding/cobe)) | 开箱即用创意 Shader 组件 | `GitHub Repo` | 强烈推荐 | ⭐ 6.16k<br><sub>2026-12-15</sub> | 由 Vercel 工程师 Shu Ding 开发的超微型 (< 5KB) WebGL 交互式 3D 地球渲染库，以标志性的点阵美学与极致性能成为全球 SaaS 官网展示分布式节点与全球化业务的首选组件。<br><sub>💡 压缩后不足 5KB，绕开传统重型纹理贴图与大体积 3D 引擎，通过纯片元着色器直接渲染高清晰度点阵地球；原生支持经纬度标记点、拖拽交互、阻尼惯性旋转及 React/Next.js 极简接入。</sub> | `npm install cobe` |
| 12 | [**OGL**](https://github.com/oframe/ogl) | 2D GPU 渲染与轻量 WebGL | `GitHub Repo` | 强烈推荐 | ⭐ 4.80k<br><sub>2025-04-13</sub> | 极简轻量级 WebGL 2 图形库，专为追求极致首屏体积、自定义 GLSL Shader 艺术与创意品牌站点打造，是在原生 WebGL 繁琐样板与重型 3D 引擎之间的最佳折中选择。<br><sub>💡 零第三方依赖，核心仅 ~8KB、数学库 ~6KB、全量未摇树约 ~29KB (minzipped)；提供类似精简版 Three.js 的 Transform/Camera/Mesh/Pos…</sub> | `npm install ogl` |
| 13 | [**Paper Shaders**](https://github.com/paper-design/shaders) | 开箱即用创意 Shader 组件 | `GitHub Repo` | 强烈推荐 | ⭐ 4.32k<br><sub>2026-12-18</sub> | 由 Paper Design 开源的超轻量、高性能 WebGL 着色器组件库，面向 React 与 Vanilla JS 提供开箱即用的精致动态氛围纹理、网格渐变与扭曲特效，兼顾视觉美学与极低渲染开销。<br><sub>💡 零外部依赖且专为现代 UI 背景与文字/图形遮罩优化，内置 MeshGradient、DotOrbit、Warp 等高质量可调参数着色器组件，同时支持 Paper.design 可视化调参…</sub> | `npm install @paper-design/shaders-react（原生 JS 可安装 @paper-design/shade…` |
| 14 | [**TresJS**](https://tresjs.org/) ([GitHub](https://github.com/Tresjs/tres)) | 框架声明式 3D 生态 | `Framework` | 强烈推荐 | ⭐ 3.81k<br><sub>2026-12-22</sub> | 专为 Vue 3 打造的声明式 Three.js 自定义渲染器框架，允许直接在 Vue SFC 模板中编排 3D 场景树，并配合 Cientos 辅助组件库与 Nuxt 模块快速构建 Vue 3D 应用。<br><sub>💡 完整支持 Vue 3 Composition API 与响应式系统；v4/v5 引入 @tresjs/core/webgpu、@tresjs/cientos/webgpu 与 WebGPU…</sub> | `npm install three @tresjs/core @tresjs/cientos` |
| 15 | [**ShaderGradient**](https://shadergradient.co/) ([GitHub](https://github.com/ruucm/shadergradient)) | 开箱即用创意 Shader 组件 | `Tool` | 强烈推荐 | ⭐ 3.45k<br><sub>2026-12-25</sub> | 专注于三维流体动态渐变的跨平台创作工具与组件库，让品牌落地页和产品展示页无需手写 GLSL 即可获得电影级金属、玻璃与液体质感的动态背景。<br><sub>💡 基于三维曲面/球体/水波几何体结合噪点与光照生成富有颗粒感与景深的流动渐变；原生打通 React/Next.js、Figma 插件与 Framer 组件，支持一键导出 URL 配置与无缝循…</sub> | `npm install shadergradient @react-three/fiber three` |
| 16 | [**Threlte**](https://threlte.xyz/) ([GitHub](https://github.com/threlte/threlte)) | 框架声明式 3D 生态 | `Framework` | 强烈推荐 | ⭐ 3.38k<br><sub>2026-12-29</sub> | Svelte 生态的声明式 Three.js 3D 组件框架，结合 Svelte 编译时优化与零虚拟 DOM 特性，提供极低运行时开销的 3D 场景编排、交互事件与扩展插件集。<br><sub>💡 Threlte 8 基于 Svelte 5 Runes 重构通用 <T> 组件，具备细粒度响应式与强 TypeScript 类型推导；提供 @threlte/core/webgpu 路径与…</sub> | `npm install three @threlte/core @threlte/extras` |
| 17 | [**Spline**](https://spline.design/) ([GitHub](https://github.com/splinetool/react-spline)) | 可视化 3D 编辑器与时间轴 | `Platform` | 强烈推荐 | ⭐ 1.45k<br><sub>2026-11-05</sub> | 面向设计师与前端团队的协作式在线 3D 设计与交互工具平台，极大降低了高质感品牌 Hero 3D 模型、拟物微交互与实时网页 3D 资产的制作与交付门槛。<br><sub>💡 支持在浏览器中直接建模、配置材质灯光与点击/悬停/滚动交互状态机，一键导出轻量化场景并通过 @splinetool/react-spline 无缝嵌入 React/Next.js 应用并支…</sub> | `npm install @splinetool/react-spline @splinetool/runtime` |
| 18 | [**Spark (3D Gaussian Splatting for Three.js)**](https://sparkjs.dev/) ([GitHub](https://github.com/sparkjsdev/spark)) | Shader 模块库与前沿 WebGPU | `GitHub Repo` | 前沿追踪 | ⭐ 4.24k<br><sub>2026-12-25</sub> | 由 World Labs 开源的高性能 Three.js 3D 高斯泼溅渲染引擎（前身为 Forge），将照片级真实感神经渲染场景以毫秒级流式加载带入标准 Web 3D 管线，支撑下一代实景漫游与空间计算应用。<br><sub>💡 面向 Three.js 打造的工业级 3D Gaussian Splatting 渲染器，SplatMesh 作为原生 Object3D 无缝与传统网格共享深度排序；兼容 WebGL2（覆…</sub> | `npm install @sparkjsdev/spark three` |
| 19 | [**TypeGPU**](https://docs.swmansion.com/TypeGPU/) ([GitHub](https://github.com/software-mansion/TypeGPU)) | Shader 模块库与前沿 WebGPU | `Framework` | 前沿追踪 | ⭐ 3.41k<br><sub>2026-12-29</sub> | 由 Software Mansion 打造的模块化 TypeScript 类型安全 WebGPU 工具链，将现代类型推导与自动补全引入底层 WebGPU 渲染与通用计算 (Compute) 管线，显著降低 WGSL 工程门槛。<br><sub>💡 支持在 TypeScript 中通过 'use gpu' 编写端到端类型安全的 GPU 缓冲区与着色器，自动消除 CPU/GPU 内存字节对齐心智负担；配套 TypeGPU Kit (@t…</sub> | `npm install typegpu（可按需搭配 @typegpu/kit 或 @typegpu/three）` |
| 20 | [**Unicorn Studio**](https://www.unicorn.studio/) ([GitHub](https://github.com/hiunicornstudio/unicornstudio.js)) | 可视化 3D 编辑器与时间轴 | `Platform` | 前沿追踪 | ⭐ 263<br><sub>2026-12-18</sub> | 新一代无代码/低代码可视化 WebGL2 创意图形与动态 Shader 工作室，帮助设计师和前端快速合成融合图片、文字、视频、3D 模型与高级着色器滤镜的交互式网站视觉背景。<br><sub>💡 提供空间深度图层画布与 75+ 可调 WebGL2 着色器特效；支持静态图自动生成 2.5D 深度图并实现鼠标视差与实时重光照，2025–2026 进一步整合 AI 生成与 MCP Age…</sub> | `在 unicorn.studio 设计场景后通过官方轻量 JS SDK (unicornstudio.js) 嵌入页面` |

## 📥 未来更新留空区 & 重点追踪方向

以下槽位专门预留给后续迭代与每周定时巡检任务，欢迎通过 Issue 或 PR 补充归档：

- [ ] 【WebGPU 跨端普及与 WGSL/TSL 生态成熟度】持续追踪 Three.js WebGPURenderer + TSL 节点图、@react-three/tsl、TresJS/Threlte WebGPU 入口在 Safari/移动端上的生产稳定性与 Compute Shader 实战案例。
- [ ] 【3D Gaussian Splatting 与神经渲染 Web 化】重点跟踪 Spark (World Labs)、PlayCanvas SuperSplat、Babylon.js Splat Streaming 等方案在流式 LoD、动态形变及压缩格式 (.spz / .sog / .rad) 上的行业收敛。
- [ ] 【类型安全 GPU 编程与浏览器端物理/AI 算子】追踪 TypeGPU (@typegpu/kit) 与 WebGPU Compute 在浏览器端粒子物理、流体仿真及端侧 AI 推理融合场景的新一代工具链。
- [ ] 【AI 驱动与 MCP 化的可视化 WebGL 创作平台】关注 Unicorn Studio、Spline 等平台将自然语言生成、2.5D 自动深度图重光照及 MCP Agent 协议接入前端设计-开发工作流的新范式。
- [ ] 【WebXR、空间计算与轻量 UI Shader 组件】留空追踪 VisionOS / WebXR 空间交互框架、React 19 并发渲染下的 3D 离屏 Canvas (OffscreenCanvas) 优化，以及零依赖微体积质感 Shader 组件库的新星项目。
- [ ] 【定期巡检关键词与数据源】定时巡检 GitHub Topics (webgpu, threejs, tsl, glsl, wgsl, gaussian-splatting, r3f)、Poimandres (pmndrs) 组织新仓库、Three.js/Babylon.js 月度发版日志与 SIGGRAPH Web 图形专题。

### ✍️ 手动留空占位槽（可直接复制扩充）

| 名称 | 链接 | 子分类 | 类型 | 一句话亮点 | 状态 |
| :--- | :--- | :--- | :--- | :--- | :-: |
| `<!-- 待补充条目 1 -->` | `https://...` | — | — | — | 🟡 待录入 |
| `<!-- 待补充条目 2 -->` | `https://...` | — | — | — | 🟡 待录入 |
