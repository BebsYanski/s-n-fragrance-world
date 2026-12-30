/**
 * S & N Fragrance World wordmark, recreated from the business's flyers:
 * the serif "S&N" with a gold italic ampersand and a line-art perfume bottle
 * mark, "FRAGRANCE WORLD" underneath and the optional script tagline
 * "Creating Memories That Last".
 */
export function Logo({
  tone = 'light',
  size = 'md',
  tagline = false,
  className = '',
}: {
  tone?: 'light' | 'dark'
  size?: 'sm' | 'md' | 'lg'
  tagline?: boolean
  className?: string
}) {
  const light = tone === 'light'
  const main = light ? 'text-ivory' : 'text-ink'
  const amp = light ? 'text-gold' : 'text-gold-deep'
  const sub = light ? 'text-gold-soft' : 'text-gold-deep'
  const mark = light ? 'text-gold' : 'text-gold-deep'
  const big = size === 'lg' ? 'text-5xl' : size === 'sm' ? 'text-[26px]' : 'text-[32px]'
  const small = size === 'lg' ? 'text-[11px] tracking-[0.42em]' : 'text-[8.5px] tracking-[0.34em]'
  const markSize = size === 'lg' ? 'h-12 w-auto' : size === 'sm' ? 'h-8 w-auto' : 'h-10 w-auto'

  return (
    <span
      className={`logo-shine inline-flex items-center gap-2.5 leading-none ${className}`}
      role="img"
      aria-label="S & N Fragrance World"
    >
      <svg
        viewBox="0 0 28 44"
        className={`${markSize} shrink-0 ${mark}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <rect x="9" y="1.5" width="10" height="7" rx="1.8" />
        <path d="M11 8.5v3.5M17 8.5v3.5" />
        <path d="M11 12h6c0 2.6 1.6 4.6 3.4 5.8 1.6 1 2.6 2.7 2.6 4.6v15.1c0 2.8-2.2 5-5 5H10c-2.8 0-5-2.2-5-5V22.4c0-1.9 1-3.6 2.6-4.6C9.4 16.6 11 14.6 11 12Z" />
        <path d="M5.6 26.5h16.8" />
        <path d="M9.5 20.5v11" />
        <circle cx="14" cy="32" r="2.3" />
      </svg>
      <span className="inline-flex flex-col items-center">
        <span className={`font-serif font-semibold leading-none ${big} ${main}`}>
          S<span className={`${amp} font-medium italic`}>&amp;</span>N
        </span>
        <span className={`mt-1 pl-[0.34em] font-sans font-medium uppercase leading-none ${small} ${sub}`}>
          Fragrance World
        </span>
        {tagline && (
          <span
            className={`mt-1.5 font-serif text-[13px] italic leading-none ${light ? 'text-ivory/70' : 'text-gold-deep'}`}
          >
            Creating Memories That Last
          </span>
        )}
      </span>
    </span>
  )
}
