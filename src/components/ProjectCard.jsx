import Slider from './Slider'

export default function ProjectCard({
  number,
  title,
  description,
  tags,
  images,
  links,
  badge,
  reverse,
}) {
  return (
    <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-center py-16 sm:py-20">
      <div className={reverse ? 'md:order-2' : ''}>
        <Slider images={images} alt={title} />
      </div>

      <div className={reverse ? 'md:order-1' : ''}>
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-lg text-accent">{number}</span>
          {badge && (
            <span className="font-mono text-sm uppercase tracking-wide text-amber border border-amber/40 rounded-full px-3 py-1">
              {badge}
            </span>
          )}
        </div>

        <h3 className="font-display font-semibold text-3xl sm:text-4xl text-text mb-4 tracking-tight">
          {title}
        </h3>

        <p className="text-lg sm:text-xl text-text/80 leading-relaxed mb-5">
          {description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-sm text-muted border border-panel-border rounded-full px-3 py-1"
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
                className="font-mono text-base text-accent border border-accent/40 rounded-full px-4 py-2 hover:bg-accent-dim transition-colors"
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
