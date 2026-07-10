import { motion } from 'framer-motion'
import { eventConfig } from '../data/event'
import { useCountdown, formatCountdownUnit } from '../hooks/useCountdown'
import { fadeUp, staggerContainer } from '../utils/animations'
import CulturalElements from './CulturalElements'

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex min-w-[4.5rem] flex-col items-center rounded-2xl bg-white/10 px-3 py-3 backdrop-blur-sm md:min-w-[5.5rem] md:px-4 md:py-4">
      <span className="text-2xl font-bold text-white md:text-4xl">{formatCountdownUnit(value)}</span>
      <span className="mt-1 text-xs uppercase tracking-wider text-white/70">{label}</span>
    </div>
  )
}

export default function Hero() {
  const countdown = useCountdown(eventConfig.dateISO)

  return (
    <section id="hero" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
        poster="/assets/global_village/desktop/Logo.webp"
      >
        <source src="/assets/video/Global_village1.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-b from-gv-purple/70 via-gv-purple/50 to-gv-dark/80" />

      <CulturalElements density="rich" />

      <motion.div
        className="relative z-10 mx-auto max-w-4xl px-4 py-32 text-center"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.picture variants={fadeUp}>
          <source media="(max-width: 435px)" srcSet="/assets/global_village/mobile/Logo.webp" />
          <source media="(min-width: 436px)" srcSet="/assets/global_village/desktop/Logo.webp" />
          <img
            src="/assets/global_village/desktop/Logo.webp"
            alt="Global Village"
            className="mx-auto mb-6 max-h-32 w-auto md:max-h-44"
          />
        </motion.picture>

        <motion.p variants={fadeUp} className="mb-2 flex items-center justify-center gap-2 text-lg text-white md:text-2xl">
          <span className="text-gv-orange">📅</span>
          {eventConfig.date} · {eventConfig.time}
        </motion.p>

        <motion.p variants={fadeUp} className="mb-8 text-3xl font-bold text-white md:text-5xl">
          <span className="font-[family-name:var(--font-display)]">{eventConfig.price}</span>
          <span className="ml-1 text-xl md:text-2xl">{eventConfig.currency}</span>
        </motion.p>

        {!countdown.isPast && (
          <motion.div variants={fadeUp} className="mb-10 flex flex-wrap justify-center gap-3 md:gap-4">
            <CountdownUnit value={countdown.days} label="Days" />
            <CountdownUnit value={countdown.hours} label="Hours" />
            <CountdownUnit value={countdown.minutes} label="Min" />
            <CountdownUnit value={countdown.seconds} label="Sec" />
          </motion.div>
        )}

        <motion.div variants={fadeUp} className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href="#register" className="gv-btn-primary text-lg">
            Get Your Ticket
          </a>
          <a href="#about" className="rounded-full border-2 border-white/60 px-8 py-3 font-semibold text-white transition hover:bg-white/10">
            Explore More
          </a>
        </motion.div>
      </motion.div>

      <a href="#about" className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2" aria-label="Scroll down">
        <span className="scroll-cue" />
        <span className="scroll-cue" style={{ animationDelay: '0.15s' }} />
      </a>
    </section>
  )
}
