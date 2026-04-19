## ADDED Requirements

### Requirement: 全屏展示区块
Hero Section SHALL 占满视口全高（`100svh`），内容在垂直和水平方向均居中显示。

#### Scenario: 标准桌面分辨率下全屏显示
- **GIVEN** 用户在桌面浏览器（宽度 ≥ 1024px）打开页面
- **WHEN** 页面加载完成
- **THEN** Hero Section 高度等于视口高度，内容区域在视口中垂直居中

#### Scenario: 移动端竖屏下的地址栏影响
- **GIVEN** 用户在手机浏览器（宽度 < 768px）打开页面，浏览器地址栏可见
- **WHEN** 页面加载完成
- **THEN** Hero Section 高度使用 `100svh`（small viewport height），不被地址栏遮挡

#### Scenario: 超小屏幕（< 320px）内容不溢出
- **GIVEN** 用户在宽度小于 320px 的设备上打开页面
- **WHEN** 页面加载完成
- **THEN** 姓名、职业、介绍语、CTA 按钮均可见且不发生横向溢出

---

### Requirement: 个人信息内容展示
Hero Section SHALL 展示站主的姓名、职业头衔和一句话介绍。

#### Scenario: 正常内容渲染
- **GIVEN** 组件中硬编码了姓名、职业、介绍语
- **WHEN** Hero Section 渲染
- **THEN** 三项内容均显示在内容区域内，层级顺序为：姓名 → 职业 → 介绍语

#### Scenario: 长文本不破坏布局
- **GIVEN** 介绍语长度超过 60 个字符
- **WHEN** Hero Section 渲染
- **THEN** 介绍语自动换行，不超出容器宽度，不压缩按钮区域

---

### Requirement: CTA 按钮
Hero Section SHALL 包含一个指向项目区块的 CTA 按钮。

#### Scenario: 点击 CTA 按钮跳转锚点
- **GIVEN** 用户看到 Hero Section 中的 CTA 按钮
- **WHEN** 用户点击按钮
- **THEN** 页面滚动到 `#projects` 锚点位置（若不存在，则无跳转行为，不报错）

#### Scenario: CTA 按钮键盘可访问
- **GIVEN** 用户使用键盘导航
- **WHEN** 焦点移动到 CTA 按钮并按下 Enter 或 Space
- **THEN** 触发与鼠标点击相同的跳转行为

---

### Requirement: CSS 渐变背景
Hero Section 背景 SHALL 使用 CSS 渐变色，亮色与暗色模式下渐变色各自适配。

#### Scenario: 亮色模式渐变背景
- **GIVEN** 当前主题为亮色
- **WHEN** Hero Section 渲染
- **THEN** 背景呈现浅色调渐变（偏紫/蓝科技感），文字可读性良好

#### Scenario: 暗色模式渐变背景
- **GIVEN** 当前主题为暗色
- **WHEN** Hero Section 渲染
- **THEN** 背景呈现深色调渐变（深紫/深蓝），文字可读性良好

---

### Requirement: Canvas 粒子背景叠加
Hero Section 背景 SHALL 在 CSS 渐变层之上叠加 Canvas 粒子效果，粒子以散点形式静态分布。

#### Scenario: 粒子正常渲染
- **GIVEN** 用户设备未开启 `prefers-reduced-motion`
- **WHEN** Hero Section 渲染完成
- **THEN** Canvas 层可见，随机散点粒子覆盖整个 Hero 背景区域

#### Scenario: 减少动态效果时降级为纯渐变
- **GIVEN** 用户系统开启了 `prefers-reduced-motion: reduce`
- **WHEN** Hero Section 渲染
- **THEN** Canvas 层不渲染，仅显示 CSS 渐变背景，无粒子

#### Scenario: 窗口大小变化时粒子层自适应
- **GIVEN** Hero Section 已渲染，Canvas 粒子可见
- **WHEN** 用户调整浏览器窗口大小
- **THEN** Canvas 尺寸重新适配，粒子重新分布，不出现拉伸或空白
