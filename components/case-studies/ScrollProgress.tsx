"use client";
import React, { useEffect, useState } from 'react'

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const scrolled = h.scrollTop
      const max = h.scrollHeight - h.clientHeight
      setProgress(max > 0 ? (scrolled / max) * 100 : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed inset-x-0 top-0 z-40 h-1 bg-transparent/0">
      <div
        className="h-full bg-gradient-to-r from-secondary via-accent to-primary transition-[width] duration-150"
        style={{ width: `${progress}%` }}
        aria-hidden
      />
    </div>
  )
}

