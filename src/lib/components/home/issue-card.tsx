"use client"

import { useState } from "react"
import PawIcon from "@/lib/components/icons/paw-icon"
import type { IssueTip } from "@/lib/site-data"

type IssueCardProps = {
  item: IssueTip
  dark?: boolean
  tilt: number
}

// Two cards sit side by side on phones, so padding and text step down below the sm breakpoint.
const face = "absolute inset-0 grid content-center rounded-card p-4 [backface-visibility:hidden] sm:p-5"

export default function IssueCard({ item, dark = false, tilt }: IssueCardProps) {
  const [flipped, setFlipped] = useState(false)

  return (
    <li style={{ rotate: `${tilt}deg` }} className="[perspective:800px]">
      <button
        type="button"
        aria-pressed={flipped}
        onClick={() => setFlipped(!flipped)}
        className="group block h-[190px] w-full rounded-card text-left"
      >
        <span
          className={`relative block h-full transition-transform duration-500 [transform-style:preserve-3d] ${
            flipped ? "[transform:rotateY(180deg)]" : "group-hover:-translate-y-1"
          }`}
        >
          <span
            aria-hidden={flipped}
            className={`${face} pb-11 shadow-soft ${dark ? "bg-deep text-white" : "border-2 border-line bg-sheet text-ink"}`}
          >
            <span className={`accent text-sm sm:text-base ${dark ? "text-blush" : "text-blue"}`}>Issue:</span>
            <span className="mt-1 font-display text-[1.375rem] font-semibold italic leading-[1.1] sm:text-[clamp(1.75rem,2.5vw,2.125rem)]">
              {item.issue}
            </span>
            <span className="absolute inset-x-4 bottom-3 flex items-center justify-between text-[0.6875rem] font-semibold uppercase tracking-[0.12em] sm:inset-x-5 sm:text-[0.8125rem]">
              <span className="opacity-75">Tip inside</span>
              <PawIcon className="w-6 text-red sm:w-7" />
            </span>
          </span>

          <span
            aria-hidden={!flipped}
            className={`${face} bg-red text-sheet shadow-lift [transform:rotateY(180deg)]`}
          >
            <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] sm:text-[0.8125rem]">{item.issue} · Drea’s tip</span>
            <span className="mt-1.5 font-display text-[0.9375rem] leading-snug sm:mt-2 sm:text-[1.1875rem]">{item.tip}</span>
          </span>
        </span>
      </button>

      <span aria-live="polite" className="sr-only">
        {flipped ? `Drea’s tip for ${item.issue}: ${item.tip}` : ""}
      </span>
    </li>
  )
}
