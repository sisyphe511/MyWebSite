## MODIFIED Requirements

### Requirement: CTA 按钮
Hero Section SHALL 包含一个指向项目区块的 CTA 按钮，点击后平滑滚动到 `#projects` section。

#### Scenario: 点击 CTA 按钮跳转锚点
- **GIVEN** 用户看到 Hero Section 中的 CTA 按钮
- **WHEN** 用户点击按钮
- **THEN** 页面平滑滚动到 `id="projects"` 的 ProjectsSection，内容不被导航栏遮挡

#### Scenario: CTA 按钮键盘可访问
- **GIVEN** 用户使用键盘导航
- **WHEN** 焦点移动到 CTA 按钮并按下 Enter 或 Space
- **THEN** 触发与鼠标点击相同的跳转行为
