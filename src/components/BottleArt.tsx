import { useId } from 'react'
import type { Audience } from '../data/catalog'

/**
 * An unlabelled illustrated bottle, used when a real product photograph is
 * not available. Deliberately carries no label or branding so it is never
 * mistaken for real packaging.
 */
export function BottleArt({
  tint = '#e2c08a',
  shape = 'unisex',
  className = '',
  fill = 0.72,
}: {
  tint?: string
  shape?: Audience
  className?: string
  /** 0–1, how full the bottle is. */
  fill?: number
}) {
  const id = useId().replace(/:/g, '')
  const body =
    shape === 'women'
      ? 'M22 52 C10 56 6 70 6 92 L6 126 C6 134 12 140 20 140 L80 140 C88 140 94 134 94 126 L94 92 C94 70 90 56 78 52 Z'
      : shape === 'men'
        ? 'M14 52 L86 52 C90 52 92 54 92 58 L92 134 C92 138 90 140 86 140 L14 140 C10 140 8 138 8 134 L8 58 C8 54 10 52 14 52 Z'
        : 'M20 52 L80 52 C86 52 90 56 90 62 L90 132 C90 137 86 140 81 140 L19 140 C14 140 10 137 10 132 L10 62 C10 56 14 52 20 52 Z'
  const oilTop = 140 - 84 * fill
  return (
    <svg viewBox="0 0 100 146" className={className} role="img" aria-label="Illustrated perfume oil bottle">
      <defs>
        <clipPath id={`b${id}`}>
          <path d={body} />
        </clipPath>
        <linearGradient id={`cap${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#9c7a3c" />
          <stop offset="0.45" stopColor="#ecd6a6" />
          <stop offset="1" stopColor="#a8843f" />
        </linearGradient>
      </defs>
      <rect x="34" y="8" width="32" height="34" rx="3" fill={`url(#cap${id})`} />
      <rect x="38" y="42" width="24" height="10" fill="#d9c7a3" opacity="0.7" />
      <path d={body} fill="#ffffff" fillOpacity="0.55" stroke="#cbbb9f" strokeWidth="1" />
      <g clipPath={`url(#b${id})`}>
        <rect x="0" y={oilTop} width="100" height="146" fill={tint} opacity="0.85" />
        <rect x="0" y={oilTop} width="100" height="2" fill="#fff" opacity="0.35" />
        <rect x="16" y="56" width="6" height="78" rx="3" fill="#fff" opacity="0.45" />
      </g>
      <line x1="50" y1="52" x2="50" y2="134" stroke="#fff" strokeOpacity="0.6" strokeWidth="1" />
    </svg>
  )
}
