import Link from "next/link"
import { Fragment } from "react"
import { press, routes, type PressMention } from "@/lib/site-data"

// Every outlet is set the same way: its name in the serif, in cream, at one size.
// The order they appear in the strip (the About page keeps its own order).
const stripOrder = ["The New York Times", "Time Magazine", "Narratively", "ShoutoutAtlanta", "Critter Crusades"]
const outlets = stripOrder.flatMap((name) => press.filter((item) => item.outlet === name))

const nameClass = "whitespace-nowrap font-display text-[1.25rem] font-bold text-sheet no-underline"

function OutletName({ item, focusable }: { item: PressMention; focusable: boolean }) {
  if (!item.url) return <span className={nameClass}>{item.outlet}</span>

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noreferrer"
      tabIndex={focusable ? undefined : -1}
      className={`${nameClass} hover:text-blush`}
    >
      {item.outlet}
      {focusable && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  )
}

const separator = (
  <span aria-hidden="true" className="text-sm text-red">
    ✦
  </span>
)

// Phones and tablets: the names scroll past. Drawn twice so the loop never shows a gap;
// both copies are hidden from screen readers (the sentence below reads the list once).
function Track() {
  return (
    <div aria-hidden="true" className="press-set flex items-center gap-[34px] pr-[34px]">
      {outlets.map((item) => (
        <div key={item.outlet} className="flex items-center gap-[34px]">
          <OutletName item={item} focusable={false} />
          {separator}
        </div>
      ))}
    </div>
  )
}

const outletList = outlets.map((item) => item.outlet).join(", ").replace(/, ([^,]*)$/, " and $1")

// A thin dark press bar under the hero that matches the skyline and footer.
// On wide screens (1280px+) all five names fit, so it stands still as one row instead of scrolling.
export default function PressStrip() {
  return (
    <section aria-label="Press" className="press-bar border-y border-[#3d2e28] bg-ink text-sheet">
      <div className="mx-auto flex h-[72px] max-w-content items-center gap-[22px] px-gutter max-md:px-0">
        <span className="shrink-0 text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#c9b8aa] max-md:hidden">
          As seen in
        </span>

        <div className="press-marquee relative min-w-0 flex-1 xl:hidden">
          <p className="sr-only">As seen in {outletList}.</p>
          <div className="press-track">
            <Track />
            <Track />
          </div>
        </div>

        {/* Names and stars alternate as equal flex items, so each star sits centered between two names */}
        <div className="hidden flex-1 items-center justify-between gap-4 px-6 xl:flex">
          {outlets.map((item, index) => (
            <Fragment key={item.outlet}>
              {index > 0 && separator}
              <OutletName item={item} focusable />
            </Fragment>
          ))}
        </div>

        <Link
          href={`${routes.about}#press`}
          className="shrink-0 border-b-[1.5px] border-red text-sm font-semibold no-underline max-md:hidden"
        >
          All press →
        </Link>
      </div>
    </section>
  )
}
