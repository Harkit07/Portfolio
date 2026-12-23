import { useEffect } from 'react'
import { Download, X } from 'lucide-react'

export default function ResumeModal({ onClose }) {
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-0 backdrop-blur-sm sm:p-4"
      onClick={onClose}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-dialog-title"
        className="glass-card flex h-screen supports-[height:100dvh]:h-dvh w-full max-w-none flex-col overflow-hidden rounded-none border-0 sm:h-[min(90vh,900px)] sm:max-w-5xl sm:rounded-2xl sm:border"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5 sm:py-4">
          <h2
            id="resume-dialog-title"
            className="text-base font-semibold sm:text-lg"
          >
            Harkit Singh Resume
          </h2>
          <div className="flex items-center gap-1 sm:gap-3">
            <a
              href="/HarkitSinghResume.pdf"
              download="HarkitSinghResume.pdf"
              className="flex min-h-10 items-center gap-2 rounded-lg px-2 text-sm text-gray-300 transition-colors hover:bg-white/10 hover:text-white sm:px-3"
            >
              <Download size={16} /> Download
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="rounded-full p-2 text-gray-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>
        </header>
        <iframe
          src="/HarkitSinghResume.pdf"
          title="Harkit Singh Resume"
          className="block min-h-0 w-full flex-1 bg-white/5"
        />
      </section>
    </div>
  )
}


