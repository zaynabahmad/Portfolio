import Slider from './Slider'

export default function CompactProjectCard({ title, description, tags, images, links, badge }) {
  return (
    <div className="rounded-2xl border border-panel-border bg-panel overflow-hidden flex flex-col">
      {images && images.length > 0 ? (
        <Slider images={images} alt={title} aspect="aspect-[16/10]" />
      ) : (
        <div className="aspect-[16/10] flex items-center justify-center border-b border-panel-border px-6">
          <span className="font-display font-semibold text-2xl text-text/70 text-center tracking-tight">
            {title}
          </span>
        </div>
      )}

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-3 mb-3">
          <h3 className="font-display font-semibold text-xl text-text tracking-tight">
            {title}
          </h3>
          {badge && (
            <span className="font-mono text-xs uppercase tracking-wide text-amber border border-amber/40 rounded-full px-2.5 py-1 shrink-0">
              {badge}
            </span>
          )}
        </div>

        <p className="text-base text-text/75 leading-relaxed mb-4 flex-1">
          {description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-xs text-muted border border-panel-border rounded-full px-3 py-1"
            >
              {tag}
            </span>
          ))}
        </div>

        {links && links.length > 0 && (
          <div className="flex flex-wrap gap-3">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm text-accent border border-accent/40 rounded-full px-3.5 py-1.5 hover:bg-accent-dim transition-colors"
              >
                {link.label} →
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
