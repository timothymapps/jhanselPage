import type { AppProps } from 'next/app'
import { Plus_Jakarta_Sans, Newsreader } from 'next/font/google'
import '@/styles/globals.css'

const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
})

const serif = Newsreader({
  subsets: ['latin'],
  display: 'swap',
  style: ['normal', 'italic'],
  variable: '--font-serif',
})

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${sans.variable} ${serif.variable} font-sans`}>
      <Component {...pageProps} />
    </div>
  )
}
