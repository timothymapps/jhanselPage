import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa6'
import Logo from '@/components/Logo'
import { services } from '@/content/services'
import { disclaimer, nav, site } from '@/content/site'

const socialLinks = [
  { key: 'facebook', href: site.social.facebook, icon: FaFacebookF, label: 'Facebook' },
  { key: 'instagram', href: site.social.instagram, icon: FaInstagram, label: 'Instagram' },
  { key: 'linkedin', href: site.social.linkedin, icon: FaLinkedinIn, label: 'LinkedIn' },
].filter((link) => Boolean(link.href))

export default function Footer({ year }: { year: number }) {
  return (
    <footer className="on-dark bg-harbor-950 text-paper/60">
      <div className="container-page py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Logo tone="light" />
            <p className="mt-6 max-w-sm leading-relaxed">{site.description}</p>

            {socialLinks.length > 0 ? (
              <ul className="mt-7 flex gap-3">
                {socialLinks.map((link) => {
                  const Icon = link.icon
                  return (
                    <li key={link.key}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.label}
                        className="grid h-10 w-10 place-items-center rounded-full border border-paper/15 text-paper/70 transition duration-300 hover:border-copper-400/70 hover:text-copper-300"
                      >
                        <Icon aria-hidden className="h-4 w-4" />
                      </a>
                    </li>
                  )
                })}
              </ul>
            ) : null}
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <h2 className="font-serif text-lg text-paper">Explore</h2>
            <ul className="mt-5 space-y-3 text-[0.9375rem]">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition-colors duration-300 hover:text-copper-300">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <h2 className="font-serif text-lg text-paper">Office</h2>
            <address className="mt-5 space-y-3 text-[0.9375rem] not-italic leading-relaxed">
              <a
                href={site.address.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block transition-colors duration-300 hover:text-copper-300"
              >
                {site.address.line1}
                <br />
                {site.address.city}, {site.address.region} {site.address.postalCode}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="block transition-colors duration-300 [overflow-wrap:anywhere] hover:text-copper-300"
              >
                {site.email}
              </a>
              {site.phone ? (
                <a
                  href={`tel:${site.phone.replace(/[^+\d]/g, '')}`}
                  className="block transition-colors duration-300 hover:text-copper-300"
                >
                  {site.phone}
                </a>
              ) : null}
            </address>
          </div>
        </div>

        <div className="mt-14 border-t border-paper/10 pt-8">
          <p className="max-w-4xl text-xs leading-relaxed text-paper/40">{disclaimer}</p>
          <div className="mt-6 flex flex-col gap-2 text-xs text-paper/40 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year} {site.legalName}. All rights reserved.
            </p>
            <p>{services.length} closing services · San Juan, Puerto Rico</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
