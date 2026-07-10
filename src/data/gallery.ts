export type GalleryImage = {
  src: string
  alt: string
  span?: 'normal' | 'wide' | 'tall'
}

export type GalleryCategoryId = 'gv-2023' | 'gv-2025' | 'international'

export type GalleryCategory = {
  id: GalleryCategoryId
  label: string
  subtitle: string
  pool: GalleryImage[]
}

function local2023(filename: string): string {
  return `/assets/gallery/2023/${encodeURIComponent(filename)}`
}

function driveImage(fileId: string): string {
  return `https://drive.google.com/thumbnail?id=${fileId}&sz=w600`
}

const gv2023Files = [
  'Copy of 748A1790.jpg',
  'Copy of 748A1923.jpg',
  'Copy of 748A1930.jpg',
  'Copy of 748A1933.jpg',
  'Copy of 748A1941.jpg',
  'Copy of 748A1965.jpg',
  'Copy of 748A1981.jpg',
  'Copy of 748A1986.jpg',
  'Copy of 748A1990.jpg',
  'Copy of 748A2000.jpg',
  'Copy of 748A2006.jpg',
  'Copy of 748A2042.jpg',
  'Copy of 748A2065.jpg',
  'Copy of 748A2091.jpg',
  'Copy of 748A2107.jpg',
  'Copy of 748A2145.jpg',
  'Copy of 748A2168.jpg',
  'Copy of 748A2179.jpg',
  'Copy of 748A2214.jpg',
  'Copy of 748A2224.jpg',
  'Copy of 748A2225.jpg',
  'Copy of 748A2233.jpg',
  'Copy of 748A2237.jpg',
  'Copy of 748A2369.jpg',
  'Copy of 748A2380.jpg',
  'Copy of 748A2397.jpg',
  'Copy of 748A2406.jpg',
  'Copy of 748A2411.jpg',
  'Copy of 748A2423.jpg',
  'Copy of 748A2452.jpg',
  'Copy of 748A2481.jpg',
  'Copy of 748A2483.jpg',
  'Copy of 748A2497.jpg',
  'Copy of 748A2501.jpg',
  'Copy of 748A2515.jpg',
  'Copy of 748A2522.jpg',
  'Copy of 748A2544.jpg',
] as const

const gv2025DriveIds = [
  '1mEvvgmhA5OSzovEDtqQ7M1oQxd5lzSh4',
  '1PgjH6j9Jk3DCz7BCudFVIPg3O2jl4FDQ',
  '17_YAYfoeUFAHsxWNCbVNYJ2amPXT2IQY',
  '1-pnOe4C00ieqxe22t3ChHla2EDBwRXKI',
  '1otDohOzdy19z0PjImwqLDzufQCABlf8o',
  '1YiFofhXloWUeDoHZx63WoXGlT4_8yDvY',
  '1eEu5IoZoFC7RXvKGujFvXevaq_gGDUXA',
  '1xEFPYYaMYjw-crgXNh2PfXd7bfokA7A8',
  '1SsBeYBVdoB9x1Ov3PvwCw93BR1TkRpN_',
  '1psiFEwbYO9WcI90KXpWEwwk7dHXoPfpx',
  '1yzopH_KFWS00aHItW59qgfHDYN-xIv4S',
  '1WWlLEHJEwqJYeQ01aLcSXfAx8Va86-AQ',
  '1x1gqqYkBFz5dp_YK_2QxkZJ_QSdkWHsO',
  '1LolI6pRQNzzT7V82yFmU_-cpsoPCmhQt',
  '1Wk70YSVav1ckc3KRhOtB63G9RDVv8ZLS',
  '1xUAqriinHPRUiPA9pIIc9SAUFEQ4UP_a',
  '1EakX92HfFmaS0j_muEzHCorecDEaS6qc',
  '1pdf8wpO28ZgP7fTNsP_24PD1zMj45gnF',
] as const

const internationalPool: GalleryImage[] = [
  { src: '/assets/gallery/gallery/gallery1.webp', alt: 'International Global Village — cultural booth' },
  { src: '/assets/gallery/gallery/gallery2.webp', alt: 'International Global Village — performances' },
  { src: '/assets/gallery/gallery/gallery3.webp', alt: 'International Global Village — world traditions' },
  { src: '/assets/gallery/gallery/gallery4.webp', alt: 'International Global Village — global exchange' },
  { src: '/assets/gallery/gallery/gallery5.webp', alt: 'International Global Village — community' },
  { src: '/assets/gallery/gallery/gallery6.webp', alt: 'International Global Village — celebration' },
  { src: '/assets/gallery/gallery/7813305842_a20c4ae164_o.jpg', alt: 'International Global Village — worldwide cultures' },
  { src: '/assets/gallery/gallery/7813307484_a7077b3bc9_o.jpg', alt: 'International Global Village — diversity' },
  { src: '/assets/gallery/gallery/7813342872_3afa00364d_o.jpg', alt: 'International Global Village — global stage' },
  { src: '/assets/gallery/gallery/38440264390_734cb53846_o.jpg', alt: 'International Global Village — cultural showcase' },
  { src: '/assets/gallery/gallery/41676666240_c57020193a_o.jpg', alt: 'International Global Village — unity' },
  { src: '/assets/gallery/gallery/28598210747_3878c6cdc6_o.jpg', alt: 'International Global Village — festival energy' },
]

export const galleryCategories: GalleryCategory[] = [
  {
    id: 'gv-2023',
    label: 'GV Egypt 2023',
    subtitle: 'Moments from Global Village Egypt 2023',
    pool: gv2023Files.map((file, index) => ({
      src: local2023(file),
      alt: `Global Village Egypt 2023 — photo ${index + 1}`,
    })),
  },
  {
    id: 'gv-2025',
    label: 'GV Egypt 2025',
    subtitle: 'Highlights from Global Village Egypt 2025',
    pool: gv2025DriveIds.map((id, index) => ({
      src: driveImage(id),
      alt: `Global Village Egypt 2025 — photo ${index + 1}`,
    })),
  },
  {
    id: 'international',
    label: 'International GVs',
    subtitle: 'Global Village celebrations from around the world',
    pool: internationalPool,
  },
]

export const GALLERY_MOBILE_LIMIT = 4
export const GALLERY_DESKTOP_LIMIT = 6
