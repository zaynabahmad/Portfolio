const tools = [
  'C/C++', 'Python', 'MATLAB', 'ROS2', 'Gazebo',
  'STM32', 'Linux', 'Git', 'Docker', 'Machine Learning', 'Reinforcement Learning',
]

export default function ToolsTech() {
  return (
    <section className="relative py-20 sm:py-24 border-t border-panel-border">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <h2 className="font-display font-semibold text-4xl sm:text-5xl text-text mb-12 tracking-tight">
          Tools &amp; Technologies
        </h2>

        <div className="flex flex-wrap gap-3">
          {tools.map((tool) => (
            <span
              key={tool}
              className="font-mono text-lg text-text/85 border border-panel-border rounded-full px-5 py-2.5"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
