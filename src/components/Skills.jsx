import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../context/useLanguage'

const skillGroups = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', icon: 'html5', level: 90 },
      { name: 'CSS', icon: 'css', level: 85 },
      { name: 'JavaScript', icon: 'javascript', level: 80 },
      { name: 'React', icon: 'react', level: 75 },
      { name: 'Tailwind CSS', icon: 'tailwindcss', level: 85 },
    ],
  },
  {
    title: 'Tools & Workflow',
    skills: [
      { name: 'Git & GitHub', icon: 'git', level: 75 },
      { name: 'Vite', icon: 'vite', level: 70 },
      { name: 'Figma', icon: 'figma', level: 65 },
    ],
  },
]

// أيقونة المهارة من simpleicons، ولو فشلت بتظهر أيقونة كود بسيطة بدل صورة مكسورة
function SkillIcon({ skill }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-7 w-7 text-accent-soft"
        aria-hidden="true"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    )
  }

  return (
    <img
      src={`https://cdn.simpleicons.org/${skill.icon}/9B8AFF`}
      alt=""
      width="28"
      height="28"
      loading="lazy"
      className="h-7 w-7"
      onError={() => setFailed(true)}
    />
  )
}

// الشريط بيتملّي بحركة أول ما يظهر على الشاشة
function SkillBar({ level }) {
  const ref = useRef(null)
  const [filled, setFilled] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFilled(true)
          observer.disconnect()
        }
      },
      { threshold: 0.4 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className="h-1.5 overflow-hidden rounded-full bg-white/10"
      role="progressbar"
      aria-valuenow={level}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full rounded-full bg-gradient-to-r from-accent to-accent-soft shadow-[0_0_0.75rem_var(--color-accent-glow)] transition-[width] duration-1000 ease-out motion-reduce:transition-none"
        style={{ width: filled ? `${level}%` : '0%' }}
      />
    </div>
  )
}

function Skills() {
  const { t } = useLanguage()

  return (
    <section id="skills" className="reveal py-20 sm:py-28">
      <div className="shell">
        {/* العنوان */}
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t('My Skills')}
          </h2>
          <p className="mt-4 text-muted">
            {t('Technologies and tools I use to bring ideas to life')}
          </p>
          <span className="mx-auto mt-5 block h-1 w-12 rounded-full bg-accent" aria-hidden="true" />
        </div>

        <div className="space-y-12">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-6 flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.34em] text-accent-soft rtl:tracking-normal">
                {t(group.title)}
                <span className="h-px flex-1 bg-border" aria-hidden="true" />
              </h3>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="rounded-2xl border border-border bg-surface p-5 transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_0_2rem_-0.5rem_var(--color-accent-glow)]"
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <SkillIcon skill={skill} />
                      <span className="min-w-0 flex-1 truncate text-sm font-semibold text-white">
                        {skill.name}
                      </span>
                      <span dir="ltr" className="font-display text-sm font-bold text-accent-soft">
                        {skill.level}%
                      </span>
                    </div>
                    <SkillBar level={skill.level} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills