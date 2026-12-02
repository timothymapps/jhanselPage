import Head from 'next/head'
import Link from 'next/link'
import Logo from '@/components/Logo'
import { site } from '@/content/site'

export default function NotFound() {
  return (
    <>
      <Head>
        <title>{`Page not found — ${site.name}`}</title>
        <meta name="robots" content="noindex" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="on-dark relative isolate grid min-h-screen place-items-center overflow-hidden bg-harbor-950 px-6 py-20">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-1/3 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-copper-500/10 blur-[140px]" />
          <div className="bg-grain absolute inset-0 opacity-[0.035] mix-blend-overlay" />
        </div>

        <div className="w-full max-w-lg text-center">
          <Link href="/" className="inline-flex rounded-lg">
            <Logo tone="light" />
          </Link>

          <p className="eyebrow mt-12 justify-center">Error 404</p>
          <h1 className="mt-6 font-serif text-display-sm text-paper">
            This page didn&apos;t make it to closing.
          </h1>
          <p className="mt-5 leading-relaxed text-paper/60">
            The page you were looking for has moved or never existed. Head back to the homepage, or write to
            us directly and we&apos;ll point you in the right direction.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/" className="btn-primary">
              Back to homepage
            </Link>
            <a href={`mailto:${site.email}`} className="btn-ghost-dark">
              {site.email}
            </a>
          </div>
        </div>
      </main>
    </>
  )
}
