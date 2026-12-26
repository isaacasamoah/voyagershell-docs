import { useId } from 'react'

interface VoyagerWordmarkProps {
  variant?: 'hero' | 'dock'
  className?: string
}

const RAINBOW = [
  ['0%', '#ff5f56'],
  ['20%', '#f7a34b'],
  ['40%', '#f4e04d'],
  ['60%', '#5ec98f'],
  ['80%', '#59a5ff'],
  ['100%', '#b07af5'],
] as const

// The dock wordmark is the small VOYAGERSHELL mark for headers.
const DockWordmark = ({ className }: { className: string }) => (
  <span
    className={`relative inline-flex h-8 items-center font-black uppercase text-[13px] sm:text-sm leading-none select-none ${className}`}
    style={{ filter: 'drop-shadow(0 0 10px rgba(155, 122, 245, 0.2))' }}
    aria-label="VOYAGERSHELL"
    role="img"
  >
    <span aria-hidden="true" className="inline-flex items-center">
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff5f56] via-[#f4e04d] to-[#59a5ff]">
        VOYAGER
      </span>
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#59a5ff] to-[#b07af5]">
        SHELL
      </span>
    </span>
    <span
      aria-hidden="true"
      className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-[#ff5f56] via-[#5ec98f] to-[#b07af5] opacity-80"
    />
  </span>
)

// The hero wordmark is the rainbow VOYAGER on an arc, with a stacked shadow.
const HeroWordmark = ({ className }: { className: string }) => {
  const id = useId().replace(/:/g, '')
  const arcPath = 'M 40 235 A 300 300 0 0 1 600 235'
  const textProps = {
    fontSize: '80',
    fontWeight: '900',
    letterSpacing: '26',
    fontFamily: 'var(--font-geist-mono), ui-monospace, monospace',
  }

  return (
    <svg
      viewBox="-90 -50 820 300"
      className={`w-[92vw] max-w-[600px] relative z-0 pointer-events-none select-none ${className}`}
      style={{ filter: 'drop-shadow(0 0 14px rgba(155, 122, 245, 0.18))' }}
      aria-label="VOYAGER"
      role="img"
    >
      <defs>
        <linearGradient id={`voyager-rainbow-${id}`} x1="0%" y1="0%" x2="100%" y2="0%">
          {RAINBOW.map(([offset, color]) => (
            <stop key={offset} offset={offset} stopColor={color} />
          ))}
        </linearGradient>
        <path id={`voyager-arc-${id}`} d={arcPath} fill="none" />
      </defs>
      {[9, 8, 7, 6, 5, 4, 3].map((depth) => (
        <g key={depth} transform={`translate(${depth}, ${depth + 2})`}>
          <text fill={depth > 6 ? '#12071f' : '#2a1245'} {...textProps}>
            <textPath href={`#voyager-arc-${id}`} startOffset="50%" textAnchor="middle">
              VOYAGER
            </textPath>
          </text>
        </g>
      ))}
      <text fill={`url(#voyager-rainbow-${id})`} stroke="#fff7e6" strokeWidth="0.75" {...textProps}>
        <textPath href={`#voyager-arc-${id}`} startOffset="50%" textAnchor="middle">
          VOYAGER
        </textPath>
      </text>
    </svg>
  )
}

export const VoyagerWordmark = ({ variant = 'hero', className = '' }: VoyagerWordmarkProps) =>
  variant === 'dock' ? <DockWordmark className={className} /> : <HeroWordmark className={className} />
