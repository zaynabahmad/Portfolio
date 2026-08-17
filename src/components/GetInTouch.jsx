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

function MailIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
      <path d="M3 6.5 12 13l9-6.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function FileIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M6 2.5h8l5 5V21a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1Z" strokeLinejoin="round" />
      <path d="M14 2.5V8h5" strokeLinejoin="round" />
    </svg>
  )
}

const links = [
  {
    label: 'Email',
    value: 'zaynapahamad258@gmail.com',
    href: 'mailto:zaynapahamad258@gmail.com',
    Icon: MailIcon,
  },
  {
    label: 'GitHub',
    value: 'github.com/zaynabahmad',
    href: 'https://github.com/zaynabahmad',
    Icon: GithubIcon,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/zaynap-ahmad',
    href: 'https://www.linkedin.com/in/zaynap-ahmad-a833b324a/',
    Icon: LinkedinIcon,
  },
  {
    label: 'CV',
    value: 'View PDF',
    href: '/assets/cv/zaynap-ahmad-cv.pdf',
    Icon: FileIcon,
  },
]

export default function GetInTouch() {
  return (
    <section id="contact" className="relative py-20 sm:py-24 border-t border-panel-border">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <h2 className="font-display font-semibold text-4xl sm:text-5xl text-text mb-12 tracking-tight">
          Get in Touch
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {links.map(({ label, value, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col gap-3 rounded-2xl border border-panel-border bg-panel p-6 hover:border-accent transition-colors group"
            >
              <Icon className="w-6 h-6 text-muted group-hover:text-accent transition-colors" />
              <div>
                <p className="font-mono text-sm text-muted mb-1">{label}</p>
                <p className="text-text text-lg break-words">{value}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
