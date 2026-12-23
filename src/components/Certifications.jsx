import { Award, ExternalLink } from 'lucide-react'
import { FadeIn, SectionHeading } from './ui'
import { resumeData } from '../data'

export default function Certifications() {
  const { certificates } = resumeData

  return (
    <section id="certifications" className="scroll-mt-24">
      <FadeIn>
        <SectionHeading>Certifications</SectionHeading>
        <div className="grid md:grid-cols-2 gap-6">
          {certificates.map((cert) => (
            <div
              key={cert.name}
              className="glass-card p-8 flex flex-col justify-between gap-6 hover:border-primary/40 transition-colors"
            >
              <div className="flex items-start gap-4">
                <Award className="text-primary shrink-0" size={24} />
                <div>
                  <h4 className="text-xl font-bold text-white">
                    {cert.name}
                  </h4>
                  <p className="text-gray-400 mt-2">
                    {cert.issuer} · {cert.dates}
                  </p>
                  <p className="text-primary mt-2 font-medium">
                    Certificate of Completion
                  </p>
                </div>
              </div>
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-primary hover:text-white transition-colors font-medium"
              >
                <ExternalLink size={16} /> View Certificate
              </a>
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  )
}


