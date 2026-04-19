## 1. 资源准备

- [x] 1.1 在 `src/assets/projects/` 目录下放置 4 张项目截图（或占位图），命名为 `project-1.png` ~ `project-4.png`
- [x] 1.2 定义 `ProjectData` 类型接口（`id`, `name`, `description`, `imageUrl`, `githubUrl`）

## 2. ProjectsSection 组件

- [x] 2.1 新建 `src/components/ProjectsSection.tsx`，根元素添加 `id="projects"` 和 `scroll-mt-16`
- [x] 2.2 在组件顶部硬编码 4 个项目的数据数组（名称、简介、截图路径、GitHub 链接）
- [x] 2.3 实现卡片网格布局（`grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6`）
- [x] 2.4 实现单张 `ProjectCard` 子组件，包含截图（`loading="lazy"`）、名称、简介、GitHub 链接
- [x] 2.5 截图区域添加占位背景色，`onError` 时隐藏 img 显示占位层
- [x] 2.6 GitHub 链接添加 `target="_blank" rel="noopener noreferrer"`

## 3. 悬浮微特效

- [x] 3.1 卡片添加 `hover:-translate-y-2 hover:shadow-xl transition-all duration-300`
- [x] 3.2 在 `index.css` 中添加 `@media (prefers-reduced-motion: reduce)` 覆盖规则，禁用卡片位移动画

## 4. 主题适配

- [x] 4.1 卡片背景使用 `bg-white dark:bg-gray-800`，文字使用 `text-gray-900 dark:text-gray-100`
- [x] 4.2 卡片边框使用 `border border-gray-200 dark:border-gray-700`

## 5. App 集成

- [x] 5.1 在 `App.tsx` 中引入并渲染 `<ProjectsSection />`，置于 `<HeroSection />` 之后

## 6. 验证

- [x] 6.1 构建验证（`npm run build` 无报错）
- [x] 6.2 手动验证：点击 Hero Section CTA 按钮平滑滚动到 ProjectsSection，内容不被导航栏遮挡
- [x] 6.3 手动验证：点击 Navbar "项目"链接平滑滚动到 ProjectsSection
- [x] 6.4 手动验证：鼠标悬浮卡片时微特效正常触发
- [x] 6.5 手动验证：亮/暗主题切换后卡片样式正确更新
