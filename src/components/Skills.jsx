import { useState } from 'react'
import { useLanguage } from '../context/useLanguage'

const skillGroups = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', icon: 'html5' },
      { name: 'CSS', icon: 'css' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'React', icon: 'react' },
      { name: 'Tailwind CSS', icon: 'tailwindcss' },
      { name: 'Git & GitHub', icon: 'git' },
    ],
  },
]

// أيقونة المهارة بلون كريمي. ولو فشلت بتظهر أيقونة كود بدل صورة مكسورة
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
        className="h-7 w-7 flex-none"
        aria-hidden="true"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    )
  }

  return (
    <img
      src={`https://cdn.simpleicons.org/${skill.icon}/F0EDCC`}
      alt=""
      width="28"
      height="28"
      loading="lazy"
      className="h-7 w-7 flex-none"
      onError={() => setFailed(true)}
    />
  )
}

function Skills() {
  const { t } = useLanguage()

  return (
    // قسم غامق: خلفية تيل ونص كريمي
    <section id="skills" className="bg-teal py-14 text-cream sm:py-20">
      <div className="shell reveal">
        {/* العنوان */}
        <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl rtl:tracking-normal">
            {t('My Skills')}
          </h2>
          <p className="mt-2 text-cream/70">
            {t('Technologies and tools I use to bring ideas to life')}
          </p>
          <span className="mx-auto mt-3 block h-1 w-12 rounded-full bg-cream" aria-hidden="true" />
        </div>

        <div className="space-y-12">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-6 flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.34em] text-cream/70 rtl:tracking-normal">
                {t(group.title)}
                <span className="h-px flex-1 bg-cream/15" aria-hidden="true" />
              </h3>

              <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center gap-3 rounded-2xl border border-cream/15 bg-cream/5 px-4 py-4 transition duration-300 hover:-translate-y-1 hover:border-cream/50 hover:bg-cream/10"
                  >
                    <SkillIcon skill={skill} />
                    <span className="min-w-0 truncate text-sm font-semibold">{skill.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills



