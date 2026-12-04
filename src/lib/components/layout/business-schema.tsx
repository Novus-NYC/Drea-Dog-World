import { business, contact, siteUrl, trainingTypes } from "@/lib/site-data"

// Reviews are omitted on purpose: Google ignores ratings a business publishes about itself.
export default function BusinessSchema() {
  const phoneDigits = contact.phone.href.replace("tel:", "")

  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: business.name,
    description: business.mission,
    url: siteUrl,
    image: `${siteUrl}/images/illustrations/share-card.png`,
    telephone: `+1-${phoneDigits.slice(0, 3)}-${phoneDigits.slice(3, 6)}-${phoneDigits.slice(6)}`,
    email: contact.email.display,
    founder: { "@type": "Person", name: business.owner },
    foundingDate: String(business.foundedYear),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Brooklyn",
      addressRegion: "NY",
      postalCode: business.homeBase.postalCode,
      addressCountry: "US",
    },
    areaServed: { "@type": "City", name: "Brooklyn" },
    sameAs: [contact.instagram.href, contact.facebook.href, contact.yelp.href],
    makesOffer: trainingTypes.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
  }

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}
