import Head from 'next/head'
import type { InferGetStaticPropsType } from 'next'
import Attorney from '@/components/Attorney'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Process from '@/components/Process'
import Services from '@/components/Services'
import { services } from '@/content/services'
import { site } from '@/content/site'

export default function Home({ year, structuredData }: InferGetStaticPropsType<typeof getStaticProps>) {
  const title = `${site.name} — ${site.tagline}`

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={site.description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={site.url} />

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={site.name} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={site.description} />
        <meta property="og:url" content={site.url} />
        <meta property="og:image" content={`${site.url}/og.jpg`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:locale:alternate" content="es_PR" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={site.description} />
        <meta name="twitter:image" content={`${site.url}/og.jpg`} />

        <script
          type="application/ld+json"
          // Structured data is built at compile time from the content files.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-5 focus:top-5 focus:z-[60] focus:rounded-full focus:bg-harbor focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-paper"
      >
        Skip to content
      </a>

      <Header />

      <main id="main">
        <Hero />
        <Services />
        <Attorney />
        <Process />
        <Contact />
      </main>

      <Footer year={year} />
    </>
  )
}

export async function getStaticProps() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: site.name,
    legalName: site.legalName,
    description: site.description,
    url: site.url,
    image: `${site.url}/og.jpg`,
    email: site.email,
    ...(site.phone ? { telephone: site.phone } : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.line1,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    areaServed: { '@type': 'AdministrativeArea', name: 'Puerto Rico' },
    availableLanguage: ['en', 'es'],
    hasMap: site.address.mapUrl,
    sameAs: Object.values(site.social).filter(Boolean),
    knowsAbout: services.map((service) => service.title),
  }

  return {
    props: {
      year: new Date().getFullYear(),
      structuredData,
    },
  }
}
