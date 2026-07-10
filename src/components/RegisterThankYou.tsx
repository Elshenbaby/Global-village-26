import { motion } from 'framer-motion'
import { eventConfig } from '../data/event'
import { fadeUp } from '../utils/animations'

type RegisterThankYouProps = {
  email: string
  onRegisterAnother: () => void
}

export default function RegisterThankYou({ email, onRegisterAnother }: RegisterThankYouProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="mx-auto max-w-xl rounded-3xl border border-gv-teal/30 bg-white p-8 text-center shadow-xl md:p-12"
    >
      <motion.div variants={fadeUp} initial="hidden" animate="visible">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gv-teal/15">
          <img
            src="/assets/global_village/logo2.webp"
            alt="Global Village"
            className="h-14 w-14 object-contain"
          />
        </div>

        <p className="mb-2 text-4xl">🎉</p>
        <h3 className="gv-section-title mb-3 text-3xl text-gv-purple md:text-4xl">
          Thank You!
        </h3>
        <p className="mb-2 text-lg font-semibold text-gv-dark">
          Your registration has been received.
        </p>
        <p className="mb-6 text-gv-muted">
          You will receive an email at{' '}
          <span className="font-semibold text-gv-purple">{email}</span> with all the details about
          Global Village {eventConfig.year}, including your ticket info and event instructions.
        </p>

        <div className="mb-8 rounded-2xl bg-gv-purple/5 p-5 text-left text-sm text-gv-muted">
          <p className="mb-2 font-semibold text-gv-dark">What happens next?</p>
          <ul className="space-y-2">
            <li>✓ Check your inbox (and spam folder) within the next 24 hours</li>
            <li>✓ Save the event date: {eventConfig.date} at {eventConfig.time}</li>
            <li>✓ Venue: {eventConfig.venue.name}</li>
            <li>✓ Bring your confirmation to the event</li>
          </ul>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button type="button" onClick={onRegisterAnother} className="gv-btn-primary w-full sm:w-auto">
            Buy Another Ticket
          </button>
          <button type="button" onClick={scrollToTop} className="gv-btn-secondary w-full sm:w-auto">
            Back to Main
          </button>
        </div>

        <p className="mt-6 text-xs text-gv-muted">
          Questions? Contact us at{' '}
          <a href="mailto:egypt@aiesec.net" className="font-medium text-gv-purple hover:underline">
            egypt@aiesec.net
          </a>
        </p>
      </motion.div>
    </motion.div>
  )
}
