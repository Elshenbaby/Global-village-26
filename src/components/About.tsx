import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { fadeUp, staggerContainer } from '../utils/animations'
import CulturalElements from './CulturalElements'

const paragraphs = [
  'Discover the captivating sights, sounds, tastes, and stories of different cultures through engaging workshops, interactive exhibitions, exhilarating performances, and thought-provoking discussions.',
  'Immerse yourself in the colors of diverse traditions and engage in cross-cultural dialogue that will broaden your horizons.',
  'Whether you\'re here to taste new cuisines, dance to global rhythms, or spark meaningful conversations — Global Village invites you to see the world from new perspectives.',
]

export default function About() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], ['20%', '-10%'])
  const y2 = useTransform(scrollYProgress, [0, 1], ['60%', '10%'])
  const y3 = useTransform(scrollYProgress, [0, 1], ['90%', '30%'])
  const x2 = useTransform(scrollYProgress, [0, 1], ['42%', '42%'])
  const x3 = useTransform(scrollYProgress, [0, 1], ['-42%', '-42%'])

  return (
    <section id="about" ref={ref} className="relative overflow-hidden bg-white py-24 md:py-32">
      <CulturalElements />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:grid-cols-2 md:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.div variants={fadeUp} className="mb-4 flex items-center gap-3">
            <img src="/assets/Taptestry-Primary 2 (2).svg" alt="" className="h-8 w-auto" />
            <span className="text-sm font-semibold uppercase tracking-widest text-gv-teal">About</span>
          </motion.div>

          <motion.h2 variants={fadeUp} className="gv-section-title mb-6 text-3xl text-gv-dark md:text-5xl">
            Experience the magic of the <span className="gv-gradient-text">cultural exchange</span>
          </motion.h2>

          {paragraphs.map((text) => (
            <motion.p key={text.slice(0, 30)} variants={fadeUp} className="mb-4 leading-relaxed text-gv-muted">
              {text}
            </motion.p>
          ))}

          <motion.a variants={fadeUp} href="#register" className="gv-btn-primary mt-4 inline-flex">
            Get Your Ticket
          </motion.a>
        </motion.div>

        <div className="relative mx-auto h-[28rem] w-full max-w-md md:h-[32rem]">
          <motion.div style={{ y: y1 }} className="absolute left-1/2 top-0 z-30 w-[55%] -translate-x-1/2">
            <picture>
              <source media="(max-width: 435px)" srcSet="/assets/about-images/mobile/1.webp" />
              <img src="/assets/about-images/desktop/1.webp" alt="Cultural exchange" className="rounded-2xl shadow-2xl" />
            </picture>
          </motion.div>
          <motion.div style={{ y: y2, x: x2 }} className="absolute right-0 top-[20%] z-20 w-[50%]">
            <picture>
              <source media="(max-width: 435px)" srcSet="/assets/about-images/mobile/2.webp" />
              <img src="/assets/about-images/desktop/2.webp" alt="Global performances" className="rounded-2xl shadow-xl" />
            </picture>
          </motion.div>
          <motion.div style={{ y: y3, x: x3 }} className="absolute left-0 top-[35%] z-10 w-[50%]">
            <picture>
              <source media="(max-width: 435px)" srcSet="/assets/about-images/mobile/3.webp" />
              <img src="/assets/about-images/desktop/3.webp" alt="World cultures" className="rounded-2xl shadow-xl" />
            </picture>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
