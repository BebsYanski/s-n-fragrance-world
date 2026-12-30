export type ButtonVariant = 'gold' | 'ink' | 'outline-light' | 'outline-dark' | 'whatsapp'
export type ButtonSize = 'sm' | 'md' | 'lg'

const base =
  'btn-shimmer inline-flex items-center justify-center gap-2 whitespace-nowrap font-sans font-medium uppercase tracking-[0.16em] transition-[background-color,color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold'

const variants: Record<ButtonVariant, string> = {
  gold: 'bg-gold text-ink hover:bg-gold-soft',
  ink: 'bg-ink text-ivory hover:bg-ink-3',
  'outline-light': 'border border-ivory/40 text-ivory hover:border-gold hover:text-gold-soft',
  'outline-dark': 'border border-ink/25 text-ink hover:border-ink',
  whatsapp: 'bg-whatsapp text-white hover:bg-whatsapp-dark',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-[11px]',
  md: 'h-11 px-5 text-xs',
  lg: 'h-13 px-7 text-[13px]',
}

/** Shared class string for links that look like buttons. */
export function buttonClass(variant: ButtonVariant = 'gold', size: ButtonSize = 'md') {
  return `${base} ${variants[variant]} ${sizes[size]}`
}
