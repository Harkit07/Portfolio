import { m, useReducedMotion } from 'framer-motion'

export function FadeIn({ children, delay = 0, className = '' }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </m.div>
  )
}

export function SectionHeading({ children }) {
  return (
    <h3 className="text-3xl md:text-4xl font-bold mb-10 flex items-center gap-4">
      <span className="glow-text">{children}</span>
      <div className="h-px bg-linear-to-r from-primary/60 via-white/20 to-transparent flex-1" />
    </h3>
  )
}


