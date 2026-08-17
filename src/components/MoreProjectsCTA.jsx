export default function MoreProjectsCTA({ onNavigate }) {
  return (
    <section className="relative py-32 sm:py-40 border-t border-panel-border text-center">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <p className="text-3xl sm:text-4xl text-text/85 mb-10">
          More projects, experiments, and engineering work.
        </p>
        <button
          onClick={() => onNavigate('projects')}
          className="font-mono text-2xl sm:text-3xl text-accent hover:opacity-80 transition-opacity"
        >
          View More Projects →
        </button>
      </div>
    </section>
  )
}
