export const metadata = { title: 'Experiments' }

export default function ExperimentsPage() {
  return (
    <section className="container mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-2xl font-semibold text-primary">Experiments</h1>
      <p className="mt-2 max-w-2xl text-slate">
        A sandbox of personal AI projects — prototypes, ideas, and explorations.
      </p>
      <ul className="mt-6 list-disc space-y-2 pl-6 text-slate">
        <li>Scribe Tree — Socratic AI dialog for guided thinking (WIP)</li>
        <li>Landscape AI — mapping research areas with graph embeddings (idea)</li>
      </ul>
    </section>
  )
}

