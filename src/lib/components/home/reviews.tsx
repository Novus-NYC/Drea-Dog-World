import Image from "next/image"
import PawIcon from "@/lib/components/icons/paw-icon"
import ButtonLink from "@/lib/components/ui/button-link"
import Eyebrow from "@/lib/components/ui/eyebrow"
import { routes, testimonials } from "@/lib/site-data"

// The three Yelp reviews that came with photos of the dog. The Testimonials page has every review in full.
const featured = ["Cassandra A.", "Jean B.", "Nicole J."]

// Outlined box with a solid offset shadow; the dog's round portrait gets the same treatment so they match.
const boxClass = "rounded-frame border-[1.5px] border-ink bg-sheet shadow-[6px_6px_0_var(--color-ink)]"

function Stars() {
  return (
    <p className="flex gap-1 text-red" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4 fill-current">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8L10 14.9l-5.3 2.7 1-5.8L1.5 7.7l5.9-.9z" />
        </svg>
      ))}
    </p>
  )
}

export default function Reviews() {
  const reviews = featured.flatMap((name) => testimonials.filter((t) => t.name === name && t.dog))

  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="bg-paper py-24 lg:py-[110px]">
      <div className="mx-auto max-w-content px-gutter">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Kind words</Eyebrow>
            <h2 id="reviews-heading" className="text-heading">
              What clients say.
            </h2>
          </div>
          <ButtonLink href={routes.testimonials} variant="secondary">
            Read all the reviews
          </ButtonLink>
        </div>

        <ul data-reveal-stagger className="mt-24 grid gap-20 md:grid-cols-3 md:gap-8 lg:gap-10">
          {reviews.map((review) => {
            const dog = review.dog!
            // A quote taken from mid-sentence gets a leading ellipsis
            const opening = /^[a-z]/.test(review.quote) ? "…" : ""

            return (
              <li key={review.name} className="flex">
                <figure className={`relative flex w-full flex-col px-7 pb-6 pt-12 ${boxClass}`}>
                  <span className="absolute -top-14 right-6 h-[112px] w-[112px] overflow-hidden rounded-full border-[1.5px] border-ink bg-band shadow-[4px_4px_0_var(--color-ink)]">
                    <Image src={dog.photo} alt={dog.alt} fill sizes="112px" className="object-cover" />
                  </span>

                  <Stars />

                  <blockquote className="mb-6 mt-5 font-display text-[1.375rem] font-semibold leading-snug">
                    <p>
                      <span className="text-red">“</span>
                      {opening}
                      {review.quote}
                      <span className="text-red">”</span>
                    </p>
                  </blockquote>

                  <figcaption className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-dashed border-line pt-4">
                    <span className="flex items-center gap-2.5">
                      <PawIcon className="w-5 shrink-0 text-red" />
                      <span className="font-display text-lg font-semibold">{review.name}</span>
                    </span>
                    <span className="text-small text-steel">
                      with {dog.name}
                      {review.source && ` · ${review.source}`}
                    </span>
                  </figcaption>
                </figure>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
