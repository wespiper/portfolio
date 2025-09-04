"use client";
import { motion, useReducedMotion } from 'framer-motion'
import React from 'react'

export default function AnimatedUnderline() {
  const reduce = useReducedMotion()
  return (
    <motion.span
      aria-hidden
      className="block h-[3px] w-full origin-left rounded-full bg-gradient-to-r from-secondary via-primary to-accent"
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={reduce ? { duration: 0 } : { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
    />
  )
}

