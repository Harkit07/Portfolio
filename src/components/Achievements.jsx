import { FadeIn, SectionHeading } from './ui'
import { resumeData } from '../data'

export default function Achievements() {
  const { achievements } = resumeData

  return (
    <section id="experience" className="scroll-mt-24">
      <FadeIn>
        <SectionHeading>Key Achievements</SectionHeading>
        <div className="space-y-6">
          {achievements.map((item) => (
            <div
              key={item.title}
              className="glass-card p-8 hover:border-primary/40 transition-colors"
            >
              <div className="flex flex-col md:flex-row justify-between md:items-center mb-6">
                <div>
                  <h4 className="text-2xl font-bold text-white">
                    {item.title}
                  </h4>
                  <p className="text-primary mt-1 font-medium">
                    {item.company}
                  </p>
                </div>
                <span className="mt-2 md:mt-0 text-sm text-gray-400 bg-white/5 px-3 py-1 rounded-full w-fit">
                  {item.dates}
                </span>
              </div>
              <ul className="space-y-3">
                {item.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-gray-300 leading-relaxed"
                  >
                    <span className="text-secondary mt-1.5 text-lg leading-none">
                      •
                    </span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  )
}


