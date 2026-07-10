import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const game = document.getElementById('game')
      const gameInView =
        game &&
        game.getBoundingClientRect().top < window.innerHeight * 0.85 &&
        game.getBoundingClientRect().bottom > window.innerHeight * 0.15

      setVisible(window.scrollY > 400 && !gameInView)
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
        <motion.a
          href="#hero"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-gv-purple text-white shadow-lg transition hover:bg-gv-orange"
          aria-label="Back to top"
        >
          ↑
        </motion.a>
      )}
    </AnimatePresence>
  )
}
