export default function Background() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="mesh-bg absolute inset-0" />
      <div className="grid-overlay absolute inset-0" />
      <div className="absolute -left-20 top-24 h-72 w-72 rounded-full bg-secondary/20 blur-3xl" style={{ animation: 'float 9s ease-in-out infinite' }} />
      <div className="absolute -right-10 top-64 h-64 w-64 rounded-full bg-accent/20 blur-3xl" style={{ animation: 'float 11s ease-in-out infinite' }} />
    </div>
  )
}

