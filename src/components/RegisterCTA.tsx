import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { eventConfig } from '../data/event'

export default function RegisterCTA() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById('hero')
      const register = document.getElementById('register')
      const game = document.getElementById('game')
      if (!hero || !register) return

      const heroBottom = hero.getBoundingClientRect().bottom
      const registerTop = register.getBoundingClientRect().top
      const pastHero = heroBottom < 0
      const beforeRegister = registerTop > window.innerHeight * 0.5

      const gameInView =
        game &&
        game.getBoundingClientRect().top < window.innerHeight * 0.85 &&
        game.getBoundingClientRect().bottom > window.innerHeight * 0.15

      setVisible(pastHero && beforeRegister && !gameInView)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed inset-x-0 bottom-0 z-[90] border-t border-gv-orange/30 bg-white/95 p-3 shadow-2xl backdrop-blur-md md:hidden"
        >
          <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-gv-purple">Global Village {eventConfig.year}</p>
              <p className="text-xs text-gv-muted">
                {eventConfig.price} {eventConfig.currency} · {eventConfig.date}
              </p>
            </div>
            <a href="#register" className="gv-btn-primary shrink-0 px-5 py-2.5 text-sm">
              Register Now
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
