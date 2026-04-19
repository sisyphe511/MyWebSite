## Why

个人品牌站目前缺少基础 SEO 配置，搜索引擎无法正确识别页面标题、描述和站点结构，导致搜索排名和社交分享体验差。添加基础 SEO 优化是个人品牌站上线前的必要步骤。

## What Changes

- 在 `index.html` 中设置 `<title>`、`<meta name="description">` 等基础 HTML meta tags
- 添加 Open Graph tags（`og:title`、`og:description`、`og:url`、`og:type`）支持社交分享预览
- 添加 `public/robots.txt`，允许 Google 爬虫索引全站
- 审查并修正现有组件的语义化 HTML（`<main>`、`<section>`、`<header>`、`<nav>`、`<h1>` 层级）

**Out of scope（严禁开发）：**
- sitemap.xml 生成
- 结构化数据（JSON-LD / Schema.org）
- 多语言 hreflang
- 动态 meta tags（每个 section 独立 title）
- Google Analytics / 统计埋点

## Capabilities

### New Capabilities

- `seo-meta`: 基础 HTML meta tags（title、description、Open Graph），部署于 `index.html`
- `seo-crawl`: robots.txt 配置，允许 Google 爬虫索引全站
- `semantic-html`: 语义化 HTML 审查与修正，确保正确使用 `<main>`、`<section>`、`<nav>`、`<h1>` 层级

### Modified Capabilities

（无现有 requirement 变更）

## Impact

- 修改文件：`index.html`（添加 meta tags）
- 新增文件：`public/robots.txt`
- 可能修改：`src/components/Navbar.tsx`、`src/App.tsx`（语义化 HTML 修正）
- 无新增外部依赖
