import { useState } from 'react'

interface ProjectData {
  id: number
  name: string
  description: string
  imageUrl: string
  githubUrl: string
}

const projects: ProjectData[] = [
  {
    id: 1,
    name: '个人品牌站',
    description: '基于 React 19 + Vite + Tailwind CSS v4 构建的个人品牌站，支持亮/暗主题切换，配合粒子背景动效。',
    imageUrl: '/my-website/projects/project-1.png',
    githubUrl: 'https://github.com/yourusername/my-website',
  },
  {
    id: 2,
    name: '全栈任务管理器',
    description: '使用 Next.js + PostgreSQL 构建的任务管理应用，支持团队协作、实时更新和权限管理。',
    imageUrl: '/my-website/projects/project-2.png',
    githubUrl: 'https://github.com/yourusername/task-manager',
  },
  {
    id: 3,
    name: 'AI 代码审查工具',
    description: '集成 LLM 的代码审查 CLI 工具，自动检测潜在 Bug、安全漏洞和代码风格问题。',
    imageUrl: '/my-website/projects/project-3.png',
    githubUrl: 'https://github.com/yourusername/ai-code-review',
  },
  {
    id: 4,
    name: '开源组件库',
    description: '基于 Radix UI + Tailwind 的无障碍组件库，提供 30+ 可复用组件，支持主题定制。',
    imageUrl: '/my-website/projects/project-4.png',
    githubUrl: 'https://github.com/yourusername/ui-components',
  },
]

interface ProjectCardProps {
  project: ProjectData
}

function ProjectCard({ project }: ProjectCardProps) {
  const [imgError, setImgError] = useState(false)

  return (
    <div className="group flex flex-col rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 overflow-hidden hover:-translate-y-2 hover:shadow-xl transition-all duration-300 motion-reduce:hover:translate-y-0">
      {/* Screenshot */}
      <div className="relative w-full h-48 bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-950 dark:to-slate-800 flex items-center justify-center overflow-hidden">
        {!imgError ? (
          <img
            src={project.imageUrl}
            alt={project.name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-4xl font-bold text-purple-400 dark:text-purple-500 select-none">
            {project.name.charAt(0)}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 leading-snug">
          {project.name}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed flex-1">
          {project.description}
        </p>
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-purple-600 dark:text-purple-400 hover:text-purple-800 dark:hover:text-purple-300 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
          </svg>
          GitHub
        </a>
      </div>
    </div>
  )
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="scroll-mt-16 py-20 px-6 bg-slate-50 dark:bg-slate-900"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 dark:text-white mb-12 tracking-tight">
          我的项目
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
