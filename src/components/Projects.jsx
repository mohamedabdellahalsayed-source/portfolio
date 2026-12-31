import MoreLink from './MoreLink'
import { useSection } from '../site'
import { useLanguage } from '../context/useLanguage'

import { useItems } from '../useItems'

function Projects({ page }) {
  const { t } = useLanguage()
  const sec = useSection('projects')
  const allProjects = useItems('projects')
  const shown = page ? allProjects : allProjects.slice(0, 4)


  return (
    <section id="projects" className="reveal py-24 px-6 max-w-6xl mx-auto scroll-mt-20 bg-transparent">
      <h2 className="text-3xl font-bold text-white mb-4 text-center">
        {sec.title}
      </h2>
      <p className="text-gray-400 mb-12 text-center">
        {sec.subtitle}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {shown.map((project) => (
          <div key={project.id || project.title}
            className="bg-[#4a3278] border border-white/10 rounded-xl overflow-hidden hover:border-[#7F77DD] hover:-translate-y-1 transition duration-300">
            {project.image && (
              <img src={project.image} alt={project.title}
                className={project.id
                  ? 'w-full aspect-video object-contain bg-black/20'
                  : 'w-full h-48 object-cover object-top'} />
            )}
            <div className="p-6">
              <h3 className="text-xl font-semibold text-white mb-2">{project.title}</h3>
              <p className="text-gray-400 text-sm mb-3">{t(project.description)}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech?.split(',').filter(Boolean).map((tech) => (
                  <span key={tech} className="text-xs bg-[#7F77DD]/15 text-[#AFA9EC] border border-[#7F77DD]/30 px-2.5 py-1 rounded-full">
                    {tech.trim()}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer"
                    className="text-sm font-medium text-white border border-white/20 px-4 py-2 rounded-lg hover:border-[#7F77DD] hover:text-[#AFA9EC] transition">
                    GitHub
                  </a>
                )}
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer"
                    className="text-sm font-medium text-white bg-[#7F77DD] px-4 py-2 rounded-lg hover:bg-[#534AB7] transition">
                    {t('Live Demo')}
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {!page && allProjects.length > 4 && <MoreLink section="projects" />}
    </section>
  )
}

export default Projects