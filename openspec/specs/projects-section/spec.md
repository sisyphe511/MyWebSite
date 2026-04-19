# projects-section Specification

## Purpose
TBD - created by archiving change add-project-section. Update Purpose after archive.
## Requirements
### Requirement: 项目卡片网格展示
ProjectsSection SHALL 以卡片网格布局展示至少 4 个项目，每张卡片包含项目截图、名称、简介和 GitHub 链接。

#### Scenario: 正常渲染 4 张卡片
- **WHEN** ProjectsSection 渲染完成
- **THEN** 页面显示至少 4 张项目卡片，每张卡片均包含截图区域、项目名称、项目简介、GitHub 链接

#### Scenario: 响应式布局适配
- **GIVEN** 用户在不同宽度的设备上访问
- **WHEN** ProjectsSection 渲染
- **THEN** 移动端单列显示，平板双列，桌面端 2-4 列，卡片不溢出容器

#### Scenario: 截图图片懒加载
- **WHEN** 用户滚动到 ProjectsSection 附近
- **THEN** 项目截图使用 lazy loading，不阻塞首屏渲染

#### Scenario: 截图缺失时降级显示
- **GIVEN** 某个项目的截图资源不存在或加载失败
- **WHEN** 卡片渲染
- **THEN** 显示占位背景色区域，不破坏卡片布局

---

### Requirement: 卡片悬浮微特效
ProjectsSection 的每张项目卡片 SHALL 在鼠标悬浮时呈现轻微上移和阴影加深的微特效，使用 CSS transition 实现。

#### Scenario: 鼠标悬浮触发特效
- **GIVEN** 用户在桌面端浏览器中查看 ProjectsSection
- **WHEN** 鼠标悬浮在某张项目卡片上
- **THEN** 卡片向上轻移（约 8px），阴影加深，过渡动画流畅（duration 约 300ms）

#### Scenario: prefers-reduced-motion 时禁用位移
- **GIVEN** 用户系统开启了 `prefers-reduced-motion: reduce`
- **WHEN** 鼠标悬浮在卡片上
- **THEN** 卡片不发生位移动画，阴影变化可保留

---

### Requirement: GitHub 链接
每张项目卡片 SHALL 包含一个指向该项目 GitHub 仓库的链接，在新标签页中打开。

#### Scenario: 点击 GitHub 链接
- **WHEN** 用户点击卡片上的 GitHub 链接
- **THEN** 在新标签页中打开对应的 GitHub 仓库页面，不影响当前页面

#### Scenario: GitHub 链接安全属性
- **WHEN** GitHub 链接渲染
- **THEN** 链接包含 `rel="noopener noreferrer"` 属性，防止 tab-napping

---

### Requirement: 亮/暗主题适配
ProjectsSection SHALL 响应全局主题切换，卡片背景、文字、边框颜色在亮色和暗色模式下各自适配。

#### Scenario: 暗色模式下卡片样式
- **GIVEN** 当前主题为暗色
- **WHEN** ProjectsSection 渲染
- **THEN** 卡片背景为深色调，文字颜色保持可读性，与页面整体暗色风格一致

#### Scenario: 亮色模式下卡片样式
- **GIVEN** 当前主题为亮色
- **WHEN** ProjectsSection 渲染
- **THEN** 卡片背景为浅色调，文字颜色保持可读性

---

### Requirement: 锚点标识
ProjectsSection 根元素 SHALL 包含 `id="projects"` 属性，作为页面内导航的锚点目标，并设置 `scroll-margin-top: 64px` 确保固定导航栏不遮挡内容。

#### Scenario: 从 Hero Section CTA 按钮跳转
- **WHEN** 用户点击 Hero Section 的 CTA 按钮
- **THEN** 页面平滑滚动到 ProjectsSection，section 标题不被导航栏遮挡

#### Scenario: 从 Navbar 点击"项目"链接跳转
- **WHEN** 用户点击导航栏中的"项目"链接
- **THEN** 页面平滑滚动到 ProjectsSection，内容顶部与导航栏底部对齐

