export type NavLink = {
  label: string
  href: string
  external?: boolean
}

export type ContactLink = {
  display: string
  href: string
}

export const business = {
  name: "Drea’s Dog World",
  owner: "Andrea Smith",
  nickname: "Drea",
  ownerTitle: "Obedience instructor and professional dog trainer",
  ownerRole: "Brooklyn’s dog trainer and behavioral consultant",
  tagline: "Smart love for Brooklyn dogs.",
  slogan: "Your best friend’s best friend.",
  serviceArea: "Brooklyn, NY",
  homeBase: { neighborhood: "Bedford-Stuyvesant", postalCode: "11205" },
  yearsExperience: "30+",
  foundedYear: 2002,
  mission:
    "To strengthen the partnership between people and dogs through positive, reward-based training, rehabilitation, and socialization.",
}

export const contact: {
  phone: ContactLink
  email: ContactLink
  instagram: ContactLink
  facebook: ContactLink
  yelp: ContactLink
} = {
  phone: { display: "323-906-4641", href: "tel:3239064641" },
  email: {
    display: "dreadogworld@yahoo.com",
    href: "mailto:dreadogworld@yahoo.com",
  },
  instagram: {
    display: "@dreadogworld",
    href: "https://www.instagram.com/dreadogworld/",
  },
  facebook: {
    display: "Facebook",
    href: "https://www.facebook.com/1267207203303091",
  },
  yelp: {
    display: "Yelp",
    href: "https://www.yelp.com/biz/drea-dog-world-brooklyn",
  },
}

export type ContactMethod = {
  label: string
  value: string
  href: string
  external?: boolean
  icon: "phone" | "mail" | "instagram"
}

export const contactMethods: ContactMethod[] = [
  { label: "Call or text", value: contact.phone.display, href: contact.phone.href, icon: "phone" },
  { label: "Email", value: contact.email.display, href: contact.email.href, icon: "mail" },
  { label: "Instagram", value: contact.instagram.display, href: contact.instagram.href, external: true, icon: "instagram" },
]

// The live address. Update this when the final domain is connected (used for link previews and Google info).
export const siteUrl = "https://drea-dog-world.vercel.app"

export const blogUrl = "https://dreadogworld.wordpress.com/"

export const routes = {
  home: "/",
  about: "/about",
  testimonials: "/testimonials",
  contact: "/contact",
}

export const primaryCta: NavLink = {
  label: "Book a session",
  href: routes.contact,
}

export const mainNav: NavLink[] = [
  { label: "Home", href: routes.home },
  { label: "About", href: routes.about },
  { label: "Testimonials", href: routes.testimonials },
  { label: "Contact", href: routes.contact },
]
