import Link from "next/link"
import Eyebrow from "@/lib/components/ui/eyebrow"
import IssueCard from "@/lib/components/home/issue-card"
import { business, issueTips, routes, waysToWork } from "@/lib/site-data"

const tilts = [-1.2, 0.8, -0.6, 1, -0.9, 0.7]

export default function CommonIssues() {
  return (
    <section
      id="issues"
      aria-labelledby="issues-heading"
      className="relative bg-band pb-20 pt-24 lg:pb-20 lg:pt-[110px]"
    >
      <div className="mx-auto max-w-content px-gutter">
        <Eyebrow>Common issues</Eyebrow>
        <h2 id="issues-heading" className="text-heading">
          What’s your dog’s issue?
        </h2>
        <p className="mt-3 max-w-prose text-steel">Pick one. {business.nickname} has a tip.</p>

        <ul data-reveal-stagger className="mt-10 grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-8 sm:gap-y-10 lg:grid-cols-3">
          {issueTips.map((item, index) => (
            <IssueCard
              key={item.issue}
              item={item}
              dark={index % 2 === 1}
              tilt={tilts[index % tilts.length]}
            />
          ))}
        </ul>

        {/* What Drea offers, as a plain list (no cards) linking to the full section on the Contact page */}
        <div data-reveal className="mt-16 border-t-2 border-ink pt-8">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
            <h3 className="text-[1.75rem]">Ways to work with {business.nickname}</h3>
            <p className="text-small text-steel">No price list. Andrea quotes once she knows your dog.</p>
          </div>

          <ul className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {waysToWork.map((way) => (
              <li key={way.name}>
                <p className="font-display text-xl font-semibold">{way.name}</p>
                <p className="mt-1 text-small text-steel">{way.description}</p>
              </li>
            ))}
          </ul>

          <Link
            href={`${routes.contact}#ways`}
            className="mt-7 inline-block font-semibold text-red-deep underline decoration-2 underline-offset-4 hover:text-ink"
          >
            See how it works <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
