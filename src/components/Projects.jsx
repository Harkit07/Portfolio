import { ExternalLink, GitBranch } from 'lucide-react'
import { FadeIn, SectionHeading } from './ui'
import { resumeData } from '../data'

export default function Projects() {
  const { projects } = resumeData

  return (
    <section id="projects" className="scroll-mt-24">
      <FadeIn>
        <SectionHeading>Projects</SectionHeading>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="glass-card p-8 flex flex-col hover:-translate-y-2 hover:border-primary/40 transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-2xl font-bold text-white">
                  {project.title}
                </h4>
                <span className="text-xs text-gray-400">
                  {project.dates}
                </span>
              </div>
              <p className="text-xs font-mono text-primary mb-6 bg-primary/10 p-2 rounded">
                {project.stack}
              </p>
              <ul className="space-y-3 text-sm text-gray-300 flex-1 mb-6">
                {project.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <span className="text-white/30 mt-1">-</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <div className="flex gap-4 mt-auto pt-4 border-t border-white/10">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm text-primary hover:text-white transition-colors font-medium"
                  >
                    <ExternalLink size={14} /> Live Demo
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    <GitBranch size={14} /> GitHub
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  )
}


