"use client"

import { useState } from "react"
import { Play } from "lucide-react"

interface ProjectVideoProps {
  title: string
  src: string
  poster: string
  aspect: "16/9" | "1/1"
}

/**
 * Shows the poster until the visitor asks for the video, so nothing heavy
 * (or loud) loads on its own. Clicking swaps in a native player and starts it.
 */
export default function ProjectVideo({ title, src, poster, aspect }: ProjectVideoProps) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className="relative overflow-hidden bg-black" style={{ aspectRatio: aspect }}>
      {playing ? (
        <video
          src={src}
          poster={poster}
          controls
          autoPlay
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-contain"
          aria-label={`${title} demo video`}
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group/play absolute inset-0 h-full w-full focus-visible:outline-none"
          aria-label={`Play the ${title} demo video`}
          data-cursor
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={poster}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover/play:scale-[1.03]"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          <span className="absolute bottom-5 left-5 flex items-center gap-3 rounded-full border border-white/20 bg-black/55 py-2 pl-2 pr-4 backdrop-blur-md transition-colors group-hover/play:border-champagne/60 group-focus-visible/play:border-champagne">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-champagne text-[#060606] transition-transform duration-300 group-hover/play:scale-110">
              <Play className="ml-0.5 h-4 w-4 fill-current" />
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-foreground">Watch demo</span>
          </span>
        </button>
      )}
    </div>
  )
}
