## Why

个人品牌站目前只有 Hero Section，用户无法快速跳转到页面各区块。添加固定顶部导航栏，提供清晰的页面结构入口，同时与已有的亮/暗主题体系保持一致。

## What Changes

- 新增 `Navbar` 组件，固定在页面顶部（`position: fixed`）
- 左侧展示个人名字/Logo，右侧包含三个锚点链接：首页、项目、联系我
- 点击导航链接平滑滚动到对应 section（`scroll-behavior: smooth`）
- 导航栏背景使用 `backdrop-blur` 毛玻璃效果，滚动时保持可读性
- 响应亮/暗主题切换，复用已有 `useTheme` hook
- Hero Section 顶部需预留导航栏高度，避免内容被遮挡

## Capabilities

### New Capabilities

- `navbar`: 固定顶部导航栏，含 Logo/名字、锚点导航链接、毛玻璃背景效果

### Modified Capabilities

- `hero-section`: Hero Section 需增加顶部 padding，为固定导航栏留出空间

## Impact

- 新增文件：`src/components/Navbar.tsx`
- 修改文件：`src/App.tsx`（挂载 Navbar）、`src/components/HeroSection.tsx`（补 padding-top）
- 无新增第三方依赖
- 不影响现有 `useTheme`、`ThemeToggle`、`ParticleCanvas` 逻辑

## Out of Scope

- 不做搜索功能
- 不做多级下拉菜单
- 不做用户登录和注册
- 不做移动端汉堡菜单（响应式折叠）
- 不做路由系统
