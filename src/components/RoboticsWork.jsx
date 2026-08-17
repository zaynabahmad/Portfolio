import { roboticsProjects } from '../data/roboticsProjects'
import ProjectCard from './ProjectCard'

export default function RoboticsWork() {
  return (
    <section id="robotics-work" className="relative py-20 sm:py-28 border-t border-panel-border">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <div className="flex items-baseline gap-4 mb-4">
          <span className="font-mono text-xl text-accent">01</span>
          <h2 className="font-display font-semibold text-4xl sm:text-5xl text-text tracking-tight">
            Robotics &amp; Autonomous Systems
          </h2>
        </div>

        <div className="divide-y divide-panel-border">
          {roboticsProjects.map((project, i) => (
            <ProjectCard key={project.title} {...project} reverse={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
