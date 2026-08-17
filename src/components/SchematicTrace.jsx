export default function SchematicTrace({ className = '' }) {
  return (
    <svg
      viewBox="0 0 640 640"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <g stroke="#4C8DFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.22">
        <path d="M40 480 H220 L260 440 V220 L300 180 H520" />
        <path d="M40 380 H140 L180 340 V140 L220 100 H600" />
        <path d="M40 560 H320 L360 520 V320 L400 280 H560" />
        <path d="M120 600 V500 L160 460 H420 L460 420 V240" />
      </g>
      <g fill="#4C8DFF">
        <circle cx="220" cy="480" r="4" opacity="0.7" />
        <circle cx="260" cy="440" r="4" opacity="0.5" />
        <circle cx="300" cy="180" r="4" opacity="0.6" />
        <circle cx="180" cy="340" r="4" opacity="0.5" />
        <circle cx="220" cy="100" r="4" opacity="0.7" />
        <circle cx="360" cy="520" r="4" opacity="0.5" />
        <circle cx="400" cy="280" r="4" opacity="0.6" />
        <circle cx="460" cy="420" r="4" opacity="0.5" />
      </g>
      <g stroke="#4C8DFF" strokeWidth="2" strokeLinecap="round" opacity="0.55">
        <path d="M300 180 H460">
          <animate attributeName="opacity" values="0.15;0.6;0.15" dur="4.5s" repeatCount="indefinite" />
        </path>
      </g>
    </svg>
  )
}
