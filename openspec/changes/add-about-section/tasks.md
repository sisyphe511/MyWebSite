## 1. 资源准备

- [x] 1.1 新建 `src/assets/about/` 目录，放置站主照片，命名为 `avatar.jpg`

## 2. AboutSection 组件

- [x] 2.1 新建 `src/components/AboutSection.tsx`，根元素添加 `id="about"` 和 `scroll-mt-16`
- [x] 2.2 实现左图右文两栏布局（`grid grid-cols-1 md:grid-cols-2 gap-12`）
- [x] 2.3 实现左侧照片区域：`loading="lazy"`，`onError` 时切换占位头像（渐变背景 + 首字母）
- [x] 2.4 实现右侧 3 段个人简介文字，数据硬编码为 `const paragraphs: string[]`
- [x] 2.5 在简介文字下方添加品牌标签"赋范空间"（badge 样式，accent 色背景，圆角）

## 3. 主题适配

- [x] 3.1 section 背景使用 `bg-white dark:bg-slate-900`
- [x] 3.2 简介文字使用 `text-gray-700 dark:text-gray-300`
- [x] 3.3 品牌标签使用 `bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300`

## 4. App 集成

- [x] 4.1 在 `App.tsx` 中引入并渲染 `<AboutSection />`，置于 `<ProjectsSection />` 之后

## 5. 验证

- [x] 5.1 构建验证（`npm run build` 无报错）
- [ ] 5.2 手动验证：桌面端左图右文两栏正常显示
- [ ] 5.3 手动验证：移动端单列（照片在上，文字在下）正常显示
- [ ] 5.4 手动验证：照片缺失时占位头像正常显示，布局不崩溃
- [ ] 5.5 手动验证：亮/暗主题切换后样式正确更新
- [ ] 5.6 手动验证：品牌标签"赋范空间"正常显示
