import { motion } from 'framer-motion'
import { eventConfig, developer } from '../data/event'
import { fadeUp } from '../utils/animations'

const socialLinks = [
  { href: 'https://www.facebook.com/aiesecegypt', label: 'Facebook', icon: 'f' },
  { href: 'https://www.instagram.com/aiesecegypt/', label: 'Instagram', icon: '◎' },
  { href: 'https://www.linkedin.com/company/aiesec-in-egypt1/', label: 'LinkedIn', icon: 'in' },
  { href: 'https://www.youtube.com/@AIESECEGYPTCHANNEL', label: 'YouTube', icon: '▶' },
  { href: 'https://www.aiesec.org.eg', label: 'Website', icon: '⌂' },
] as const

export default function Footer() {
  return (
    <footer className="bg-gv-purple text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <motion.div
          className="grid gap-12 md:grid-cols-2"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.div variants={fadeUp}>
            <h2 className="mb-4 text-xl font-bold">AIESEC</h2>
            <p className="max-w-md text-sm leading-relaxed text-white/80">
              AIESEC is a community of young people, passionately driven by one cause: peace and
              fulfilment of humankind&apos;s potential.
            </p>
          </motion.div>

          <motion.div variants={fadeUp}>
            <h2 className="mb-4 text-xl font-bold">Have a Question?</h2>
            <ul className="mb-6 space-y-3 text-sm text-white/80">
              <li className="flex gap-3">
                <span>📍</span>
                <span>12A/2 St. Mostshar Hussien Hamouda - El Laslki, New Maadi, Cairo, Egypt</span>
              </li>
              <li className="flex gap-3">
                <span>✉️</span>
                <a href="mailto:egypt@aiesec.net" className="hover:text-gv-orange">
                  egypt@aiesec.net
                </a>
              </li>
            </ul>
            <div className="flex gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-sm font-bold transition hover:bg-gv-orange"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="border-t border-white/10 bg-gv-purple-dark py-6">
        <div className="mx-auto max-w-7xl space-y-2 px-4 text-center text-sm text-white/70 md:px-8">
          <p>
            Copyright &copy; {new Date().getFullYear()} All rights reserved | Powered by AIESEC in
            Egypt, made with ❤️ for Global Village {eventConfig.year}
          </p>
          <p>
            Developed by{' '}
            <a
              href={developer.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-gv-orange transition hover:text-white hover:underline"
            >
              {developer.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
