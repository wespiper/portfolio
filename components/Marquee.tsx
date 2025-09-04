"use client";
import React from 'react'

type Props = {
  items: string[]
}

export default function Marquee({ items }: Props) {
  const content = [...items, ...items]
  return (
    <div className="relative overflow-hidden border-y border-lightgray/70 bg-white/60 py-3 backdrop-blur">
      <div className="marquee-track flex min-w-max gap-8 whitespace-nowrap will-change-transform">
        {content.map((item, i) => (
          <span key={i} className="text-sm text-primary/80">
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

