import { motion } from 'framer-motion'
import { agendaItems, agendaTypeColors } from '../data/agenda'
import { fadeUp, staggerContainer } from '../utils/animations'

export default function Agenda() {
  return (
    <section id="agenda" className="relative overflow-hidden bg-gradient-to-b from-gv-purple/5 to-white py-24 md:py-32">
      <img
        src="/assets/background-icons/CurvedLines-Graphic-Small-1.svg"
        alt=""
        className="pointer-events-none absolute right-4 top-8 w-24 opacity-60 md:right-16 md:w-28"
      />

      <div className="mx-auto max-w-3xl px-4 md:px-8">
        <motion.div
          className="mb-16 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeUp} className="mb-4 flex items-center justify-center gap-3">
            <img src="/assets/Taptestry-Primary 2 (2).svg" alt="" className="h-8 w-auto" />
            <h2 className="gv-section-title text-4xl text-gv-dark md:text-5xl">Agenda</h2>
            <img src="/assets/Taptestry-Primary 3 (2).svg" alt="" className="h-8 w-auto" />
          </motion.div>
          <motion.p variants={fadeUp} className="text-gv-muted">
            A full day of culture, connection, and celebration
          </motion.p>
        </motion.div>

        <div className="relative">
          <div className="absolute bottom-0 left-6 top-0 w-0.5 bg-gradient-to-b from-gv-purple via-gv-teal to-gv-orange md:left-8" />

          <motion.ol
            className="space-y-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
          >
            {agendaItems.map((item, index) => (
              <motion.li key={`${item.time}-${item.title}`} variants={fadeUp} className="relative flex gap-6 pl-2 md:gap-8">
                <div
                  className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white shadow-lg md:h-14 md:w-14 ${agendaTypeColors[item.type]}`}
                >
                  <span className="text-xs font-bold md:text-sm">{index + 1}</span>
                </div>
                <div className="flex flex-1 flex-col justify-center rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md md:p-6">
                  <span className="mb-1 text-sm font-semibold text-gv-orange">{item.time}</span>
                  <h3 className="text-lg font-bold text-gv-dark md:text-xl">{item.title}</h3>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>

      <img
        src="/assets/background-icons/ArrowFlame-Prism.svg"
        alt=""
        className="pointer-events-none absolute bottom-8 left-4 w-32 opacity-50 md:left-12 md:w-44"
      />
    </section>
  )
}
