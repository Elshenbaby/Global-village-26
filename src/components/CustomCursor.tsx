import { useEffect, useState } from 'react'
import { motion, useSpring } from 'framer-motion'

const LOGO_SRC = '/assets/global_village/logo2.webp'

const LIGHT_SECTION_SELECTORS = [
  '#about',
  '#game',
  '#location',
  '#register',
  '.bg-white',
  'footer',
].join(',')

function isLightBackground(target: EventTarget | null) {
  if (!(target instanceof Element)) return false
  return Boolean(target.closest(LIGHT_SECTION_SELECTORS))
}

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [clicking, setClicking] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [onLightBg, setOnLightBg] = useState(false)

  const cursorX = useSpring(0, { stiffness: 500, damping: 40, mass: 0.6 })
  const cursorY = useSpring(0, { stiffness: 500, damping: 40, mass: 0.6 })

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (isTouch || prefersReducedMotion) return

    setEnabled(true)
    document.body.classList.add('gv-custom-cursor')

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)

      const under = document.elementFromPoint(e.clientX, e.clientY)
      setOnLightBg(isLightBackground(under))
    }

    const down = () => setClicking(true)
    const up = () => setClicking(false)

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return
      const interactive = target.closest('a, button, [role="button"], input, select, textarea, label')
      setHovering(Boolean(interactive))
      setOnLightBg(isLightBackground(target))
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)
    window.addEventListener('mouseover', onOver)

    return () => {
      document.body.classList.remove('gv-custom-cursor')
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
      window.removeEventListener('mouseover', onOver)
    }
  }, [cursorX, cursorY])

  if (!enabled) return null

  const size = clicking ? 30 : hovering ? 46 : 38

  return (
    <motion.div
      className="gv-cursor pointer-events-none fixed left-0 top-0 z-[300]"
      style={{ x: cursorX, y: cursorY }}
      aria-hidden
    >
      <motion.div
        animate={{ width: size, height: size, rotate: hovering ? 12 : 0 }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
        className="-translate-x-1/2 -translate-y-1/2"
      >
        <div
          className={`relative flex h-full w-full items-center justify-center rounded-full border-[3px] shadow-lg transition-colors ${
            onLightBg
              ? hovering
                ? 'border-gv-orange bg-gv-purple shadow-gv-purple/40'
                : 'border-gv-purple bg-gv-purple shadow-gv-purple/35'
              : hovering
                ? 'border-gv-orange bg-gv-purple/90 shadow-black/40'
                : 'border-white/90 bg-gv-purple/85 shadow-black/35'
          } ${clicking ? 'scale-90' : 'scale-100'}`}
        >
          <img
            src={LOGO_SRC}
            alt=""
            className="h-[68%] w-[68%] object-contain drop-shadow-sm"
            draggable={false}
          />
        </div>
        <div
          className={`absolute -inset-1 rounded-full border-2 border-dashed ${
            onLightBg ? 'border-gv-orange/70' : 'border-gv-teal/60'
          } animate-spin-slow`}
        />
      </motion.div>
    </motion.div>
  )
}
