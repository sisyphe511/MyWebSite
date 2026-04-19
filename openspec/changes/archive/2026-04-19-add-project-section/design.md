## Context

个人品牌站已有 Hero Section、Navbar、ThemeToggle，Hero Section 的 CTA 按钮锚点 `#projects` 目前无实际目标。本次新增 ProjectsSection 组件，填补这一空缺，同时作为站主作品集的核心展示区。

技术栈：React 19 + Vite 7 + TypeScript + Tailwind CSS v4，部署于 GitHub Pages。

## Goals / Non-Goals

**Goals:**
- 新增 `ProjectsSection` 组件，卡片式网格布局，展示 4 个硬编码项目
- 每张卡片包含截图（lazy loading）、名称、简介、GitHub 链接
- 悬浮微特效：卡片上移 + 阴影加深（CSS transition，尊重 prefers-reduced-motion）
- 亮/暗主题适配
- Hero Section CTA 按钮锚点 `#projects` 现在有实际目标

**Non-Goals:**
- 项目详情页或弹窗
- 项目搜索 / 筛选
- 动态数据加载（无 API，数据硬编码）

## Decisions

**1. 数据硬编码在组件内**
项目数量少且固定，无需外部数据源。定义 `ProjectData[]` 类型数组，直接在组件文件顶部声明。后续如需 CMS 接入，只需替换数据源。

**2. 卡片布局：CSS Grid**
使用 Tailwind `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4` 实现响应式网格。相比 Flexbox 更易控制等高卡片。

**3. 悬浮特效：纯 CSS transition**
使用 `hover:-translate-y-2 hover:shadow-xl transition-all duration-300` 实现，无需 JS 动画库。通过 `@media (prefers-reduced-motion: reduce)` 禁用位移，保留阴影变化。

**4. 截图资源：放置于 `src/assets/projects/`**
Vite 会对 `src/assets/` 下的图片做 hash 处理，利于缓存。使用 `loading="lazy"` 属性实现懒加载。占位图使用固定背景色 + 项目名首字母，避免图片缺失时布局崩溃。

**5. GitHub 链接：`target="_blank"` + `rel="noopener noreferrer"`**
安全最佳实践，防止 tab-napping。

## Risks / Trade-offs

- **截图资源缺失** → 使用占位背景色 + 文字降级，不影响布局
- **卡片数量扩展** → 硬编码方式扩展成本低，直接追加数组元素即可
- **prefers-reduced-motion** → CSS 层面处理，无需 JS 检测

## Migration Plan

1. 新增 `src/components/ProjectsSection.tsx`
2. 在 `src/App.tsx` 中 `<HeroSection />` 后插入 `<ProjectsSection />`
3. HeroSection CTA 按钮锚点已是 `#projects`，无需修改代码，section 存在后自动生效
4. 无破坏性变更，无需回滚策略
