const education = [
  {
    degree: 'M.Sc. in Mechatronics Engineering',
    school: 'Ain Shams University',
    detail: '2026–Present',
  },
  {
    degree: 'B.Sc. in Mechatronics Engineering',
    school: 'Mansoura University',
    detail: 'GPA 3.9 · Ranked 5th',
  },
]

export default function Education() {
  return (
    <section className="relative py-20 sm:py-24 border-t border-panel-border">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <h2 className="font-display font-semibold text-4xl sm:text-5xl text-text mb-12 tracking-tight">
          Education
        </h2>

        <div className="grid sm:grid-cols-2 gap-8">
          {education.map((item) => (
            <div
              key={item.degree}
              className="rounded-2xl border border-panel-border bg-panel p-8"
            >
              <h3 className="font-display font-semibold text-2xl text-text mb-2">
                {item.degree}
              </h3>
              <p className="text-lg text-text/80 mb-1">{item.school}</p>
              <p className="font-mono text-base text-muted">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
