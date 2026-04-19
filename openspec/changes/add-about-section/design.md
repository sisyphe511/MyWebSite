## Context

个人品牌站已有 Hero Section、ProjectsSection、Navbar、ThemeToggle。访客目前无法了解站主的个人背景和品牌定位。本次新增 AboutSection，填补这一空缺。

技术栈：React 19 + Vite 7 + TypeScript + Tailwind CSS v4，部署于 GitHub Pages（base path `/my-website/`）。

## Goals / Non-Goals

**Goals:**
- 新增 `AboutSection` 组件，左图右文两栏布局
- 左侧：站主照片，`loading="lazy"`，缺失时显示占位头像
- 右侧：3 段个人简介文字，数据硬编码在组件内
- 下方：品牌标签"赋范空间"
- 亮/暗主题适配
- 锚点 `id="about"` + `scroll-mt-16`

**Non-Goals:**
- 联系我的表单
- 社交媒体链接
- 技能进度条或图表

## Decisions

**1. 布局：CSS Grid 两栏**
使用 `grid grid-cols-1 md:grid-cols-2 gap-12` 实现响应式左右布局。移动端单列（照片在上，文字在下），桌面端左图右文。相比 Flexbox 更易控制两栏等高对齐。

**2. 照片资源：`src/assets/about/avatar.jpg`**
Vite 对 `src/assets/` 下的图片做 hash 处理，利于缓存。照片缺失时通过 `onError` 切换到占位 SVG 头像，不破坏布局。

**3. 简介文字：硬编码在组件内**
数据量少且固定，无需外部数据源。直接在组件顶部定义 `const paragraphs: string[]`，后续如需 CMS 接入只需替换数据源。

**4. 品牌标签：纯文字 + 装饰边框**
"赋范空间"作为品牌 slogan，使用带左边框的 blockquote 风格或 badge 样式展示，与整体科技感风格一致。

**5. 照片样式：圆角 + 轻微阴影**
`rounded-2xl shadow-lg` 配合科技感渐变背景占位，视觉上与卡片风格保持一致。

## Risks / Trade-offs

- **照片资源缺失** → `onError` 切换占位头像 SVG，布局不崩溃
- **移动端照片比例** → 固定 `aspect-square` 或 `aspect-[4/5]`，避免拉伸
- **文字长度不固定** → 右侧文字区域 `flex flex-col gap-4`，自然撑高，不影响左侧照片

## Migration Plan

1. 新增 `src/assets/about/` 目录，放置 `avatar.jpg`
2. 新增 `src/components/AboutSection.tsx`
3. 在 `src/App.tsx` 中 `<ProjectsSection />` 后插入 `<AboutSection />`
4. 无破坏性变更，无需回滚策略
