function GithubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.72.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.75 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.53-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.18-1.49 3.14-1.18 3.14-1.18.63 1.59.24 2.76.12 3.05.73.8 1.18 1.83 1.18 3.09 0 4.43-2.7 5.41-5.26 5.69.42.36.78 1.08.78 2.17 0 1.57-.01 2.83-.01 3.22 0 .32.2.67.8.56C20.21 21.38 23.5 17.08 23.5 12 23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  )
}

function LinkedinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.26 2.37 4.26 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </svg>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16">
      <div className="max-w-6xl mx-auto w-full px-6 sm:px-8 grid lg:grid-cols-[1.3fr_1fr] gap-12 items-center">
        <div className="max-w-2xl">
          <p className="font-mono text-lg tracking-wide text-accent uppercase mb-8">
            Mechatronics Engineer &amp; UAV Robotics Researcher
          </p>

          <h1 className="font-display font-semibold text-6xl sm:text-7xl text-text tracking-tight leading-[1.02] mb-8">
            Zaynap Ahmad
          </h1>

          <p className="text-xl sm:text-2xl text-text/90 leading-snug mb-5 max-w-2xl">
            Building intelligent autonomous systems through robotics, control, and embedded engineering.
          </p>

          <p className="font-mono text-base text-muted mb-12">
            Experienced in engineering education and technical teaching.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-12">
            <a
              href="#robotics-work"
              className="px-7 py-3.5 rounded-full bg-accent text-bg font-medium text-lg hover:opacity-90 transition-opacity"
            >
              Explore My Work
            </a>
            <a
              href="/assets/cv/zaynap-ahmad-cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-full border border-panel-border text-text font-medium text-lg hover:border-accent hover:text-accent transition-colors"
            >
              View CV
            </a>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://github.com/zaynabahmad"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-muted hover:text-accent transition-colors"
            >
              <GithubIcon className="w-7 h-7" />
            </a>
            <a
              href="https://www.linkedin.com/in/zaynap-ahmad-a833b324a/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-muted hover:text-accent transition-colors"
            >
              <LinkedinIcon className="w-7 h-7" />
            </a>
          </div>
        </div>

        <div className="hidden lg:block rounded-2xl border border-panel-border bg-panel p-8">
          <p className="font-mono text-xs uppercase tracking-wide text-muted mb-6">Status</p>

          <div className="mb-6">
            <p className="font-mono text-xs text-muted mb-1">Current Focus</p>
            <p className="text-text text-lg leading-snug">UAV Control, Robotics &amp; Embedded Systems</p>
          </div>

          <div className="h-px bg-panel-border mb-6" />

          <div className="mb-6">
            <p className="font-mono text-xs text-muted mb-1">Education</p>
            <p className="text-text text-lg leading-snug">M.Sc. Mechatronics Engineering</p>
          </div>

          <div className="h-px bg-panel-border mb-6" />

          <div>
            <p className="font-mono text-xs text-muted mb-2">Core Stack</p>
            <div className="flex flex-wrap gap-2">
              {['ROS2', 'C++', 'Python', 'STM32', 'Gazebo'].map((t) => (
                <span
                  key={t}
                  className="font-mono text-xs text-accent border border-accent/30 rounded-full px-3 py-1"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
