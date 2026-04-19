## ADDED Requirements

### Requirement: Hero Section 顶部间距

Hero Section SHALL 在顶部预留与导航栏等高的间距（`padding-top: 64px` / Tailwind `pt-16`），确保固定导航栏不遮挡 Hero 内容。Hero Section 根元素 SHALL 包含 `id="hero"` 属性，作为导航锚点目标，并设置 `scroll-margin-top: 64px`（Tailwind `scroll-mt-16`）以确保锚点跳转后内容不被导航栏遮挡。

#### Scenario: 页面加载时 Hero 内容完整可见

- **WHEN** 用户首次加载页面
- **THEN** Hero Section 的标题和内容完整显示在导航栏下方，无内容被遮挡

#### Scenario: 从其他 section 点击"首页"跳回

- **WHEN** 用户在页面底部点击导航栏"首页"链接
- **THEN** 页面平滑滚动到 Hero Section，Hero 标题顶部与导航栏底部对齐，不被遮挡

#### Scenario: ThemeToggle 不再出现在 Hero Section 内部

- **WHEN** 页面渲染完成
- **THEN** Hero Section 内部不再包含 ThemeToggle 按钮（已迁移至 Navbar）
