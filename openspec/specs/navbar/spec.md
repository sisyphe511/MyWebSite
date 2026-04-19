# navbar Specification

## Purpose
TBD - created by archiving change add-navigation. Update Purpose after archive.
## Requirements
### Requirement: 固定顶部导航栏

导航栏 SHALL 固定在视口顶部（`position: fixed`），不随页面滚动消失，z-index 高于所有页面内容。

#### Scenario: 页面滚动时导航栏保持可见

- **WHEN** 用户向下滚动页面
- **THEN** 导航栏始终固定在视口顶部，不随内容滚动

#### Scenario: 页面内容不被导航栏遮挡

- **WHEN** 页面首次加载
- **THEN** 第一个 section 的内容顶部与导航栏底部对齐，无内容被遮挡

### Requirement: 品牌标识

导航栏左侧 SHALL 展示个人名字或 Logo，点击后平滑滚动回页面顶部（`#hero`）。

#### Scenario: 点击品牌名回到顶部

- **WHEN** 用户点击导航栏左侧品牌名
- **THEN** 页面平滑滚动到 `#hero` section

#### Scenario: 品牌名在亮/暗主题下均可读

- **WHEN** 用户切换主题
- **THEN** 品牌名文字颜色随主题变化，保持与背景的对比度

### Requirement: 锚点导航链接

导航栏右侧 SHALL 包含三个链接：首页（`#hero`）、项目（`#projects`）、联系我（`#contact`）。点击任意链接触发平滑滚动到对应 section。

#### Scenario: 点击导航链接平滑滚动

- **WHEN** 用户点击"首页"链接
- **THEN** 页面以平滑动画滚动到 `id="hero"` 的元素

#### Scenario: 目标 section 不存在时

- **WHEN** 用户点击指向尚未实现的 section 的链接（如 `#projects`）
- **THEN** 页面不报错，链接行为降级为无操作或跳转到页面顶部

### Requirement: 毛玻璃背景效果

导航栏背景 SHALL 使用 `backdrop-blur` 毛玻璃效果，配合半透明背景色，使下方内容在滚动时保持可见但模糊。

#### Scenario: 滚动时背景模糊效果生效

- **WHEN** 页面内容滚动到导航栏下方
- **THEN** 导航栏背景呈现毛玻璃模糊效果，下方内容可见但模糊

#### Scenario: 不支持 backdrop-filter 的浏览器

- **WHEN** 浏览器不支持 `backdrop-filter`
- **THEN** 导航栏降级为纯色半透明背景，功能不受影响

### Requirement: 主题响应

导航栏 SHALL 响应亮/暗主题切换，包含 ThemeToggle 按钮，与页面其他元素主题保持一致。

#### Scenario: 切换到暗色主题

- **WHEN** 用户点击 ThemeToggle 切换到暗色模式
- **THEN** 导航栏背景、文字、链接颜色均切换为暗色主题对应样式

#### Scenario: prefers-reduced-motion 环境

- **WHEN** 用户系统开启了 `prefers-reduced-motion`
- **THEN** 导航链接的平滑滚动动画被禁用，改为瞬间跳转

