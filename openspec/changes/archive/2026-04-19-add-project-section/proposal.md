## Why

个人品牌站目前只有 Hero Section，缺乏展示实际作品的区域，访客无法了解站主的项目经历和技术能力。添加项目展示区是个人品牌站的核心内容，也是 Hero Section CTA 按钮的目标锚点。

## What Changes

- 新增 `ProjectsSection` 组件，显示在 Hero Section 下方，包含 `id="projects"` 锚点
- 卡片式布局，每张卡片展示：项目截图、项目名称、项目简介、GitHub 链接
- 最少展示 4 个项目，数据硬编码在组件内
- 鼠标悬浮时卡片有微特效（轻微上移 + 阴影加深）
- **修改** Hero Section CTA 按钮锚点从 `#projects`（已存在但无目标）变为实际可跳转的 `#projects` section
- 项目截图使用 lazy loading

**Out of scope（严禁开发）：**
- 项目详情页
- 项目搜索功能

## Capabilities

### New Capabilities

- `projects-section`: 项目展示区块，卡片式布局，展示截图、名称、简介、GitHub 链接，支持悬浮微特效

### Modified Capabilities

- `hero-section`: CTA 按钮锚点目标 `#projects` 现在有实际对应的 section，需在 spec 中补充此依赖关系说明

## Impact

- 新增文件：`src/components/ProjectsSection.tsx`
- 修改文件：`src/App.tsx`（引入并渲染 `<ProjectsSection>`）
- `hero-section` 的 CTA 按钮行为不变（锚点 `#projects` 已在 spec 中定义），但现在有实际目标
- 项目截图资源需放置于 `public/` 或 `src/assets/` 目录
- 无新增外部依赖
