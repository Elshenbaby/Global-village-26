import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

type PreloaderProps = {
  onComplete: () => void
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const minDisplay = 1400
    const start = Date.now()

    const finish = () => {
      const elapsed = Date.now() - start
      const delay = Math.max(0, minDisplay - elapsed)
      window.setTimeout(() => {
        setVisible(false)
        window.setTimeout(onComplete, 500)
      }, delay)
    }

    if (document.readyState === 'complete') {
      finish()
    } else {
      window.addEventListener('load', finish, { once: true })
    }
  }, [onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-gradient-to-br from-gv-purple via-gv-purple-dark to-gv-dark"
        >
          <div className="relative mb-8 flex h-36 w-36 items-center justify-center md:h-44 md:w-44">
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-gv-orange/40 animate-spin-slow" />
            <div className="absolute inset-3 rounded-full border border-gv-teal/30 animate-spin-reverse" />
            <div className="animate-spin-logo">
              <motion.img
                src="/assets/global_village/logo2.webp"
                alt="Global Village"
                className="relative z-10 h-24 w-24 md:h-28 md:w-28"
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
          </div>
          <p className="gv-section-title text-2xl text-white md:text-3xl">Global Village</p>
          <p className="mt-2 text-sm text-white/70">Loading cultures from around the world...</p>
          <div className="mt-6 flex gap-2 text-2xl">
            {['🇪🇬', '🇯🇵', '🇧🇷', '🇮🇳', '🇫🇷', '🇲🇽'].map((flag, i) => (
              <motion.span
                key={flag}
                animate={{ y: [0, -6, 0], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.15 }}
              >
                {flag}
              </motion.span>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
