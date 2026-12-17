import Link from 'next/link'
import type { Project } from '@/lib/projects'
import type { StadDienstContent } from '@/lib/stad-content'

interface StadLokaleInhoudProps {
  content: StadDienstContent
  projects: Project[]
}

/** Lokale introductie en projecten uit de plaats zelf, alleen voor kernplaatsen. */
export default function StadLokaleInhoud({ content, projects }: StadLokaleInhoudProps) {
  const projectsHeading =
    content.projectsHeading ??
    (projects.length === 1 ? 'Project in deze plaats' : 'Projecten in deze plaats')

  return (
    <section className="bg-kms-light py-16 sm:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="heading-section text-kms-navy mb-6">{content.heading}</h2>
          <div className="space-y-4">
            {content.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-gray-600 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {projects.length > 0 && (
          <div className="mt-12">
            <h3 className="text-xl font-bold text-kms-navy mb-6 max-w-3xl mx-auto">
              {projectsHeading}
            </h3>
            <ul
              className={
                projects.length > 1
                  ? 'grid grid-cols-1 md:grid-cols-2 gap-6'
                  : 'max-w-3xl mx-auto'
              }
            >
              {projects.map((project) => (
                <li
                  key={project.id}
                  className="rounded-xl p-6 border-l-4 border-l-kms-yellow bg-white border border-gray-100"
                >
                  <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">
                    {project.category} · {project.city}
                  </p>
                  <p className="font-bold text-kms-navy mb-2">{project.title}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{project.description}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-3xl mx-auto">
              <Link
                href="/projecten"
                className="text-sm font-semibold text-kms-navy underline underline-offset-4 transition-colors hover:text-kms-yellow-dark"
              >
                Bekijk alle projecten
              </Link>
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
