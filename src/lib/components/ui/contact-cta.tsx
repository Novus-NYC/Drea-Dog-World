import ButtonLink from "@/lib/components/ui/button-link"
import ContactList from "@/lib/components/ui/contact-list"
import Eyebrow from "@/lib/components/ui/eyebrow"
import { business, routes } from "@/lib/site-data"

type ContactCtaProps = {
  eyebrow: string
  title: string
  accent: string
  text: string
  // Torn top edge into the section above. Turn it off when a straight edge reads better (like under the About photo strip).
  torn?: boolean
}

// The closing "get in touch" section at the end of a page.
export default function ContactCta({ eyebrow, title, accent, text, torn = true }: ContactCtaProps) {
  return (
    <section
      aria-labelledby="contact-cta-heading"
      className={`bg-paper pb-10 lg:pb-14 ${torn ? "torn-top relative -mt-[22px] pt-28 lg:pt-[120px]" : "pt-24 lg:pt-[110px]"}`}
    >
      <div data-reveal className="mx-auto grid max-w-content items-center gap-12 px-gutter lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 id="contact-cta-heading" className="text-display">
            {title} <span className="accent">{accent}</span>
          </h2>
          <p className="mb-8 mt-4 max-w-[30em] text-lead">{text}</p>
          <ButtonLink href={routes.contact}>
            Tell {business.nickname} about your dog <span aria-hidden="true">→</span>
          </ButtonLink>
        </div>

        <ContactList size="lg" />
      </div>
    </section>
  )
}
