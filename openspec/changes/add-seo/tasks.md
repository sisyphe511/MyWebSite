## 1. SEO Meta Tags

- [x] 1.1 修改 `index.html`，将 `<title>` 更新为站主姓名 + 职业描述（如"张三 | 全栈工程师"）
- [x] 1.2 在 `index.html` 中添加 `<meta name="description" content="...">`，内容 50-160 字符
- [x] 1.3 在 `index.html` 中添加 Open Graph tags：`og:title`、`og:description`、`og:url`、`og:type`

## 2. robots.txt

- [x] 2.1 在 `public/` 目录下新建 `robots.txt`，内容为 `User-agent: *` + `Allow: /`

## 3. 语义化 HTML

- [x] 3.1 在 `App.tsx` 中用 `<main>` 包裹 HeroSection、ProjectsSection、AboutSection
- [x] 3.2 确认 `Navbar.tsx` 根元素为 `<nav>`，并添加 `aria-label="主导航"`
- [x] 3.3 确认 HeroSection 标题使用 `<h1>`，全页面仅此一个 `<h1>`
- [x] 3.4 确认 ProjectsSection、AboutSection 标题使用 `<h2>`，不跳级

## 4. 验证

- [x] 4.1 构建验证（`npm run build` 无报错）
- [ ] 4.2 手动验证：浏览器标签页显示正确 title
- [ ] 4.3 手动验证：`dist/robots.txt` 文件存在，内容正确
- [ ] 4.4 手动验证：使用浏览器开发者工具检查 `<head>` 中 meta tags 完整
- [ ] 4.5 手动验证：使用开发者工具检查页面 DOM，确认 `<main>`、`<nav>`、`<h1>`、`<h2>` 层级正确
