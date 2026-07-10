import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { galleryCategories, type GalleryCategoryId, type GalleryImage } from '../data/gallery'
import { useRandomGallery } from '../hooks/useRandomGallery'
import { fadeUp, staggerContainer } from '../utils/animations'
import { eventConfig } from '../data/event'

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategoryId>('international')
  const [lightbox, setLightbox] = useState<GalleryImage | null>(null)
  const { category, images, reshuffle } = useRandomGallery(activeCategory)

  const handleCategoryChange = (id: GalleryCategoryId) => {
    setActiveCategory(id)
    setLightbox(null)
  }

  return (
    <section id="gallery" className="relative overflow-hidden bg-gv-dark py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          className="mb-8 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeUp} className="gv-section-title mb-3 text-3xl text-white md:text-5xl">
            Gallery
          </motion.h2>
          <motion.p variants={fadeUp} className="text-white/70">
            {category.subtitle}
          </motion.p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-6 flex flex-col items-center gap-3"
        >
          <div className="flex w-full max-w-2xl flex-wrap justify-center gap-2">
            {galleryCategories.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleCategoryChange(item.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition md:px-5 md:text-sm ${
                  activeCategory === item.id
                    ? 'bg-gv-orange text-white'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={reshuffle}
            className="rounded-full border border-white/30 px-5 py-2 text-sm font-medium text-white transition hover:bg-white/10"
          >
            Shuffle photos
          </button>
        </motion.div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:gap-3">
          {images.map((image) => (
            <button
              key={image.src}
              type="button"
              className="group relative aspect-[4/3] overflow-hidden rounded-lg"
              onClick={() => setLightbox(image)}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gv-purple/0 transition group-hover:bg-gv-purple/25" />
            </button>
          ))}
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mt-10 rounded-2xl border border-gv-orange/30 bg-gv-purple/30 p-5 text-center md:p-7"
        >
          <p className="mb-2 text-lg font-bold text-white">Ready for the real experience?</p>
          <p className="mb-4 text-sm text-white/75">
            Join Global Village {eventConfig.year} — {eventConfig.price} {eventConfig.currency}
          </p>
          <a href="#register" className="gv-btn-primary">
            Register Now
          </a>
        </motion.div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              type="button"
              className="absolute right-4 top-4 text-3xl text-white"
              onClick={() => setLightbox(null)}
              aria-label="Close"
            >
              ×
            </button>
            <img
              src={lightbox.src}
              alt={lightbox.alt}
              referrerPolicy="no-referrer"
              className="max-h-[90vh] max-w-full rounded-lg object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
