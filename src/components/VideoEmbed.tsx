import { useState } from 'react'
import Image from 'next/image'
import { FaPlay } from 'react-icons/fa6'

type VideoEmbedProps = {
  /** YouTube video id. */
  id: string
  title: string
  /** Local poster image. Shown until the visitor presses play. */
  poster: string
}

/**
 * A click-to-load facade for the YouTube player.
 *
 * Nothing is requested from Google until the visitor actually presses play,
 * which keeps the page fast and keeps a visitor's IP out of YouTube's logs
 * for a video they never watched. The player itself is the nocookie host.
 */
export default function VideoEmbed({ id, title, poster }: VideoEmbedProps) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl bg-harbor-900 shadow-frame">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 h-full w-full"
        >
          <Image
            src={poster}
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-top transition-transform duration-700 ease-smooth group-hover:scale-[1.03]"
          />
          <span
            aria-hidden
            className="absolute inset-0 bg-harbor-950/45 transition-colors group-hover:bg-harbor-950/35"
          />
          <span
            aria-hidden
            className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-copper-500 text-white shadow-lg transition-transform duration-300 ease-smooth group-hover:scale-110"
          >
            <FaPlay className="ml-0.5 h-5 w-5" />
          </span>
          <span className="sr-only">{`Play video: ${title}`}</span>
        </button>
      )}
    </div>
  )
}
