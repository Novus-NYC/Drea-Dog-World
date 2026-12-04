import ContactForm from "@/lib/components/ui/contact-form"
import ContactList from "@/lib/components/ui/contact-list"
import Eyebrow from "@/lib/components/ui/eyebrow"
import { business, type ContactMethod } from "@/lib/site-data"

type ContactSectionProps = {
  id: string
  eyebrow: string
  // Without a title, the eyebrow doubles as a heading for screen readers only.
  title?: React.ReactNode
  torn?: boolean
  methods?: ContactMethod[]
  withIcons?: boolean
}

export default function ContactSection({ id, eyebrow, title, torn = false, methods, withIcons = false }: ContactSectionProps) {
  const headingId = `${id}-heading`
  const edge = torn ? "torn-top relative -mt-[22px] bg-paper pt-28 lg:pt-[120px]" : "pt-20 lg:pt-24"

  return (
    // overflow-x-clip stops the form card from causing sideways scroll while it slides away on send
    <section id={id} aria-labelledby={headingId} className={`overflow-x-clip pb-24 lg:pb-[110px] ${edge}`}>
      <div data-reveal className="mx-auto grid max-w-content items-start gap-12 px-gutter lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 id={headingId} className={title ? "text-heading" : "sr-only"}>
            {title ?? eyebrow}
          </h2>
          <p className={`max-w-[30em] text-lead ${title ? "mt-4" : ""}`}>
            A few quick questions, then a short note. She’ll write back with where she would start.
          </p>

          <ContactList methods={methods} withIcons={withIcons} label={`Other ways to reach ${business.nickname}`} className="mt-8" />
        </div>

        <ContactForm />
      </div>
    </section>
  )
}
