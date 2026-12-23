import { FadeIn, SectionHeading } from './ui'
import { resumeData } from '../data'

export default function Education() {
  const { education } = resumeData

  return (
    <section className="scroll-mt-24">
      <FadeIn>
        <SectionHeading>Education</SectionHeading>
        <div className="flex flex-col gap-6">
          {education.map((item) => (
            <div
              key={item.degree}
              className="glass-card p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-primary/40 transition-colors"
            >
              <div>
                <h4 className="text-xl font-bold text-white">
                  {item.degree}
                </h4>
                <p className="text-gray-400 mt-1">{item.institution}</p>
                {item.metrics && (
                  <p className="text-primary mt-2 font-medium">
                    {item.metrics}
                  </p>
                )}
              </div>
              <span className="text-gray-500 text-sm">{item.dates}</span>
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  )
}


