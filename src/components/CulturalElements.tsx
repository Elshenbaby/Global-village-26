import { motion } from 'framer-motion'

const culturalItems = [
  { emoji: '🇪🇬', label: 'Egypt' },
  { emoji: '🇯🇵', label: 'Japan' },
  { emoji: '🇧🇷', label: 'Brazil' },
  { emoji: '🇮🇳', label: 'India' },
  { emoji: '🇫🇷', label: 'France' },
  { emoji: '🇩🇪', label: 'Germany' },
  { emoji: '🇲🇽', label: 'Mexico' },
  { emoji: '🇰🇷', label: 'Korea' },
  { emoji: '🇮🇹', label: 'Italy' },
  { emoji: '🇨🇳', label: 'China' },
  { emoji: '🇹🇷', label: 'Turkey' },
  { emoji: '🇳🇬', label: 'Nigeria' },
  { emoji: '🇦🇷', label: 'Argentina' },
  { emoji: '🇹🇭', label: 'Thailand' },
  { emoji: '🇲🇦', label: 'Morocco' },
  { emoji: '🎭', label: 'Performances' },
  { emoji: '🪘', label: 'Rhythms' },
  { emoji: '🍜', label: 'Cuisines' },
  { emoji: '🎶', label: 'Music' },
  { emoji: '🧵', label: 'Crafts' },
]

type CulturalElementsProps = {
  density?: 'light' | 'rich'
}

export default function CulturalElements({ density = 'light' }: CulturalElementsProps) {
  const items = density === 'rich' ? culturalItems : culturalItems.slice(0, 12)

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {items.map((item, i) => (
        <motion.span
          key={`${item.emoji}-${i}`}
          title={item.label}
          className="absolute select-none text-xl opacity-30 md:text-2xl"
          style={{
            left: `${(i * 17 + 5) % 92}%`,
            top: `${(i * 23 + 8) % 85}%`,
          }}
          animate={{
            y: [0, -14, 0],
            rotate: [0, 8, -8, 0],
            opacity: [0.2, 0.45, 0.2],
          }}
          transition={{
            duration: 4.5 + (i % 4),
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.2,
          }}
        >
          {item.emoji}
        </motion.span>
      ))}
    </div>
  )
}
