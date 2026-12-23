import { ExternalLink, GitBranch } from 'lucide-react'
import { resumeData } from '../data'

export default function Footer() {
  const { basics } = resumeData

  return (
    <footer className="relative z-10 border-t border-white/10 mt-20">
      <div className="container mx-auto max-w-5xl px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-gray-500 text-sm" suppressHydrationWarning>
          © {new Date().getFullYear()} Harkit Singh. All rights reserved.
        </p>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
          {basics.links.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
            >
              {link.name === 'GitHub' ? (
                <GitBranch size={16} />
              ) : (
                <ExternalLink size={16} />
              )}
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}


