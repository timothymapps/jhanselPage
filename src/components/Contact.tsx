import { FaClock, FaEnvelope, FaLocationDot, FaPhone } from 'react-icons/fa6'
import ContactForm from '@/components/ContactForm'
import Reveal from '@/components/Reveal'
import { contact, site } from '@/content/site'

type Detail = {
  icon: typeof FaClock
  label: string
  value: string
  href?: string
  external?: boolean
}

export default function Contact() {
  const details: Detail[] = [
    {
      icon: FaLocationDot,
      label: 'Office',
      value: site.address.full,
      href: site.address.mapUrl,
      external: true,
    },
    {
      icon: FaEnvelope,
      label: 'Email',
      value: site.email,
      href: `mailto:${site.email}`,
    },
    ...(site.phone
      ? [
          {
            icon: FaPhone,
            label: 'Phone',
            value: site.phone,
            href: `tel:${site.phone.replace(/[^+\d]/g, '')}`,
          },
        ]
      : []),
    ...(site.hours ? [{ icon: FaClock, label: 'Hours', value: site.hours }] : []),
  ]

  return (
    <section id="contact" className="section bg-paper">
      <div className="container-page">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow">{contact.eyebrow}</p>
              <h2 className="mt-6 font-serif text-display-sm">{contact.title}</h2>
              <p className="mt-6 max-w-prose text-lg leading-relaxed text-body-muted">{contact.lede}</p>
            </Reveal>

            <ul className="mt-10 space-y-px overflow-hidden rounded-2xl border border-harbor/10 bg-harbor/10">
              {details.map((detail, index) => {
                const Icon = detail.icon
                const body = (
                  <>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-paper-200 text-copper-700 transition-colors duration-300 group-hover:bg-copper-500 group-hover:text-white">
                      <Icon aria-hidden className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-body-faint">
                        {detail.label}
                      </span>
                      <span className="mt-1 block leading-relaxed text-harbor [overflow-wrap:anywhere]">
                        {detail.value}
                      </span>
                    </span>
                  </>
                )

                return (
                  <Reveal as="li" key={detail.label} delay={index * 70} className="bg-paper">
                    {detail.href ? (
                      <a
                        href={detail.href}
                        {...(detail.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="group flex gap-4 bg-paper-100 p-5 transition-colors duration-300 hover:bg-paper-200"
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="flex gap-4 bg-paper-100 p-5">{body}</div>
                    )}
                  </Reveal>
                )
              })}
            </ul>
          </div>

          <Reveal className="lg:col-span-7" delay={120}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
