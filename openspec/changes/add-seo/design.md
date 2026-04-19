## Context

个人品牌站基于 React 19 + Vite 7，部署于 GitHub Pages（base path `/my-website/`）。当前 `index.html` 仅有默认 Vite 模板的 `<title>`，无 description、Open Graph 等 meta tags，搜索引擎和社交平台无法正确解析页面信息。

## Goals / Non-Goals

**Goals:**
- 在 `index.html` 中静态写入 title、description、Open Graph meta tags
- 新增 `public/robots.txt`，允许 Google 爬虫索引全站
- 审查并修正各组件的语义化 HTML 结构

**Non-Goals:**
- sitemap.xml、JSON-LD 结构化数据
- 动态 meta tags（React Helmet 等运行时方案）
- Google Analytics / 统计埋点

## Decisions

**1. 静态 meta tags 写入 `index.html`，不引入 react-helmet**
站点为单页应用但内容固定，无多路由场景，静态写入 `index.html` 足够。引入 react-helmet 会增加运行时开销，且对 GitHub Pages 静态部署无额外收益。

**2. Open Graph 使用绝对 URL**
`og:url`、`og:image` 必须使用绝对 URL。部署域名为 `https://<username>.github.io/my-website/`，在 `index.html` 中硬编码完整 URL。

**3. robots.txt 放置于 `public/` 目录**
Vite 构建时会将 `public/` 下的文件原样复制到 `dist/`，robots.txt 会出现在站点根路径 `/robots.txt`，符合爬虫规范。

**4. 语义化 HTML：`<main>` 包裹主内容区**
在 `App.tsx` 中用 `<main>` 包裹 HeroSection、ProjectsSection、AboutSection，`<Navbar>` 保持在 `<main>` 外部。各 section 已使用 `<section>` 标签，`<h1>` 仅在 HeroSection 出现一次，`<h2>` 用于各 section 标题。

## Risks / Trade-offs

- **og:image 需要真实图片资源** → 暂用站点 favicon 或占位图，后续替换为真实 OG 图片
- **GitHub Pages base path 影响绝对 URL** → 所有绝对 URL 需包含 `/my-website/` 路径前缀

## Migration Plan

1. 修改 `index.html`，添加 meta tags
2. 新增 `public/robots.txt`
3. 审查 `App.tsx` 及各组件，补充 `<main>` 包裹和语义化标签
4. `npm run build` 验证构建无报错
5. 无破坏性变更，无需回滚策略
