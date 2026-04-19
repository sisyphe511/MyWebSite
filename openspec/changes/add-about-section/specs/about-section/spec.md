## ADDED Requirements

### Requirement: 左图右文两栏布局
AboutSection SHALL 以左图右文的两栏网格布局展示，移动端自动降级为单列（照片在上，文字在下）。

#### Scenario: 桌面端两栏显示
- **GIVEN** 用户在宽度 ≥ 768px 的设备上访问
- **WHEN** AboutSection 渲染完成
- **THEN** 左侧显示站主照片，右侧显示个人简介，两栏并排展示

#### Scenario: 移动端单列降级
- **GIVEN** 用户在宽度 < 768px 的设备上访问
- **WHEN** AboutSection 渲染完成
- **THEN** 照片显示在上方，简介文字显示在下方，单列排列，内容不溢出

---

### Requirement: 站主照片展示
AboutSection 左侧 SHALL 展示一张站主照片，使用 lazy loading，照片加载失败时显示占位头像，不破坏布局。

#### Scenario: 照片正常加载
- **WHEN** AboutSection 渲染，照片资源存在
- **THEN** 左侧显示站主照片，圆角样式，比例正常，无拉伸

#### Scenario: 照片加载失败降级
- **GIVEN** 照片资源不存在或加载失败
- **WHEN** AboutSection 渲染
- **THEN** 左侧显示占位头像（渐变背景 + 首字母），布局不崩溃，与正常状态尺寸一致

#### Scenario: 照片使用懒加载
- **WHEN** AboutSection 渲染
- **THEN** 照片元素包含 `loading="lazy"` 属性，不阻塞首屏渲染

---

### Requirement: 个人简介文字
AboutSection 右侧 SHALL 展示 3 段个人简介文字，内容硬编码在组件内。

#### Scenario: 正常渲染 3 段文字
- **WHEN** AboutSection 渲染完成
- **THEN** 右侧显示 3 段独立的简介文字，段落间有适当间距

#### Scenario: 长文本不破坏布局
- **GIVEN** 某段简介文字超过 100 个字符
- **WHEN** AboutSection 渲染
- **THEN** 文字自动换行，不超出容器宽度，不压缩照片区域

---

### Requirement: 品牌标签
AboutSection SHALL 在简介文字下方展示品牌标签"赋范空间"，作为站主的品牌定位标识。

#### Scenario: 品牌标签正常显示
- **WHEN** AboutSection 渲染完成
- **THEN** "赋范空间"标签显示在简介文字下方，样式突出，与正文有视觉区分

---

### Requirement: 亮/暗主题适配
AboutSection SHALL 响应全局主题切换，背景、文字、边框颜色在亮色和暗色模式下各自适配。

#### Scenario: 暗色模式下样式
- **GIVEN** 当前主题为暗色
- **WHEN** AboutSection 渲染
- **THEN** 背景为深色调，文字颜色保持可读性，与页面整体暗色风格一致

#### Scenario: 亮色模式下样式
- **GIVEN** 当前主题为亮色
- **WHEN** AboutSection 渲染
- **THEN** 背景为浅色调，文字颜色保持可读性

---

### Requirement: 锚点标识
AboutSection 根元素 SHALL 包含 `id="about"` 属性，并设置 `scroll-margin-top: 64px`（`scroll-mt-16`），确保固定导航栏不遮挡内容。

#### Scenario: 从 Navbar 点击"关于"链接跳转
- **WHEN** 用户点击导航栏中的"关于"链接
- **THEN** 页面平滑滚动到 AboutSection，内容顶部与导航栏底部对齐，不被遮挡
