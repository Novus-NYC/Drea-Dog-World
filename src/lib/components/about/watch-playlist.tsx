"use client"

import { useState } from "react"
import Eyebrow from "@/lib/components/ui/eyebrow"
import VideoPlayer from "@/lib/components/ui/video-player"
import type { Video } from "@/lib/site-data"

type WatchPlaylistProps = {
  videos: Video[]
}

const knob =
  "relative block h-7 w-7 cursor-pointer rounded-full bg-[radial-gradient(circle_at_40%_35%,#f1e2cf,#b99b7d)] shadow-[0_2px_0_#2a1a14] transition-transform duration-300 after:absolute after:left-1/2 after:top-1 after:h-2.5 after:w-0.5 after:-translate-x-1/2 after:rounded after:bg-[#2a1a14] after:content-[''] hover:brightness-110 motion-reduce:transition-none sm:h-8 sm:w-8"

export default function WatchPlaylist({ videos }: WatchPlaylistProps) {
  const [current, setCurrent] = useState(0)
  const [turns, setTurns] = useState({ next: 0, previous: 0 })
  const video = videos[current]

  function changeChannel(step: 1 | -1) {
    setCurrent((index) => (index + step + videos.length) % videos.length)
    setTurns((t) => (step === 1 ? { ...t, next: t.next + 1 } : { ...t, previous: t.previous + 1 }))
  }

  return (
    <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
      <div className="relative rounded-[28px] bg-[linear-gradient(#7a4a36,#5c3526)] p-2.5 pr-12 shadow-[0_24px_50px_rgba(43,35,33,0.25),inset_0_2px_0_rgba(255,255,255,0.15)] after:absolute after:inset-x-[24%] after:-bottom-3 after:h-3 after:rounded-b-lg after:bg-[#3f241a] after:content-[''] sm:p-3.5 sm:pr-16">
        <div className="rounded-[20px] bg-black p-1.5 shadow-[inset_0_0_0_4px_#2a1a14]">
          <VideoPlayer key={video.videoId} video={video} frameClassName="overflow-hidden rounded-2xl" />
        </div>

        <div className="absolute right-2.5 top-6 grid justify-items-center gap-3.5 sm:right-4 sm:top-8 sm:gap-4">
          <button
            type="button"
            aria-label="Next channel"
            title="Next channel"
            onClick={() => changeChannel(1)}
            className={knob}
            style={{ transform: `rotate(${turns.next * 60}deg)` }}
          />
          <button
            type="button"
            aria-label="Previous channel"
            title="Previous channel"
            onClick={() => changeChannel(-1)}
            className={knob}
            style={{ transform: `rotate(${turns.previous * -60}deg)` }}
          />
          <span aria-hidden="true" className="mt-2 grid gap-1.5">
            <span className="block h-0.5 w-6 rounded bg-[#2a1a14]" />
            <span className="block h-0.5 w-6 rounded bg-[#2a1a14]" />
            <span className="block h-0.5 w-6 rounded bg-[#2a1a14]" />
          </span>
        </div>
      </div>

      <div>
        <Eyebrow onDark>Now playing</Eyebrow>
        <h3 aria-live="polite" className="text-title">
          {video.title}
        </h3>
        <p className="mt-1 text-small text-blush">{video.duration}</p>

        <ul aria-label="Choose a channel" className="mt-6 grid gap-2.5">
          {videos.map((item, index) => {
            const selected = index === current

            return (
              <li key={item.videoId}>
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setCurrent(index)}
                  className={`flex w-full items-center gap-3.5 rounded-xl border-2 bg-sheet px-3.5 py-2.5 text-left text-ink font-semibold leading-snug transition-colors ${
                    selected ? "border-red" : "border-line hover:border-steel"
                  }`}
                >
                  <span
                    className={`shrink-0 rounded-md px-2 py-1 text-xs font-bold tracking-[0.1em] text-white ${
                      selected ? "bg-red" : "bg-ink"
                    }`}
                  >
                    CH {index + 1}
                  </span>
                  {item.title}
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
