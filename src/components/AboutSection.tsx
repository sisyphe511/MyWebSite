import { useState } from 'react'

// 使用动态路径，文件不存在时 onError 降级为占位头像
const avatarImg = new URL('../assets/about/avatar.jpg', import.meta.url).href

const paragraphs: string[] = [
  '你好，我是赋范空间的创始人，一名专注于 AI 与全栈开发的工程师。我相信技术的价值在于解决真实问题，而不仅仅是炫技。',
  '过去几年，我深耕 React、TypeScript 和云原生架构，同时探索 AI 辅助开发的边界。我热衷于将复杂的技术概念转化为清晰、可落地的解决方案。',
  '赋范空间是我分享技术思考、项目实践和学习心得的地方。如果你也在探索技术与创造力的交汇点，欢迎一起交流。',
]

export function AboutSection() {
  const [imgError, setImgError] = useState(false)

  return (
    <section
      id="about"
      className="scroll-mt-16 py-20 bg-white dark:bg-slate-900"
    >
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* 左侧：照片区域 */}
          <div className="flex justify-center">
            {imgError ? (
              <div className="w-64 h-64 rounded-2xl shadow-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
                <span className="text-white text-6xl font-bold select-none">赋</span>
              </div>
            ) : (
              <img
                src={avatarImg}
                alt="站主照片"
                loading="lazy"
                onError={() => setImgError(true)}
                className="w-64 h-64 object-cover rounded-2xl shadow-lg"
              />
            )}
          </div>

          {/* 右侧：简介文字 */}
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">关于我</h2>
            {paragraphs.map((text, i) => (
              <p key={i} className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {text}
              </p>
            ))}
            {/* 品牌标签 */}
            <div className="mt-2">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300">
                赋范空间
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
