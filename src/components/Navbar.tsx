import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { navLinks } from '../data/event'
import { useScrollSection, useScrolledPast } from '../hooks/useScrollSection'

const sectionIds = navLinks.map((l) => l.id)

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const activeSection = useScrollSection(sectionIds)
  const scrolled = useScrolledPast(60)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 shadow-lg backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
        <a href="#" className="flex items-center gap-2">
          <img
            src="/assets/global_village/Logo.webp"
            alt="Global Village"
            className="h-10 w-auto md:h-12"
          />
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  activeSection === link.id
                    ? 'bg-gv-purple text-white'
                    : scrolled
                      ? 'text-gv-dark hover:text-gv-purple'
                      : 'text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#register" className="gv-btn-primary hidden text-sm md:inline-flex">
          Get Your Ticket
        </a>

        <button
          type="button"
          className={`flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden ${
            scrolled ? 'text-gv-dark' : 'text-white'
          }`}
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`block h-0.5 w-6 bg-current transition ${open ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`block h-0.5 w-6 bg-current transition ${open ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-6 bg-current transition ${open ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/10 bg-gv-purple md:hidden"
          >
            <ul className="flex flex-col gap-1 px-4 py-4">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="block rounded-lg px-4 py-3 text-white hover:bg-white/10"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a href="#register" className="gv-btn-primary w-full" onClick={() => setOpen(false)}>
                  Get Your Ticket
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
