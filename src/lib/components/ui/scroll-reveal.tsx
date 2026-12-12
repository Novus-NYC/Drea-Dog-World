"use client"

import { usePathname } from "next/navigation"
import { useEffect } from "react"

const selector = "[data-reveal], [data-reveal-stagger]"

// Fades in [data-reveal] elements and the children of [data-reveal-stagger] as they scroll into view.
// Content is only hidden once this runs, so the page stays fully visible without JavaScript.
export default function ScrollReveal() {
  const pathname = usePathname()

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(selector)).filter(
      (el) => !el.classList.contains("is-revealed"),
    )

    const inView = (el: HTMLElement) => el.getBoundingClientRect().top < window.innerHeight * 0.92
    elements.filter(inView).forEach((el) => el.classList.add("is-revealed"))
    document.documentElement.classList.add("reveal-ready")

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add("is-revealed")
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: "0px 0px -4% 0px" },
    )

    elements.filter((el) => !el.classList.contains("is-revealed")).forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])

  return null
}
