import { useCallback, useEffect, useMemo, useState } from 'react'
import { galleryCategories, GALLERY_DESKTOP_LIMIT, GALLERY_MOBILE_LIMIT, type GalleryCategoryId, type GalleryImage } from '../data/gallery'
import { pickRandom } from '../utils/shuffle'

function getDisplayLimit() {
  if (typeof window === 'undefined') return GALLERY_DESKTOP_LIMIT
  return window.innerWidth < 768 ? GALLERY_MOBILE_LIMIT : GALLERY_DESKTOP_LIMIT
}

function withWideSpans(images: GalleryImage[]): GalleryImage[] {
  return images
}

export function useRandomGallery(categoryId: GalleryCategoryId) {
  const [seed, setSeed] = useState(() => Math.random())

  useEffect(() => {
    setSeed(Math.random())
  }, [categoryId])

  const category = useMemo(
    () => galleryCategories.find((item) => item.id === categoryId) ?? galleryCategories[0]!,
    [categoryId],
  )

  const images = useMemo(() => {
    const limit = getDisplayLimit()
    const picked = pickRandom(category.pool, limit)
    return withWideSpans(picked)
  }, [category, seed])

  const reshuffle = useCallback(() => {
    setSeed(Math.random())
  }, [])

  return { category, images, reshuffle }
}
