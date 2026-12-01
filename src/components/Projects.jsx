import { useState } from 'react'
import { useLanguage } from '../context/useLanguage'

const base = import.meta.env.BASE_URL

const projects = [
  {
    title: 'Movie & TV Explorer',
    description:
      'A movie and TV discovery app built with React and the TMDB API, featuring live search, trending titles, and a favorites system with localStorage persistence.',
    tech: ['React', 'Tailwind CSS', 'TMDB API', 'React Router'],
    image: `${base}projects/movie-explorer.png`,
    github: 'https://github.com/mohamedabdellahalsayed-source/movie-explorer',
    live: 'https://mohamedabdellahalsayed-source.github.io/movie-explorer/',
  },
  {
    title: 'Ecommerce Store',
    description:
      'An Arabic (RTL) e-commerce storefront with product search, category filtering, and a shopping cart with live item count.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: `${base}projects/ecommerce-store.png`,
    github: 'https://github.com/mohamedabdellahalsayed-source/ecommerce-store',
    live: 'https://mohamedabdellahalsayed-source.github.io/ecommerce-store/',
  },
  {
    title: 'Admin Dashboard',
    description:
      'A clean admin dashboard UI displaying user, post, and product stats alongside a detailed product table.',
    tech: ['HTML', 'CSS', 'Font Awesome'],
    image: `${base}projects/admin-dashboard.png`,
    github: 'https://github.com/mohamedabdellahalsayed-source/admin-dashboard',
    live: 'https://mohamedabdellahalsayed-source.github.io/admin-dashboard/',
  },
  {
    title: 'CRUD Product Management',
    description:
      'A product management system supporting full create, read, update, and delete operations with search by title or category.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: `${base}projects/crud-dashboard.png`,
    github: 'https://github.com/mohamedabdellahalsayed-source/crud-product-management',
    live: 'https://mohamedabdellahalsayed-source.github.io/crud-product-management/',
  },
  {
    title: 'Caffeine Cove',
    description:
      'A stylish landing page for a coffee shop, focused on clean layout and an inviting hero section.',
    tech: ['HTML', 'CSS'],
    image: `${base}projects/caffeine-cove.png`,
    github: 'https://github.com/mohamedabdellahalsayed-source/-caffeine-cove',
    live: 'https://mohamedabdellahalsayed-source.github.io/-caffeine-cove/',
  },
  {
    title: 'CodeCraft',
    description:
      'An Arabic (RTL) landing page for a professional software company, featuring a modern dark design with sections for services, portfolio, team, and contact.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: `${base}projects/codecraft-website.png`,
    github: 'https://github.com/mohamedabdellahalsayed-source/codecraft-website',
    live: 'https://mohamedabdellahalsayed-source.github.io/codecraft-website/',
  },
]

// عدد المشاريع الظاهرة في البداية. زرار "عرض المزيد" بيظهر بس لو المشاريع أكتر منه
const INITIAL_COUNT = 6

// لو صورة المشروع مش موجودة يظهر غلاف تيل بدل صورة مكسورة
function ProjectImage({ project }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-teal px-4 text-center font-display text-base font-bold text-cream">
        {project.title}
      </div>
    )
  }

  return (
    <img
      src={project.image}
      alt={project.title}
      loading="lazy"
      className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
      onError={() => setFailed(true)}
    />
  )
}

function Projects() {
  const { t } = useLanguage()
  const [showAll, setShowAll] = useState(false)
  const visibleProjects = showAll ? projects : projects.slice(0, INITIAL_COUNT)

  return (
    // قسم فاتح: خلفية كريمي ونص تيل
    <section id="projects" className="bg-cream py-14 text-teal sm:py-20">
      <div className="shell reveal">
        {/* العنوان */}
        <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl rtl:tracking-normal">
            {t('My Projects')}
          </h2>
          <p className="mt-2 text-teal/70">
            {t("A selection of things I've built while learning frontend development")}
          </p>
          <span className="mx-auto mt-3 block h-1 w-12 rounded-full bg-teal" aria-hidden="true" />
        </div>

        {/* 3 كروت في الصف على الشاشات الكبيرة، وكل كارت أصغر من قبل */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-teal/15 bg-teal/5 transition duration-300 hover:-translate-y-1 hover:border-teal/50 hover:shadow-[0_0.75rem_2rem_-1rem_rgb(5_0_72/45%)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-teal/10">
                <ProjectImage project={project} />
              </div>

              <div className="flex flex-1 flex-col p-4">
                <h3 className="mb-1.5 font-display text-base font-bold tracking-tight">
                  {project.title}
                </h3>
                <p className="mb-3 line-clamp-3 text-[12.5px] leading-5 text-teal/75">
                  {t(project.description)}
                </p>

                <ul className="mb-auto flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-teal/25 px-2.5 py-0.5 text-[11px] text-teal/80"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex gap-2.5">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-teal/40 px-3 py-2 text-xs font-semibold transition duration-200 hover:border-teal hover:bg-teal/10"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    >
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                    </svg>
                    GitHub
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-teal px-3 py-2 text-xs font-semibold text-cream transition duration-200 hover:-translate-y-0.5 hover:bg-teal/90"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-3.5 w-3.5 rtl:-scale-x-100"
                        aria-hidden="true"
                      >
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                      {t('Live Demo')}
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {projects.length > INITIAL_COUNT && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              aria-expanded={showAll}
              className="inline-flex items-center gap-2 rounded-xl border border-teal/40 px-6 py-2.5 text-sm font-semibold transition duration-200 hover:border-teal hover:bg-teal/10"
            >
              {showAll ? t('Show Less') : t('Show More')}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`h-4 w-4 transition-transform duration-300 ${showAll ? 'rotate-180' : ''}`}
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default Projects