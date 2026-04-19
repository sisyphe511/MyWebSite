## ADDED Requirements

### Requirement: 手动主题切换
系统 SHALL 提供主题切换按钮，允许用户在亮色和暗色模式之间手动切换。

#### Scenario: 点击按钮切换到暗色模式
- **GIVEN** 当前主题为亮色
- **WHEN** 用户点击主题切换按钮
- **THEN** 页面切换为暗色模式，按钮图标/状态更新，整个页面颜色方案立即响应

#### Scenario: 点击按钮切换回亮色模式
- **GIVEN** 当前主题为暗色
- **WHEN** 用户点击主题切换按钮
- **THEN** 页面切换回亮色模式，按钮图标/状态更新

#### Scenario: 切换按钮的无障碍标签
- **GIVEN** 屏幕阅读器用户聚焦到主题切换按钮
- **WHEN** 读取按钮的 accessible name
- **THEN** 读出当前操作意图（如"切换到暗色模式"或"切换到亮色模式"）

---

### Requirement: 主题偏好持久化
系统 SHALL 将用户的主题选择持久化到 `localStorage`，在刷新或重新打开页面后恢复。

#### Scenario: 刷新后恢复用户选择的暗色主题
- **GIVEN** 用户手动切换到暗色模式
- **WHEN** 用户刷新页面
- **THEN** 页面以暗色主题加载，无需用户重新切换

#### Scenario: 刷新后恢复用户选择的亮色主题
- **GIVEN** 用户手动切换到亮色模式（覆盖系统暗色偏好）
- **WHEN** 用户刷新页面
- **THEN** 页面以亮色主题加载

#### Scenario: 首次访问时遵循系统偏好
- **GIVEN** 用户首次访问，localStorage 中无主题记录
- **WHEN** 页面加载
- **THEN** 主题跟随系统 `prefers-color-scheme` 偏好（深色系统 → 暗色主题；浅色系统 → 亮色主题）

---

### Requirement: 防止页面主题闪烁（FOUC）
系统 SHALL 在页面渲染前确定主题，不允许出现亮色闪白后切换到暗色的现象。

#### Scenario: 暗色主题用户刷新页面无闪烁
- **GIVEN** 用户上次使用暗色主题，现在刷新页面
- **WHEN** 浏览器开始渲染 HTML
- **THEN** 页面从第一帧起即以暗色主题呈现，无白色闪烁

#### Scenario: localStorage 读取失败时的降级行为
- **GIVEN** localStorage 不可用（如隐私模式限制）
- **WHEN** 页面加载
- **THEN** 系统降级为跟随 `prefers-color-scheme`，不抛出未捕获异常，页面正常渲染
