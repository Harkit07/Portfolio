import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
]

export default function Navbar({ onOpenResume }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/50 backdrop-blur-xl border-b border-white/10'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto max-w-5xl px-6 py-4 flex items-center justify-between">
        <a
          href="#about"
          className="font-bold text-xl tracking-tight bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent"
        >
          Harkit Singh
        </a>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-300">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hover:text-white transition-colors"
            >
              {l.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenResume}
            className="px-4 py-2 rounded-full bg-white/10 border border-white/10 hover:bg-white/20 hover:border-primary/50 transition-colors text-white"
          >
            Resume
          </button>
        </div>

        <button
          type="button"
          className="md:hidden text-white"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 bg-black/70 backdrop-blur-xl px-6 py-4 flex flex-col gap-4 text-sm text-gray-300">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="hover:text-white transition-colors"
            >
              {l.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setOpen(false)
              onOpenResume()
            }}
            className="text-left hover:text-white transition-colors"
          >
            Resume
          </button>
        </div>
      )}
    </nav>
  )
}


