"use client";
import { motion, useReducedMotion } from 'framer-motion'
import React from 'react'

const paths = [
  'M59.3 -65.7C77.5 -41.7 87 -16.1 84.7 7.7C82.4 31.5 68.2 53.5 49.9 69.1C31.5 84.7 9 93.9 -12.6 91.4C-34.2 88.9 -55 74.7 -68.4 54.5C-81.8 34.2 -87.8 8 -82.6 -15.7C-77.4 -39.4 -61 -60.7 -41.9 -84.4C-22.8 -108.1 -1.1 -134.3 17.6 -131C36.3 -127.7 52 -94.9 59.3 -65.7Z',
  'M56.8 -63.4C75.8 -47.9 92.3 -30 95.1 -9.1C97.8 11.7 86.8 35.6 71.7 56.1C56.6 76.5 37.3 93.5 15.3 99.9C-6.7 106.3 -31.5 102 -53 90C-74.6 77.9 -93 58 -101.7 34.2C-110.4 10.3 -109.4 -17.5 -98.7 -39.5C-88 -61.4 -67.5 -77.5 -46.8 -92.4C-26.2 -107.3 -5.3 -121 12.4 -116.7C30 -112.3 44.8 -90.9 56.8 -63.4Z',
  'M53.7 -61.4C67.4 -50.7 73.8 -33.8 77 -16.6C80.2 0.6 80.2 18.2 73.3 33.4C66.4 48.6 52.6 61.4 37.1 71.6C21.6 81.9 4.3 89.6 -13.1 94.5C-30.5 99.3 -48.9 101.3 -65.7 93.6C-82.6 85.9 -97.8 68.4 -103.6 48.1C-109.5 27.9 -105.9 4.9 -97.7 -13.4C-89.5 -31.7 -76.6 -45.3 -61.6 -57.8C-46.6 -70.3 -29.5 -81.8 -11.4 -86.8C6.7 -91.8 25.7 -90.3 41.1 -81.5C56.4 -72.7 68 -56.1 53.7 -61.4Z'
]

export default function Blob({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.svg
      viewBox="-120 -120 240 240"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id="blobGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#FBBF24" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <motion.path
        initial={{ d: paths[0] }}
        animate={reduce ? { d: paths[0] } : { d: paths }}
        transition={reduce ? undefined : { repeat: Infinity, repeatType: 'mirror', duration: 16, ease: 'easeInOut' }}
        fill="url(#blobGradient)"
      />
    </motion.svg>
  )
}

