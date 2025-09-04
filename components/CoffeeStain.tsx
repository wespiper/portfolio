"use client";
import { motion, useReducedMotion } from 'framer-motion'

type Props = {
  className?: string
}

// A subtle, offset coffee-stain ring using multiply blending
export default function CoffeeStain({ className = '' }: Props) {
  const reduce = useReducedMotion()
  return (
    <motion.svg
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <defs>
        {/* Coffee tint derived from amber with a brown shift */}
        <linearGradient id="coffeeTint" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#A16207" stopOpacity="0.30" />
          <stop offset="100%" stopColor="#92400E" stopOpacity="0.30" />
        </linearGradient>
        <filter id="paperBleed" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="0.6" result="blur" />
        </filter>
      </defs>

      {/* Outer irregular ring */}
      <motion.path
        d="M100,35 C140,35 168,62 168,100 C168,138 140,165 100,165 C60,165 32,138 32,100 C32,62 60,35 100,35 Z M100,45 C66,45 48,67 48,100 C48,133 66,155 100,155 C134,155 152,133 152,100 C152,67 134,45 100,45 Z"
        fill="url(#coffeeTint)"
        filter="url(#paperBleed)"
        initial={{ opacity: 0.15, rotate: -4 }}
        animate={reduce ? { opacity: 0.15, rotate: -4 } : { opacity: [0.15, 0.22, 0.15], rotate: [-6, -2, -6] }}
        transition={reduce ? undefined : { duration: 16, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
      />

      {/* Secondary offset blot for character */}
      <motion.circle
        cx="140"
        cy="72"
        r="6"
        fill="url(#coffeeTint)"
        filter="url(#paperBleed)"
        initial={{ opacity: 0.18 }}
        animate={reduce ? { opacity: 0.18 } : { opacity: [0.12, 0.22, 0.18] }}
        transition={reduce ? undefined : { duration: 10, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
      />
    </motion.svg>
  )
}

