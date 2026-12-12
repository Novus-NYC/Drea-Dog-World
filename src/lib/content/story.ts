export type Credential = {
  kind: "Credential" | "Commendation" | "Membership"
  name: string
  label: string
  detail: string
  badge?: { src: string; alt: string }
}

export type PressMention = {
  outlet: string
  headline: string
  note: string
  url?: string
}

export const storyTimeline: { when: string; title: string; text: string }[] = [
  {
    when: "Pre-2001",
    title: "Psychology studies",
    text: "Studied psychology at Mount Vernon College in Washington, D.C. Before training dogs, she also worked as a runway model.",
  },
  {
    when: "2001",
    title: "Finding her calling",
    text: "Volunteered with canine rescue teams after 9/11 at the World Trade Center.",
  },
  {
    when: "2002",
    title: "Drea’s Dog World",
    text: "Founded her own training business in Brooklyn.",
  },
  {
    when: "2010s",
    title: "Rescue on screen",
    text: "Producer and host of dog rescue TV projects, including Brooklyn Bites Back with Drea Smith.",
  },
  {
    when: "Today",
    title: "30+ years with dogs",
    text: "Still training Brooklyn dogs and their people, one block at a time.",
  },
]

export const credentials: Credential[] = [
  {
    kind: "Credential",
    name: "AKC Canine Good Citizen Evaluator",
    label: "AKC Canine Good Citizen Evaluator",
    detail: "Certified to evaluate dogs for the CGC title.",
    badge: { src: "/images/badges/akc-cgc.png", alt: "AKC Canine Good Citizen Evaluator badge" },
  },
  {
    kind: "Membership",
    name: "APDT",
    label: "Member, Association of Professional Dog Trainers",
    detail: "Association of Professional Dog Trainers.",
    badge: { src: "/images/badges/apdt.png", alt: "Association of Professional Dog Trainers member badge" },
  },
  {
    kind: "Commendation",
    name: "ASPCA",
    label: "Commended by the ASPCA",
    detail: "Commended for stepping in to stop dog-on-dog aggression.",
  },
]

export const press: PressMention[] = [
  {
    outlet: "The New York Times",
    headline: "My Dog Was a Nightmare to Walk. These Tools and Techniques Helped.",
    note: "Wirecutter, by Ivy Elrod",
    url: "https://www.nytimes.com/wirecutter/reviews/dog-leash-training/",
  },
  {
    outlet: "Narratively",
    headline: "Bad Dog/Good Dog",
    note: "Profile and short film",
    url: "https://www.narratively.com/p/bad-doggood-dog",
  },
  {
    outlet: "ShoutoutAtlanta",
    headline: "Meet Andrea Smith, Professional Dog Trainer, Producer",
    note: "Interview, 2023",
    url: "https://shoutoutatlanta.com/meet-andrea-smith-professional-dog-trainer-producer/",
  },
  {
    outlet: "Time Magazine",
    headline: "A Brooklyn dog spa’s socialization space, designed with Andrea’s input",
    note: "Play space design",
  },
  {
    outlet: "Critter Crusades",
    headline: "Her work with canine rescue teams at the World Trade Center",
    note: "TV interview",
    url: "https://www.youtube.com/watch?v=1SKF7MFDoAs",
  },
]
