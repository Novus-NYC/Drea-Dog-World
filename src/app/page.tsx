import AboutPreview from "@/lib/components/home/about-preview"
import CommonIssues from "@/lib/components/home/common-issues"
import Hero from "@/lib/components/home/hero"
import PressStrip from "@/lib/components/home/press-strip"
import Reviews from "@/lib/components/home/reviews"
import Socials from "@/lib/components/home/socials"
import ContactSection from "@/lib/components/ui/contact-section"
import { business, contactMethods } from "@/lib/site-data"

export default function HomePage() {
  return (
    <>
      <Hero />
      <PressStrip />
      <CommonIssues />
      <AboutPreview />
      <Reviews />
      <Socials />
      <ContactSection
        id="contact"
        eyebrow="Contact"
        title={
          <>
            Tell {business.nickname} about <span className="whitespace-nowrap">your dog.</span>
          </>
        }
        methods={contactMethods.filter((method) => method.icon !== "instagram")}
      />
    </>
  )
}
