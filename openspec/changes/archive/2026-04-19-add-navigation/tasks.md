## 1. 基础准备

- [x] 1.1 在 `index.css` 的 `html` 元素添加 `scroll-behavior: smooth`，并为 `prefers-reduced-motion` 添加覆盖规则禁用动画

## 2. Navbar 组件

- [x] 2.1 新建 `src/components/Navbar.tsx`，实现固定顶部布局（`fixed top-0 left-0 right-0 z-50 h-16`）
- [x] 2.2 添加毛玻璃背景样式（`backdrop-blur-md bg-white/70 dark:bg-gray-900/70 border-b`）
- [x] 2.3 实现左侧品牌名，点击跳转 `#hero`
- [x] 2.4 实现右侧三个锚点链接：首页（`#hero`）、项目（`#projects`）、联系我（`#contact`）
- [x] 2.5 将 `ThemeToggle` 迁移到 Navbar 右侧，复用 `useTheme` hook

## 3. HeroSection 调整

- [x] 3.1 为 HeroSection 根元素添加 `id="hero"` 和 `scroll-mt-16`
- [x] 3.2 HeroSection 根元素添加 `pt-16` 预留导航栏高度
- [x] 3.3 移除 HeroSection 内部原有的 `ThemeToggle`（已迁移至 Navbar）

## 4. App 集成

- [x] 4.1 在 `App.tsx` 中引入并渲染 `<Navbar>`，置于所有 section 之前

## 5. 验证

- [x] 5.1 构建验证（`npm run build` 无报错）
- [x] 5.2 手动验证：点击三个导航链接平滑滚动正常，导航栏固定不动
- [x] 5.3 手动验证：亮/暗主题切换后导航栏样式正确更新
