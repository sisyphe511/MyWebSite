## ADDED Requirements

### Requirement: 基础 HTML meta tags
`index.html` 的 `<head>` SHALL 包含 `<title>`、`<meta name="description">` 标签，内容准确描述站点主题。

#### Scenario: title 标签存在且非空
- **WHEN** 浏览器加载页面
- **THEN** `<title>` 标签存在，内容包含站主姓名或品牌名，不为空或默认 Vite 占位文字

#### Scenario: description meta 标签存在
- **WHEN** 搜索引擎爬虫抓取页面
- **THEN** `<meta name="description">` 存在，content 长度在 50-160 字符之间

#### Scenario: description 缺失时的边界
- **GIVEN** description content 为空字符串
- **WHEN** 搜索引擎爬虫抓取页面
- **THEN** 此场景不应发生——description 必须硬编码非空值

---

### Requirement: Open Graph meta tags
`index.html` SHALL 包含 Open Graph meta tags，支持社交平台（微信、Twitter、LinkedIn）分享时展示预览卡片。

#### Scenario: 社交分享时展示预览标题和描述
- **WHEN** 用户将站点 URL 分享到支持 OG 协议的社交平台
- **THEN** 预览卡片显示 `og:title` 和 `og:description` 的内容，而非空白

#### Scenario: og:url 使用绝对路径
- **WHEN** 页面 HTML 被解析
- **THEN** `og:url` 的 content 为完整 HTTPS URL，包含域名和 base path

#### Scenario: og:type 标识页面类型
- **WHEN** 页面 HTML 被解析
- **THEN** `og:type` 的 content 为 `website`
