## Context

当前个人品牌站仅有 Hero Section，页面无导航入口。随着后续 Projects、Contact 等 section 的加入，需要一个固定顶部导航栏提供快速跳转能力。

现有架构：`App.tsx` → `HeroSection`（含 `ParticleCanvas` + `ThemeToggle`）。主题状态由 `useTheme` hook 管理，`ThemeToggle` 当前嵌在 HeroSection 内部右上角。

## Goals / Non-Goals

**Goals:**
- 新增 `Navbar` 组件，固定顶部，毛玻璃背景，支持亮/暗主题
- 锚点平滑滚动到 `#hero`、`#projects`、`#contact`
- `ThemeToggle` 迁移到 Navbar 右侧，统一入口
- HeroSection 补 `padding-top` 避免内容被遮挡

**Non-Goals:**
- 不做移动端汉堡菜单
- 不做路由系统（React Router）
- 不做搜索、下拉菜单、用户登录

## Decisions

### 1. 平滑滚动方案：CSS `scroll-behavior` vs JS `scrollIntoView`

选择在 `index.css` 的 `html` 元素上设置 `scroll-behavior: smooth`，锚点链接使用原生 `<a href="#section-id">`。

理由：零 JS 开销，浏览器原生支持，`prefers-reduced-motion` 媒体查询可自动降级（Tailwind `motion-reduce:` 工具类辅助）。

替代方案：`element.scrollIntoView({ behavior: 'smooth' })` — 需要额外事件处理，无明显优势。

### 2. 毛玻璃效果：`backdrop-blur` + 半透明背景

使用 Tailwind `backdrop-blur-md` + `bg-white/70 dark:bg-gray-900/70`，配合 `border-b` 分隔线。

理由：与现有 Tailwind v4 体系一致，无需额外 CSS。Safari 需要 `-webkit-backdrop-filter`，Tailwind 已自动处理。

### 3. ThemeToggle 位置迁移

将 `ThemeToggle` 从 `HeroSection` 内部移到 `Navbar` 右侧，作为导航栏的一部分。

理由：导航栏固定在顶部后，HeroSection 内的 `ThemeToggle` 会被导航栏遮挡；统一放在 Navbar 更符合常见 UI 模式。

### 4. 组件结构

```
App
├── Navbar          ← 新增（含 ThemeToggle）
└── main
    └── HeroSection ← 移除内部 ThemeToggle，补 pt-16
```

`Navbar` 通过 `useTheme` 直接获取主题状态，与 `HeroSection` 共享同一 hook 实例（React 状态提升不需要，因为 `useTheme` 内部用 localStorage + 事件同步）。

## Risks / Trade-offs

- [锚点跳转偏移] 固定导航栏高度（约 64px）会导致锚点跳转后内容被遮挡 → 在各 section 根元素加 `scroll-margin-top: 64px`（Tailwind `scroll-mt-16`）
- [Safari backdrop-blur] 旧版 Safari 不支持 `backdrop-filter` → 降级为纯色半透明背景，视觉可接受
- [ThemeToggle 迁移] HeroSection 现有 `absolute top-4 right-4` 的 ThemeToggle 需移除，避免重复渲染
