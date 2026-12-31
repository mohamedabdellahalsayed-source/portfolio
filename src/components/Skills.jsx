import { useState } from 'react'
import { useSection } from '../site'

function SkillIcon({ skill }) {
  const [failed, setFailed] = useState(false)
  const slug = skill.icon || skill.name?.toLowerCase().replace(/[^a-z0-9]/g, '')

  if (failed || !slug) {
    return <span className="text-xl font-bold" aria-hidden="true">{'</>'}</span>
  }

  return (
    <img src={`https://cdn.simpleicons.org/${slug}/F0EDCC`} alt="" loading="lazy"
      className="h-7 w-7 flex-none" onError={() => setFailed(true)} />
  )
}

function Skills() {
  const sec = useSection('skills')
  const groups = sec.groups || [{ title: 'Frontend', items: sec.items || [] }]

  return (
    <section id="skills" className="py-14 text-white sm:py-20">
      <div className="reveal mx-auto max-w-4xl px-6">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">{sec.title}</h2>
          <p className="mt-2 text-white/70">{sec.subtitle}</p>
        </div>

        <div className="space-y-10">
          {groups.map((group, i) => (
            <div key={i}>
              <h3 className="mb-5 flex items-center gap-4 font-bold uppercase text-white/70">
                {group.title}
                <span className="h-px flex-1 bg-white/15" />
              </h3>

              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {(group.items || []).map((skill, n) => (
                  <li key={n}
                    className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 p-4 transition hover:-translate-y-1 hover:border-white/50">
                    <SkillIcon key={skill.icon || skill.name} skill={skill} />
                    <span className="truncate font-semibold">{skill.name}</span>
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