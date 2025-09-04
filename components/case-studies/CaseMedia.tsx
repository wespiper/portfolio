import Image from 'next/image'
import ParallaxImage from './ParallaxImage'

export default function CaseMedia({
  sources,
  alt,
  parallax = false,
}: {
  sources: string[]
  alt: string
  parallax?: boolean
}) {
  if (!sources || sources.length === 0) return null
  if (sources.length === 1) {
    return parallax ? (
      <ParallaxImage src={sources[0]} alt={alt} />
    ) : (
      <div className="group overflow-hidden rounded-2xl border border-lightgray/70 bg-white/60 shadow-sm backdrop-blur">
        <Image
          src={sources[0]}
          alt={alt}
          width={1280}
          height={720}
          sizes="(max-width: 1024px) 100vw, 800px"
          style={{ width: '100%', height: 'auto' }}
          className="transition-transform duration-500 will-change-transform group-hover:scale-[1.02]"
        />
      </div>
    )
  }
  // Grid for multiple images
  return (
    <div className="grid grid-cols-2 gap-4">
      {sources.map((src, i) => (
        <div key={i} className="overflow-hidden rounded-xl border border-lightgray/70 bg-white/60 shadow-sm backdrop-blur">
          <Image
            src={src}
            alt={`${alt} ${i + 1}`}
            width={640}
            height={360}
            sizes="(max-width: 1024px) 50vw, 400px"
            style={{ width: '100%', height: 'auto' }}
          />
        </div>
      ))}
    </div>
  )
}

