## Why

个人品牌站目前是 Vite 脚手架默认页面，没有任何个人信息展示。访客打开网站时缺乏第一印象，无法了解站主的身份与职业定位。Hero Section 是个人品牌站的核心入口，需要优先建立。

## What Changes

- 新增全屏 Hero Section 组件，展示姓名、职业头衔与一句话介绍
- 新增 Canvas 粒子背景层（叠加在 CSS 渐变底色之上）
- 新增亮色 / 暗色主题切换按钮及状态管理（localStorage 持久化）
- 替换 `App.tsx` 中的 Vite 默认模板内容为 Hero Section
- 新增 Tailwind `dark:` class 策略支持（通过 `<html>` class 控制）
- 在 `<head>` 中注入内联脚本，防止主题切换时的页面闪烁（FOUC）

**Out of Scope（严禁开发）：**
- 不做任何动画效果（包括文字淡入、粒子运动轨迹动画等）
- 不做导航栏（Navbar）
- 不做任何后端 API 或服务端逻辑
- 不做路由系统（react-router）
- 不做其他页面区块（About、Projects、Contact 等）

## Capabilities

### New Capabilities

- `hero-section`：全屏 Hero 区块，包含姓名、职业、介绍语、CTA 按钮，背景为 CSS 渐变 + Canvas 粒子
- `theme-switcher`：亮色 / 暗色主题切换，读写 localStorage，初始化防 FOUC 脚本

### Modified Capabilities

（无——项目当前无任何既有 spec，无需修改现有规范）

## Impact

**文件变更：**
- `src/App.tsx`：清空 Vite 默认模板，挂载 `<HeroSection>`
- `src/index.css`：新增 Tailwind `dark:` class 策略配置（darkMode），保留现有 CSS 变量
- `index.html`：`<head>` 中新增内联主题初始化脚本

**新增文件：**
- `src/components/HeroSection.tsx`
- `src/components/ParticleCanvas.tsx`
- `src/components/ThemeToggle.tsx`
- `src/hooks/useTheme.ts`

**依赖变更：**
- 无需引入新的第三方库（Canvas 粒子为手写实现，零额外依赖）

**现有功能影响：**
- Vite 默认模板内容将被完全替换，现有的 `App.css` 中的 `.hero`、`.counter` 等样式规则可以安全删除
