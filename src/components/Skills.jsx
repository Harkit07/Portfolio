import { FadeIn, SectionHeading } from './ui'
import { resumeData } from '../data'

export default function Skills() {
  const { skills } = resumeData

  return (
    <section id="skills" className="scroll-mt-24">
      <FadeIn>
        <SectionHeading>Technical Skills</SectionHeading>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((group) => (
            <div
              key={group.category}
              className="glass-card p-6 hover:border-primary/40 transition-colors"
            >
              <h4 className="text-lg font-semibold text-white mb-4">
                {group.category}
              </h4>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="bg-white/5 border border-white/10 text-sm px-3 py-1.5 rounded-md text-gray-300 hover:border-primary/50 hover:text-white transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  )
}


