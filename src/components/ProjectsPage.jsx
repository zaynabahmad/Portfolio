import { embeddedRoboticsProjects } from '../data/embeddedRoboticsProjects'
import { beyondRoboticsProjects } from '../data/beyondRoboticsProjects'
import CompactProjectCard from './CompactProjectCard'

export default function ProjectsPage() {
  return (
    <div className="pt-16">
      <section className="py-16 sm:py-20 border-b border-panel-border">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <h1 className="font-display font-semibold text-4xl sm:text-5xl text-text tracking-tight mb-4">
            Projects
          </h1>
          <p className="text-lg sm:text-xl text-text/75 max-w-2xl">
            The rest of my engineering work — embedded robotics builds and projects beyond
            robotics where my engineering, AI, and software skills carried over.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 border-b border-panel-border">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <div className="flex items-baseline gap-4 mb-10">
            <span className="font-mono text-lg text-accent">02</span>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl text-text tracking-tight">
              Embedded Robotics
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {embeddedRoboticsProjects.map((project) => (
              <CompactProjectCard key={project.title} {...project} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <div className="flex items-baseline gap-4 mb-4">
            <span className="font-mono text-lg text-accent">03</span>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl text-text tracking-tight">
              Beyond Robotics
            </h2>
          </div>
          <p className="text-lg text-text/70 mb-10 max-w-2xl">
            Beyond robotics, I have also worked on data science, AI, software engineering,
            backend systems, and system architecture.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {beyondRoboticsProjects.map((project) => (
              <CompactProjectCard key={project.title} {...project} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
