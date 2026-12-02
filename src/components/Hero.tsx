import Image from 'next/image'
import { FaArrowRight, FaLocationDot, FaPhone } from 'react-icons/fa6'
import { attorney, capabilities, hero, site } from '@/content/site'

export default function Hero() {
  return (
    <section
      id="top"
      className="on-dark relative isolate overflow-hidden bg-harbor-950 pt-[calc(var(--header-height)+3rem)]"
    >
      {/* Ambient light only — the portrait carries the image weight here. */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute -right-32 -top-24 h-[36rem] w-[36rem] rounded-full bg-copper-500/[0.16] blur-[140px]" />
        <div className="absolute -left-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-harbor-600/25 blur-[140px]" />
        <div className="bg-grain absolute inset-0 opacity-[0.04] mix-blend-overlay" />
      </div>

      <div className="container-page">
        <div className="grid items-center gap-14 pb-16 lg:grid-cols-12 lg:gap-12 lg:pb-24">
          <div className="lg:col-span-7">
            <p className="eyebrow animate-fade-in">{hero.eyebrow}</p>

            <h1 className="mt-7 max-w-2xl animate-fade-up font-serif text-display text-paper">
              {hero.title}
            </h1>

            <p className="mt-7 max-w-xl animate-fade-up text-lg leading-relaxed text-paper/70 [animation-delay:120ms]">
              {hero.lede}
            </p>

            <div className="mt-10 flex animate-fade-up flex-col gap-3 [animation-delay:220ms] sm:flex-row sm:items-center">
              <a href={hero.primaryCta.href} className="btn-primary group">
                {hero.primaryCta.label}
                <FaArrowRight
                  aria-hidden
                  className="h-3.5 w-3.5 transition-transform duration-300 ease-smooth group-hover:translate-x-1"
                />
              </a>
              {site.phone ? (
                <a href={`tel:${site.phone.replace(/[^+\d]/g, '')}`} className="btn-ghost-dark">
                  <FaPhone aria-hidden className="h-3.5 w-3.5" />
                  {site.phone}
                </a>
              ) : (
                <a href={hero.secondaryCta.href} className="btn-ghost-dark">
                  {hero.secondaryCta.label}
                </a>
              )}
            </div>

            <p className="mt-10 flex animate-fade-up items-start gap-2.5 text-sm leading-relaxed text-paper/45 [animation-delay:320ms]">
              <FaLocationDot aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-copper-400" />
              <span>{site.address.full}</span>
            </p>
          </div>

          <div className="animate-fade-up [animation-delay:160ms] lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              {/* Offset rule, so the portrait reads as framed rather than pasted on. */}
              <div
                aria-hidden
                className="absolute -bottom-5 -right-5 hidden h-full w-full rounded-2xl border border-copper-500/40 sm:block"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-harbor-800 shadow-frame">
                <Image
                  src="/images/optimized/portrait-hero.webp"
                  alt={`${attorney.name}, closing attorney at ${site.name}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 24rem, 34rem"
                  className="object-cover object-top"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-harbor-950/60 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Capability strip */}
      <div className="relative border-t border-paper/10 bg-harbor-950/60 backdrop-blur-sm">
        <div className="container-page">
          <dl className="grid grid-cols-2 divide-paper/10 sm:divide-x lg:grid-cols-4">
            {capabilities.map((item) => (
              <div key={item.label} className="px-1 py-7 sm:px-7 sm:first:pl-0 lg:py-8">
                <dt className="font-serif text-xl text-copper-300 sm:text-2xl">{item.value}</dt>
                <dd className="mt-1.5 text-[0.8rem] uppercase tracking-[0.12em] text-paper/45">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
