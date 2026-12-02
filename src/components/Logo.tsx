import { site } from '@/content/site'

type LogoProps = {
  /** `light` renders for dark backgrounds, `dark` for light ones. */
  tone?: 'light' | 'dark'
  className?: string
}

/** The keyhole mark — a closing is, in the end, handing over the keys. */
function Keyhole({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <circle cx="12" cy="9" r="3.6" />
      <path d="M9.7 13.1h4.6l1.5 5.6a0.6 0.6 0 0 1-0.58 0.75H8.78a0.6 0.6 0 0 1-0.58-0.75z" />
    </svg>
  )
}

export default function Logo({ tone = 'dark', className = '' }: LogoProps) {
  const isLight = tone === 'light'

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span
        aria-hidden
        className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg border transition-colors duration-300 ${
          isLight
            ? 'border-copper-500/45 bg-harbor-800/60 text-copper-300'
            : 'border-copper-500/55 bg-harbor text-copper-300'
        }`}
      >
        <Keyhole className="h-[1.35rem] w-[1.35rem]" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-[1.3rem] leading-none tracking-tight transition-colors duration-300 ${
            isLight ? 'text-paper' : 'text-harbor'
          }`}
        >
          The Closing Company
        </span>
        <span
          className={`mt-1.5 text-[0.6rem] font-semibold uppercase leading-none tracking-[0.26em] transition-colors duration-300 ${
            isLight ? 'text-copper-300/90' : 'text-copper-700'
          }`}
        >
          {site.address.city}, Puerto Rico
        </span>
      </span>
    </span>
  )
}
