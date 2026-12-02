import Image from 'next/image'
import { FaArrowUpRightFromSquare } from 'react-icons/fa6'
import Reveal from '@/components/Reveal'
import VideoEmbed from '@/components/VideoEmbed'
import { attorney, site } from '@/content/site'

export default function Attorney() {
  return (
    <section id="attorney" className="section bg-paper-200">
      <div className="container-page">
        <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="order-2 lg:sticky lg:top-28 lg:order-1">
            <div className="relative">
              <div
                aria-hidden
                className="absolute -left-4 -top-4 hidden h-full w-full rounded-2xl border border-copper-500/40 sm:block"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-harbor shadow-frame">
                <Image
                  src="/images/optimized/portrait-attorney.webp"
                  alt={`${attorney.name}, closing attorney at ${site.name}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-harbor-950/70 via-transparent to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <p className="font-serif text-2xl text-paper">{attorney.name}</p>
                  <p className="mt-1 text-[0.7rem] uppercase tracking-[0.18em] text-copper-300">
                    Closing Attorney &amp; Notary
                  </p>
                </div>
              </div>
            </div>

            <a
              href={site.address.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-start gap-3 rounded-xl border border-harbor/10 bg-paper-100 px-5 py-4 transition duration-300 ease-smooth hover:-translate-y-0.5 hover:border-copper-400/70 hover:shadow-card"
            >
              <span className="text-sm leading-relaxed">
                <span className="block font-medium text-harbor">{site.address.full}</span>
                <span className="mt-0.5 block text-body-muted">Open in Google Maps</span>
              </span>
              <FaArrowUpRightFromSquare
                aria-hidden
                className="mt-1 h-3.5 w-3.5 shrink-0 text-copper-700 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </Reveal>

          <div className="order-1 lg:order-2">
            <Reveal>
              <p className="eyebrow">{attorney.eyebrow}</p>
              <h2 className="mt-6 font-serif text-display-sm">{attorney.title}</h2>
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-body-muted">
                {attorney.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <ul className="mt-10 space-y-6 border-t border-harbor/10 pt-8">
              {attorney.points.map((point, index) => (
                <Reveal as="li" key={point.title} delay={index * 80} className="flex gap-5">
                  <span aria-hidden className="mt-2 h-px w-8 shrink-0 bg-copper-500" />
                  <div>
                    <h3 className="font-serif text-lg text-harbor">{point.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-body-muted">{point.body}</p>
                  </div>
                </Reveal>
              ))}
            </ul>

            {attorney.video.id ? (
              <Reveal className="mt-12" delay={80}>
                <VideoEmbed
                  id={attorney.video.id}
                  title={attorney.video.title}
                  poster="/images/optimized/video-poster.webp"
                />
                <p className="mt-4 flex flex-wrap items-baseline gap-x-2 text-sm text-body-muted">
                  <span className="font-medium text-harbor">{attorney.video.title}</span>
                  <span>{attorney.video.caption}</span>
                </p>
              </Reveal>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
