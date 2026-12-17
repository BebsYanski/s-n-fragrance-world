import { Minus, Plus } from 'lucide-react'

export function QtyStepper({
  value,
  onChange,
  size = 'md',
  min = 1,
  label = 'Quantity',
}: {
  value: number
  onChange: (n: number) => void
  size?: 'sm' | 'md'
  min?: number
  label?: string
}) {
  const h = size === 'sm' ? 'h-8' : 'h-12'
  const w = size === 'sm' ? 'w-8' : 'w-11'
  return (
    <div className={`inline-flex items-center border border-ink/15 bg-ivory ${h}`}>
      <button
        type="button"
        aria-label={`Decrease ${label.toLowerCase()}`}
        onClick={() => onChange(value - 1)}
        className={`${w} grid h-full place-items-center transition-colors duration-150 hover:bg-ink/5 disabled:opacity-30`}
        disabled={value <= min}
      >
        <Minus className="size-3.5" aria-hidden />
      </button>
      <span className="min-w-8 text-center text-sm font-medium tabular-nums" aria-live="polite" aria-label={label}>
        {value}
      </span>
      <button
        type="button"
        aria-label={`Increase ${label.toLowerCase()}`}
        onClick={() => onChange(value + 1)}
        disabled={value >= 99}
        className={`${w} grid h-full place-items-center transition-colors duration-150 hover:bg-ink/5 disabled:opacity-30`}
      >
        <Plus className="size-3.5" aria-hidden />
      </button>
    </div>
  )
}
