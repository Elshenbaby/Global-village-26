import { motion } from 'framer-motion'
import { eventConfig } from '../data/event'
import { fadeUp, staggerContainer } from '../utils/animations'

export default function Location() {
  const { venue } = eventConfig

  return (
    <section id="location" className="relative overflow-hidden bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          className="mb-12 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeUp} className="gv-section-title mb-4 text-4xl text-gv-dark md:text-5xl">
            Event Location
          </motion.h2>
          <motion.p variants={fadeUp} className="text-gv-muted">
            Join us at {venue.name} for an unforgettable cultural experience
          </motion.p>
        </motion.div>

        <div className="grid items-stretch gap-8 lg:grid-cols-2">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <motion.div variants={fadeUp} className="rounded-2xl border border-gv-teal/30 bg-gradient-to-br from-gv-purple/5 to-gv-teal/5 p-8">
              <h3 className="mb-2 text-2xl font-bold text-gv-purple">{venue.name}</h3>
              <p className="mb-6 text-gv-muted">{venue.description}</p>

              <div className="space-y-4">
                <div className="flex gap-4">
                  <span className="text-2xl">📍</span>
                  <div>
                    <h4 className="font-semibold text-gv-dark">Address</h4>
                    <p className="text-gv-muted">{venue.address}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-2xl">🕐</span>
                  <div>
                    <h4 className="font-semibold text-gv-dark">Event Time</h4>
                    <p className="text-gv-muted">
                      {eventConfig.date} at {eventConfig.time}
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-2xl">🚌</span>
                  <div>
                    <h4 className="font-semibold text-gv-dark">Transportation</h4>
                    <p className="text-gv-muted">{venue.transport}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#register" className="gv-btn-primary">
                  Register Now
                </a>
                <a
                  href={venue.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gv-btn-secondary"
                >
                  View on Google Maps
                </a>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative min-h-[20rem] overflow-hidden rounded-2xl shadow-xl lg:min-h-full"
          >
            <iframe
              title={`${venue.name} location`}
              src={venue.embedUrl}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <motion.div
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="text-4xl">📍</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
