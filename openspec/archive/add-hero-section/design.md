## Context

个人品牌站当前是 Vite 脚手架默认模板（无任何个人内容）。本次变更在 `App.tsx` 中引入 Hero Section，同时建立整个项目的主题切换基础设施（因为后续所有组件都需要响应暗色模式）。

技术约束：
- 零新增第三方依赖（Canvas 粒子手写实现）
- 首屏加载 < 2s（粒子渲染在 `requestAnimationFrame` 中懒启动）
- 纯静态部署（GitHub Pages，无服务端）

## Goals / Non-Goals

**Goals:**
- 建立 Tailwind `dark:` class 策略 + `<html>` class 切换机制
- 实现防 FOUC 内联初始化脚本
- 实现 Hero Section：姓名、职业、介绍语、CTA 按钮
- 实现 CSS 渐变背景 + Canvas 粒子叠加层
- 主题切换按钮（亮/暗，localStorage 持久化）

**Non-Goals:**
- 任何动画效果（文字淡入、粒子运动等）
- 导航栏（Navbar）
- 后端 API 或服务端逻辑
- 路由系统
- 其他页面区块

## Decisions

### 决策 1：暗色模式策略 — `class` 策略 vs `media` 策略

**选择：Tailwind `class` 策略（在 `<html>` 标签上挂载 `dark` class）**

理由：
- `media` 策略无法响应用户手动切换，只能跟随系统偏好——不满足需求
- `class` 策略与 `localStorage` 配合天然，且 Tailwind v4 支持完善
- 可在 `<head>` 内联极小的初始化脚本，在首次渲染前设定主题，彻底消除 FOUC

替代方案考虑：`data-theme` 属性策略——可行，但与 Tailwind `dark:` 前缀不直接兼容，需额外配置，增加复杂度，放弃。

---

### 决策 2：粒子实现 — 手写 Canvas vs 第三方库（tsParticles / particles.js）

**选择：手写 Canvas（`useEffect` + `requestAnimationFrame`）**

理由：
- 零额外依赖，对首屏 < 2s 目标最友好
- Out-of-scope 明确不做动画，粒子只需渲染为静态散点，复杂度极低
- 完全可控，便于适配亮/暗主题的粒子颜色切换

替代方案考虑：tsParticles ~60KB gzip，particles.js ~28KB gzip——对一个静态个人站引入纯装饰性依赖性价比低，放弃。

---

### 决策 3：`prefers-reduced-motion` 处理

Canvas 粒子渲染通过 `window.matchMedia('(prefers-reduced-motion: reduce)')` 检测：
- 若用户开启了减少动态效果，Canvas 层不渲染（降级为纯 CSS 渐变背景）
- 满足无障碍要求，且实现成本极低

---

### 决策 4：CTA 按钮跳转 — 锚点 vs 路由

**选择：锚点（`href="#projects"`）**

理由：
- 当前不引入路由系统（out-of-scope）
- 个人站的 Projects 区块未来大概率在同一个单页内，锚点够用
- 若后续引入 react-router，替换成本极低

---

### 决策 5：组件结构

```
App.tsx
└── HeroSection.tsx          # 全屏容器，布局编排
    ├── ParticleCanvas.tsx   # Canvas 粒子层（绝对定位，z-0）
    └── ThemeToggle.tsx      # 主题切换按钮（绝对定位，右上角）

hooks/
└── useTheme.ts              # 主题状态 + localStorage + html class 操作
```

`useTheme` 是全局状态源头，`HeroSection` 调用它并将 `theme` / `toggleTheme` 传给子组件。

## Risks / Trade-offs

- **Canvas 尺寸响应式** → 窗口 resize 时需重新设置 `canvas.width/height`，否则粒子会拉伸变形。缓解：监听 `resize` 事件，在 `useEffect` cleanup 中移除监听器。
- **标签页后台运行** → `requestAnimationFrame` 在标签页隐藏时自动暂停（浏览器行为），无需额外处理。
- **FOUC 风险** → 内联脚本必须是同步的，且放在 `<body>` 或 `<html>` 渲染之前。在 `index.html` 的 `<head>` 底部（`<script>` 标签内）执行，可完全消除闪烁。
- **`100svh` 兼容性** → `svh` 单位在 iOS 15.4+ / Android Chrome 108+ 支持，覆盖率足够。对不支持的极老设备降级为 `100vh`（可接受）。
