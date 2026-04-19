## Phase 1. 主题切换基础设施

> 建立全局暗色模式机制，所有后续组件依赖此基础。

- [x] 1.1 在 `index.html` 的 `<head>` 中添加防 FOUC 内联脚本（读取 localStorage 或 prefers-color-scheme，在渲染前设置 `<html class="dark">`）
- [x] 1.2 在 `tailwind.config` 或 `index.css` 中配置 Tailwind v4 的 `darkMode: 'class'` 策略
- [x] 1.3 创建 `src/hooks/useTheme.ts`：封装主题状态、localStorage 读写、`<html>` class 切换逻辑
- [x] 1.4 创建 `src/components/ThemeToggle.tsx`：图标按钮，调用 `useTheme`，包含正确的 `aria-label`

---

## Phase 2. Hero Section 布局与内容

> 搭建 Hero 的骨架结构和静态内容，不含背景效果。

- [x] 2.1 清空 `src/App.tsx` 中的 Vite 默认模板内容，挂载 `<HeroSection>`
- [x] 2.2 创建 `src/components/HeroSection.tsx`：全屏容器（`100svh`），flex 垂直居中，`position: relative`
- [x] 2.3 在 `HeroSection` 中添加内容区：姓名（`<h1>`）、职业（`<p>`）、一句话介绍（`<p>`）
- [x] 2.4 在 `HeroSection` 中添加 CTA 按钮（`<a href="#projects">`），样式使用 Tailwind，支持键盘访问
- [x] 2.5 在 `HeroSection` 右上角放置 `<ThemeToggle>`（`position: absolute`，`top`/`right` 定位）

---

## Phase 3. 背景效果

> 添加 CSS 渐变底色和 Canvas 粒子叠加层。

- [x] 3.1 在 `HeroSection` 中添加 CSS 渐变背景（亮色/暗色各一套，使用 Tailwind `dark:` 前缀）
- [x] 3.2 创建 `src/components/ParticleCanvas.tsx`：Canvas 元素，`position: absolute`，`z-index: 0`，尺寸撑满父容器
- [x] 3.3 在 `ParticleCanvas` 中实现粒子绘制逻辑：`useEffect` 中生成随机散点，`requestAnimationFrame` 渲染（静态，不做运动动画）
- [x] 3.4 在 `ParticleCanvas` 中添加 `prefers-reduced-motion` 检测：若开启则跳过 Canvas 渲染
- [x] 3.5 在 `ParticleCanvas` 中监听 `resize` 事件，重置 Canvas 尺寸并重绘粒子；在 `useEffect` cleanup 中移除监听器
- [x] 3.6 将 `<ParticleCanvas>` 嵌入 `HeroSection`，确认内容层 `z-index` 高于粒子层

---

## Phase 4. 暗色模式适配与收尾

> 验证亮/暗模式下所有元素的视觉正确性，清理旧代码。

- [x] 4.1 为 `HeroSection` 中的文字、按钮添加 `dark:` Tailwind 类，确保暗色模式下对比度达标
- [x] 4.2 调整 `ParticleCanvas` 粒子颜色：亮色模式用深色粒子，暗色模式用浅色粒子（通过 `useTheme` 传入颜色参数）
- [x] 4.3 删除 `src/App.css` 中 Vite 默认模板的无用样式（`.hero`、`.counter`、`.framework` 等）
- [x] 4.4 在移动端（< 768px）验证布局：内容不溢出，按钮可点击，粒子层不遮挡文字
