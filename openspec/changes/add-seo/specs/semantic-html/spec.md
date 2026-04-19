## ADDED Requirements

### Requirement: 主内容区使用 `<main>` 标签
页面 SHALL 使用 `<main>` 标签包裹主要内容区域（HeroSection、ProjectsSection、AboutSection），`<Navbar>` 保持在 `<main>` 外部。

#### Scenario: 页面包含唯一的 main 元素
- **WHEN** 页面渲染完成
- **THEN** DOM 中存在且仅存在一个 `<main>` 元素，包含所有主要 section 内容

#### Scenario: Navbar 不在 main 内部
- **WHEN** 页面渲染完成
- **THEN** `<nav>` 元素位于 `<main>` 标签之外

---

### Requirement: 标题层级正确
页面 SHALL 遵循正确的标题层级：全页面有且仅有一个 `<h1>`，各 section 标题使用 `<h2>`。

#### Scenario: 页面仅有一个 h1
- **WHEN** 页面渲染完成
- **THEN** DOM 中存在且仅存在一个 `<h1>` 元素（位于 HeroSection）

#### Scenario: section 标题使用 h2
- **WHEN** 页面渲染完成
- **THEN** ProjectsSection、AboutSection 等各 section 的标题使用 `<h2>` 标签

#### Scenario: 不存在跳级标题
- **GIVEN** 页面包含 h1 和 h2
- **WHEN** 页面渲染完成
- **THEN** 不存在从 h1 直接跳到 h3 或更深层级的情况

---

### Requirement: 导航使用 `<nav>` 标签
Navbar 组件 SHALL 使用 `<nav>` 标签作为根元素，包含 `aria-label` 属性标识导航用途。

#### Scenario: nav 元素存在
- **WHEN** 页面渲染完成
- **THEN** DOM 中存在 `<nav>` 元素，包含所有导航链接

#### Scenario: nav 包含 aria-label
- **WHEN** 页面渲染完成
- **THEN** `<nav>` 元素包含 `aria-label` 属性，值为非空字符串（如 "主导航"）
