import { m } from 'framer-motion'
import {
  ArrowDown,
  Code2,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'
import { resumeData } from '../data'

export default function Hero({ onOpenResume }) {
  const { basics } = resumeData
  const socialLinks = basics.links.filter((l) =>
    ['LinkedIn', 'LeetCode', 'GeeksforGeeks'].includes(l.name),
  )

  return (
    <section id="about" className="min-h-[85vh] flex flex-col justify-center">
      <m.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-xs text-gray-300 mb-6">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Available for opportunities
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-4">
          <span className="bg-linear-to-r from-white via-primary to-secondary bg-clip-text text-transparent glow-text">
            {basics.name}
          </span>
        </h1>

        <h2 className="text-2xl md:text-3xl text-primary font-semibold mb-6">
          {basics.title}
        </h2>

        <p className="text-lg text-gray-400 max-w-3xl leading-relaxed mb-8">
          {basics.summary}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <a
            href="#projects"
            className="px-6 py-3 rounded-full bg-white text-black font-semibold hover:scale-105 transition-transform text-center"
          >
            View My Work
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            className="px-6 py-3 rounded-full border border-white/20 hover:bg-white/10 backdrop-blur-sm transition-colors flex items-center justify-center gap-2"
          >
            <Download size={18} /> View Resume
          </button>
        </div>

        <div className="flex flex-wrap gap-6 text-sm text-gray-400 mb-6">
          <span className="flex items-center gap-2">
            <MapPin size={16} className="text-primary" /> {basics.location}
          </span>
          <a
            href={`mailto:${basics.email}`}
            className="flex items-center gap-2 hover:text-white transition-colors"
          >
            <Mail size={16} className="text-primary" /> {basics.email}
          </a>
          <span className="flex items-center gap-2">
            <Phone size={16} className="text-primary" /> {basics.phone}
          </span>
        </div>

        <div className="flex flex-wrap gap-3">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 text-sm text-gray-300 hover:border-primary/50 hover:text-white hover:bg-white/5 transition-colors"
            >
              {link.name === 'LeetCode' ? (
                <Code2 size={16} />
              ) : (
                <ExternalLink size={16} />
              )}
              {link.name}
            </a>
          ))}
        </div>
      </m.div>

      <m.a
        href="#experience"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="mt-16 flex flex-col items-center gap-2 text-gray-500 hover:text-white transition-colors w-fit"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <ArrowDown size={18} className="animate-bounce" />
      </m.a>
    </section>
  )
}


