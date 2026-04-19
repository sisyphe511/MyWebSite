import { useTheme } from '../hooks/useTheme'
import { ParticleCanvas } from './ParticleCanvas'

export function HeroSection() {
  const { theme } = useTheme()
  const particleColor = theme === 'dark' ? 'rgba(200,200,255,0.8)' : 'rgba(60,40,120,0.6)'

  return (
    <section id="hero" className="relative flex items-center justify-center min-h-svh overflow-hidden bg-gradient-to-br from-slate-100 via-purple-50 to-blue-100 dark:from-slate-950 dark:via-purple-950 dark:to-slate-900 pt-16 scroll-mt-16">
      {/* Particle layer — z-0 */}
      <ParticleCanvas color={particleColor} />

      {/* Content — z-10 */}
      <div className="relative z-10 text-center px-6 max-w-2xl">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-3">
          你的名字
        </h1>
        <p className="text-xl font-medium text-purple-600 dark:text-purple-400 mb-4">
          全栈开发工程师
        </p>
        <p className="text-base text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
          我专注于构建高性能、易访问、体验优雅的 Web 应用。
        </p>
        <a
          href="#projects"
          className="inline-block px-8 py-3 rounded-full bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 text-white font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600 transition-colors"
        >
          查看我的作品
        </a>
      </div>
    </section>
  )
}
