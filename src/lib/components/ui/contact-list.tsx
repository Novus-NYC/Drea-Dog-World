import { InstagramIcon, MailIcon, PhoneIcon } from "@/lib/components/icons/social-icons"
import { contactMethods, type ContactMethod } from "@/lib/site-data"

const icons = { phone: PhoneIcon, mail: MailIcon, instagram: InstagramIcon }

const sizes = {
  md: {
    list: "border-t-[1.5px] border-ink",
    item: "border-b border-line",
    value: "text-xl",
  },
  lg: {
    list: "border-t border-[color-mix(in_srgb,var(--color-ink)_25%,transparent)]",
    item: "border-b border-[color-mix(in_srgb,var(--color-ink)_15%,transparent)]",
    value: "text-[1.375rem]",
  },
}

type ContactListProps = {
  methods?: ContactMethod[]
  withIcons?: boolean
  size?: keyof typeof sizes
  label?: string
  className?: string
}

export default function ContactList({ methods = contactMethods, withIcons = false, size = "md", label, className = "" }: ContactListProps) {
  const style = sizes[size]

  return (
    <ul aria-label={label} className={`${style.list} ${className}`}>
      {methods.map(({ label: name, value, href, external, icon }) => {
        const Icon = icons[icon]

        return (
          <li key={name} className={style.item}>
            <a
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer" : undefined}
              className="group flex items-center gap-4 py-3.5 no-underline"
            >
              {withIcons && <Icon className="h-5 w-5 shrink-0 text-red" />}
              <span>
                <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-steel">{name}</span>
                <span className={`block break-all font-display font-semibold transition-colors group-hover:text-red ${style.value}`}>
                  {value}
                </span>
              </span>
              {external && <span className="sr-only">(opens in a new tab)</span>}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
