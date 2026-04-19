## Why

个人品牌站目前缺少"关于我"区域，访客无法了解站主的个人背景、理念和品牌定位。添加 About Section 是个人品牌站的核心内容，帮助访客建立对站主的第一印象。

## What Changes

- 新增 `AboutSection` 组件，显示在 `ProjectsSection` 下方
- 左侧展示站主照片（支持 lazy loading，缺失时显示占位头像）
- 右侧展示 3 段个人简介文字
- 下方展示品牌标签"赋范空间"
- 支持亮/暗主题适配

**Out of scope（严禁开发）：**
- 联系我的表单
- 社交媒体链接
- 技能进度条或图表

## Capabilities

### New Capabilities

- `about-section`: 关于我区域，左图右文两栏布局，包含个人照片、3 段简介文字、品牌标签

### Modified Capabilities

（无现有 requirement 变更）

## Impact

- 新增文件：`src/components/AboutSection.tsx`
- 新增资源：`src/assets/about/avatar.jpg`（站主照片）
- 修改文件：`src/App.tsx`（引入并渲染 `<AboutSection />`）
- 无新增外部依赖
