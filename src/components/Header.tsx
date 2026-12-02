import { useEffect, useState } from 'react'
import { FaBars, FaXmark, FaPhone } from 'react-icons/fa6'
import Logo from '@/components/Logo'
import { nav, site } from '@/content/site'

const sectionIds = nav.map((item) => item.href.replace('#', ''))

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')

  // Swap the header to its solid state once the hero is behind it.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the nav item for whichever section is in view.
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: [0, 0.25, 0.5] },
    )

    for (const id of sectionIds) {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    }

    return () => observer.disconnect()
  }, [])

  // Lock the page behind the mobile menu, and close it on Escape.
  useEffect(() => {
    if (!menuOpen) return

    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = overflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const solid = scrolled || menuOpen
  const telHref = `tel:${site.phone.replace(/[^+\d]/g, '')}`

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-[var(--header-height)] transition-colors duration-500 ease-smooth ${
          solid
            ? 'border-b border-harbor/10 bg-paper/85 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="container-page flex h-full items-center justify-between gap-6">
          <a href="#top" className="shrink-0 rounded-lg" aria-label={`${site.name} — back to top`}>
            <Logo tone={solid ? 'dark' : 'light'} />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => {
              const isActive = active === item.href.replace('#', '')
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                    solid
                      ? isActive
                        ? 'text-harbor'
                        : 'text-body-muted hover:text-harbor'
                      : isActive
                        ? 'text-paper'
                        : 'text-paper/70 hover:text-paper'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden
                    className={`absolute inset-x-4 -bottom-0.5 h-px origin-left bg-copper-500 transition-transform duration-300 ease-smooth ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              )
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            {site.phone ? (
              <a
                href={telHref}
                className={`inline-flex items-center gap-2 text-sm font-medium transition-colors ${
                  solid ? 'text-harbor hover:text-copper-700' : 'text-paper hover:text-copper-300'
                }`}
              >
                <FaPhone aria-hidden className="h-3.5 w-3.5" />
                {site.phone}
              </a>
            ) : null}
            <a href="#contact" className={solid ? 'btn-dark !py-3 !text-sm' : 'btn-primary !py-3 !text-sm'}>
              Start your closing
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className={`grid h-11 w-11 place-items-center rounded-full border transition-colors lg:hidden ${
              solid ? 'border-harbor/15 text-harbor' : 'border-paper/25 text-paper'
            }`}
          >
            <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
            {menuOpen ? (
              <FaXmark aria-hidden className="h-5 w-5" />
            ) : (
              <FaBars aria-hidden className="h-5 w-5" />
            )}
          </button>
        </div>
      </header>

      {/*
        Rendered as a sibling of <header> on purpose: the header's
        backdrop-blur establishes a containing block, which would collapse a
        `fixed` panel nested inside it to the header's own height.
      */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="fixed inset-x-0 bottom-0 top-[var(--header-height)] z-40 overflow-y-auto border-t border-harbor/10 bg-paper lg:hidden"
      >
        <nav aria-label="Mobile" className="container-page flex flex-col gap-1 py-6">
          {nav.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              style={{ animationDelay: `${index * 45}ms` }}
              className="animate-fade-up border-b border-harbor/10 py-4 font-serif text-2xl text-harbor"
            >
              {item.label}
            </a>
          ))}

          <div className="mt-6 flex flex-col gap-3">
            <a href="#contact" onClick={() => setMenuOpen(false)} className="btn-primary w-full">
              Start your closing
            </a>
            {site.phone ? (
              <a href={telHref} className="btn-ghost-light w-full">
                <FaPhone aria-hidden className="h-4 w-4" />
                {site.phone}
              </a>
            ) : null}
            <a href={`mailto:${site.email}`} className="btn-ghost-light w-full">
              {site.email}
            </a>
          </div>

          <p className="mt-8 text-sm leading-relaxed text-body-muted">{site.address.full}</p>
        </nav>
      </div>
    </>
  )
}
