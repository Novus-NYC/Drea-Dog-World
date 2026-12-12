export type IssueTip = {
  issue: string
  tip: string
}

export const services: string[] = [
  "Obedience",
  "Rehabilitation",
  "Socialization",
]

export type WayToWork = {
  name: string
  description: string
  photo: { src: string; alt: string }
}

export const waysToWork: WayToWork[] = [
  {
    name: "Private training",
    description: "Manners and leash skills, at home and on your block.",
    photo: {
      src: "/images/photos/park-bench-shepherd.jpg",
      alt: "Andrea on a park bench teaching a tan shepherd mix to sit and watch her",
    },
  },
  {
    name: "Behavioral rehab",
    description: "Reactivity, aggression, fear, and separation anxiety.",
    photo: {
      src: "/images/photos/bus-stop-orange-sweater.jpg",
      alt: "Andrea at a busy bus stop holding a small black and white dog in an orange fleece",
    },
  },
  {
    name: "Puppy Boot Camp",
    description: "Housebreaking, crate, bite inhibition, and first cues.",
    photo: {
      src: "/images/photos/street-fair-poodle-kids.jpg",
      alt: "Andrea showing two boys how to greet a red poodle at a street fair",
    },
  },
  {
    name: "Socialization",
    description: "Calm confidence around dogs and people. CGC prep too.",
    photo: {
      src: "/images/photos/park-group-great-dane.jpg",
      alt: "Andrea in a park with a Great Dane and other dogs at a group meetup",
    },
  },
]

export const fourPs: { name: string; description: string }[] = [
  { name: "Practice", description: "Short, regular sessions beat one big one." },
  { name: "Patience", description: "Every dog learns at its own speed." },
  { name: "Perseverance", description: "Keep going when it gets bumpy." },
  { name: "Praise", description: "Every lesson starts and ends with it." },
]

export const trainingMethods: string[] = [
  "Positive reinforcement",
  "Corrections that fit your dog’s age, size, and personality",
  "Boundary setting",
  "Crate training",
  "Gradual desensitization",
]

export const helpsWith: { place: string; problems: string[] }[] = [
  { place: "On walks", problems: ["Leash pulling", "Dog aggression"] },
  { place: "With people", problems: ["Human aggression", "Jumping"] },
  { place: "At home", problems: ["Separation anxiety", "Housebreaking", "Barking"] },
  { place: "Puppies", problems: ["Puppy manners"] },
]

export const issueTips: IssueTip[] = [
  { issue: "Aggression", tip: "To fight food aggression, swap one tasty treat for another." },
  { issue: "Pulling", tip: "Stop the second the leash tightens. Walk again when it goes slack." },
  { issue: "Barking", tip: "Reward the quiet, not the noise." },
  { issue: "Fear", tip: "Let your dog set the pace. Reward every small step closer." },
  { issue: "Separation anxiety", tip: "Practice short goodbyes. Leave for a minute, come back calm, and build up slowly." },
  { issue: "Jumping", tip: "Turn away and wait. Greet your dog only when all four paws are on the floor." },
]

export const trainingTypes: string[] = [
  "Private dog training",
  "Dog boarding and training",
  "Group dog training",
  "Puppy socialization classes",
]

export const trainingNeeds: string[] = [
  "Agility",
  "Behavioral (aggression, anxiety, etc.)",
  "Obedience (sit, stay, come, etc.)",
  "Protection or guarding",
  "Service dog",
  "Therapy dog",
  "Tracking or scent work",
  "Other",
]

export const dogAges: string[] = ["Adult dog (1+ years old)", "Puppy (less than 1 year old)"]
