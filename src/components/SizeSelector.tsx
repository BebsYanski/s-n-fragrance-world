import { SIZES, type SizeMl } from '../data/catalog'
import { fcfa, priceFor } from '../lib/pricing'

/**
 * Visual size selector — a row of bottles drawn to relative size.
 * Sizes not in `available` are shown greyed and cannot be picked.
 */
export function SizeSelector({
  value,
  onChange,
  available,
}: {
  value: SizeMl
  onChange: (ml: SizeMl) => void
  available: SizeMl[]
}) {
  return (
    <div role="radiogroup" aria-label="Bottle size" className="grid grid-cols-3 gap-2 sm:grid-cols-6">
      {SIZES.map((s) => {
        const on = available.includes(s.ml)
        const selected = value === s.ml
        return (
          <button
            key={s.ml}
            type="button"
            role="radio"
            aria-checked={selected}
            disabled={!on}
            onClick={() => onChange(s.ml)}
            className={`flex flex-col items-center border px-2 pb-3 pt-4 transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-35 ${
              selected ? 'border-ink bg-ivory' : 'border-ink/12 hover:border-ink/40'
            }`}
          >
            <span className="flex h-16 items-end" aria-hidden>
              <MiniBottle scale={s.scale} active={selected} />
            </span>
            <span className="mt-2 text-sm font-medium text-ink">{s.ml}ml</span>
            <span className="text-[12px] tabular-nums text-muted">{on ? fcfa(priceFor(s.ml)) : 'Not stocked'}</span>
          </button>
        )
      })}
    </div>
  )
}

function MiniBottle({ scale, active }: { scale: number; active: boolean }) {
  const h = 64 * scale
  return (
    <svg width={h * 0.55} height={h} viewBox="0 0 22 40">
      <rect x="7" y="0" width="8" height="9" rx="1" fill={active ? '#cfae74' : '#b3a48d'} />
      <rect
        x="2"
        y="10"
        width="18"
        height="30"
        rx="2.5"
        fill={active ? '#e4cfa4' : '#efe6d6'}
        stroke={active ? '#85652c' : '#b3a48d'}
        strokeWidth="1"
      />
    </svg>
  )
}
