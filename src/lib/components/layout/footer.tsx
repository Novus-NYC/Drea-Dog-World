import Image from "next/image"
import Link from "next/link"
import BadgeLogo from "@/lib/components/ui/badge-logo"
import { FacebookIcon, InstagramIcon, YelpIcon } from "@/lib/components/icons/social-icons"
import ButtonLink from "@/lib/components/ui/button-link"
import { blogUrl, business, contact, mainNav, primaryCta, routes } from "@/lib/site-data"

const linkClass = "inline-block py-1 no-underline hover:text-white hover:underline"

// The old blog only lives in the footer now, since its posts are from 2010.
const footerPages = [...mainNav, { label: "Blog archive", href: blogUrl, external: true }]

const socialLinks = [
  { label: "Instagram", href: contact.instagram.href, Icon: InstagramIcon },
  { label: "Facebook", href: contact.facebook.href, Icon: FacebookIcon },
  { label: "Yelp", href: contact.yelp.href, Icon: YelpIcon },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink text-white/85 [&_:focus-visible]:outline-blush">
      <div aria-hidden="true" className="footer-sky relative h-[clamp(110px,14vw,360px)]">
        <Image src="/images/illustrations/skyline.svg" alt="" fill unoptimized className="object-cover object-bottom" />
      </div>

      <div className="mx-auto max-w-content px-gutter pb-9 pt-9">
        <div className="grid gap-8 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link
              href={routes.home}
              className="inline-flex items-center gap-3 font-display text-[1.625rem] font-semibold text-white no-underline"
            >
              <BadgeLogo className="h-[52px] w-[52px] shrink-0" />
              {business.name}
            </Link>
            <p className="mt-4 max-w-prose">
              {business.owner}, {business.ownerTitle.toLowerCase()}. Serving
              Brooklyn’s pups for over 30 years.
            </p>
            <p className="mt-2 max-w-prose">
              Based in {business.homeBase.neighborhood}. Sessions at your home or a nearby park.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {socialLinks.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-white/5 px-3.5 py-2.5 font-semibold text-white no-underline transition-colors hover:bg-white hover:text-ink"
                  >
                    <Icon className="h-5 w-5" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-2 text-xl text-white">Pages</h2>
            <ul>
              {footerPages.map((link) => (
                <li key={link.label}>
                  {link.external ? (
                    <a href={link.href} target="_blank" rel="noreferrer" className={linkClass}>
                      {link.label} <span aria-hidden="true">↗</span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ) : (
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-2 text-xl text-white">Reach her</h2>
            <ul>
              <li>
                <a href={contact.phone.href} className={linkClass}>
                  {contact.phone.display}
                </a>
              </li>
              <li>
                <a href={contact.email.href} className={`${linkClass} break-all`}>
                  {contact.email.display}
                </a>
              </li>
              <li>
                <a href={contact.instagram.href} target="_blank" rel="noreferrer" className={linkClass}>
                  {contact.instagram.display}
                </a>
              </li>
            </ul>
            <ButtonLink href={primaryCta.href} className="mt-5">
              {primaryCta.label}
            </ButtonLink>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-between gap-2 border-t border-white/15 pt-4 text-sm">
          <span>
            © {year} {business.name}
          </span>
          <a
            href="https://novusnyc.org"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white hover:underline"
          >
            Made by Novus
          </a>
        </div>
      </div>
    </footer>
  )
}
