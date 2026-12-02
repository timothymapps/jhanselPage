import Reveal from '@/components/Reveal'
import { services } from '@/content/services'

export default function Services() {
  return (
    <section id="services" className="section bg-paper">
      <div className="container-page">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">What We Handle</p>
          <h2 className="mt-6 font-serif text-display-sm">
            Our expertise resides in everything real estate.
          </h2>
          <p className="mt-6 max-w-prose text-lg leading-relaxed text-body-muted">
            A closing attorney oversees and facilitates the legal side of a real estate transaction. These are
            the six pieces of that work, in roughly the order a deal moves through them.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Reveal as="li" key={service.slug} delay={Math.min(index, 5) * 70}>
                <article className="group h-full rounded-2xl border border-harbor/10 bg-paper-100 p-7 shadow-card transition duration-300 ease-smooth hover:-translate-y-1 hover:border-copper-400/60 hover:shadow-card-hover">
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-harbor text-copper-300 transition-colors duration-300 group-hover:bg-copper-500 group-hover:text-white">
                      <Icon aria-hidden className="h-5 w-5" />
                    </span>
                    <span
                      aria-hidden
                      className="font-serif text-2xl leading-none text-harbor/15 transition-colors duration-300 group-hover:text-copper-500/40"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-6 font-serif text-xl text-harbor">{service.title}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-body-muted">{service.summary}</p>
                </article>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
