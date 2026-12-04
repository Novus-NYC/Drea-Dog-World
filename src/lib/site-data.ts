// ---------- Types ----------

export type NavLink = {
  label: string
  href: string
  external?: boolean
}

export type ContactLink = {
  display: string
  href: string
}

export type IssueTip = {
  issue: string
  tip: string
}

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

export type Testimonial = {
  name: string
  role?: string
  headline: string
  quote: string
  // The full review, one string per paragraph.
  story: string[]
  // The client's dog, when we have a photo of them from the review
  dog?: { name: string; photo: string; alt: string }
  // Where the review was posted, when it isn't Andrea's own site
  source?: "Yelp"
}

// ---------- Business identity ----------

export const business = {
  name: "Drea’s Dog World",
  owner: "Andrea Smith",
  nickname: "Drea",
  ownerTitle: "Obedience instructor and professional dog trainer",
  ownerRole: "Brooklyn’s dog trainer and behavioral consultant",
  tagline: "Smart love for Brooklyn dogs.",
  slogan: "Your best friend’s best friend.",
  serviceArea: "Brooklyn, NY",
  // Where Andrea is based. She trains at clients’ homes or in nearby parks.
  homeBase: { neighborhood: "Bedford-Stuyvesant", postalCode: "11205" },
  yearsExperience: "30+",
  foundedYear: 2002,
  mission:
    "To strengthen the partnership between people and dogs through positive, reward-based training, rehabilitation, and socialization.",
}

// ---------- Contact ----------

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

// ---------- Navigation ----------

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

// ---------- Services and approach ----------

export const services: string[] = [
  "Obedience",
  "Rehabilitation",
  "Socialization",
]

// Contact page: the ways Andrea works with a dog (no fixed prices, she quotes after meeting the dog).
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

export const specialties: string[] = [
  "Stressed dogs",
  "Fearful dogs",
  "Reactive dogs",
  "Rescues",
  "Bully breeds",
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

// ---------- Background, credentials, and press ----------

export const storyTimeline: { when: string; title: string; text: string }[] = [
  {
    when: "Then",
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
    when: "Since",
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

// ---------- Testimonials ----------

export const testimonials: Testimonial[] = [
  {
    name: "Liz Maccie",
    role: "Tess and Emma’s mom",
    headline: "My dogs live with me now, not the other way around",
    quote: "She has single-handedly changed my life and the lives of my dogs in less than one month!",
    story: [
      "I own two dogs; a cockapoo (Tess) who is two years old and a yorkie terrier (Emma) who is eight months old. I contacted Andrea because of a severe potty training problem I was having with Emma. She was ruining my furniture, floors, and my level of patience! I was frustrated and upset all the time because I couldn’t figure out what I was doing wrong. More out of desperation, not figuring anything would ever work, I called Andrea.",
      "Andrea made arrangements to come to my home and get started. I had no idea of just how much I really needed her help! In a matter of one day, she put me and my two dogs on a very specific schedule which eliminated the potty problem almost immediately. She taught me how to be the “alpha” and how to live in my home with my dogs rather than my dogs allowing me to live in their home! She implemented crate training which so greatly reduced my dogs’ anxiety levels that I can now have friends over and my dogs are very peaceful rather than agitated.",
      "Andrea also worked with me concerning walking on the leash, commands, proper eating, socialization, and separation. She has single-handedly changed my life and the lives of my dogs in less than one month! Andrea is professional, courteous, skilled, kind, generous, and good humored. She was such a pleasure to work with. I only hope to keep her in my life as a friend now. I greatly appreciate her giving me my life back!",
    ],
  },
  {
    name: "Erin Fox",
    role: "Two rescues",
    headline: "I watched my dogs become well trained companions",
    quote:
      "Within a few sessions with Andrea, she was back at the park playing, greeting other dogs and avoiding trouble rather than running toward it.",
    story: [
      "Before I started working with Andrea, my dogs were undisciplined, skittish, dog-aggressive, unpredictable and very difficult to walk. My smaller dog would lunge at people on the street, and my larger dog would try to attack every dog she saw. They would both pull me around the neighborhood, and it took all of my strength to control them, and prevent being pulled over by sudden lunges at squirrels, people and into the street. If I didn’t let them sleep in bed with me, they would urinate in the house. In short, the animals that were adopted for companionship ended up running my life. I loved them, but I was fed up.",
      "Andrea’s training style is to build the dog’s confidence by giving them strong boundaries, and desensitizing them to their fears by gradually introducing them to situations that cause them to act out, until they are confident enough in those situations to behave. My larger dog had not been to a dog park in 5 years because of her aggressive behavior. Within a few sessions with Andrea, she was back at the park playing, greeting other dogs and avoiding trouble rather than running toward it. Her world was opened up.",
      "My smaller dog was skittish in public and would get nasty when people would try to pet him, and he would threaten to bite people on the street. Andrea kept introducing him to hectic public situations, and made him sit in the midst of the “threats” until he relaxed. I learned techniques for setting boundaries for my dogs and they started walking nicely on the leash, and with crate training they stopped urinating in the house. My smaller dog was eventually adopted into a family of five, and is no longer threatened by new people trying to pet him.",
      "Before working with Andrea, I worked with another trainer who would yell at and hit the dogs. They became very stressed when working with her. The discipline techniques a trainer uses should be comfortable for the owner to use as well. I did not want to have to scream and hit my dogs to maintain discipline. Andrea uses leash and water bottle based techniques that are calmer and not stressful to the dogs, but are just as effective. Within a short time, I watched my dogs become well-behaved companions, rather than royal pains in the asses.",
    ],
  },
  {
    name: "Stephanie Benson, M.A.",
    role: "Pete’s mom",
    headline: "A professional you want to work with",
    quote: "Andrea is one of the most talented and passionate professionals I have had the pleasure of working with.",
    story: [
      "…I have known Andrea as both a client and a friend for seven years. I had met Andrea in 2005 when I got my newly rescued dog, Pete. As an expert trainer and consultant for dogs and their owners, Andrea is one of the most talented and passionate professionals I have had the pleasure of working with. She is caring beyond limits and truly cares for her clients and their owners.",
      "In addition to being truly amazing with dogs, Andrea was such a caring, cool person that all of her clients want to also be her friend. I was no exception. Seven years later, I can say that I truly cherish our relationship as both friends and client/professional.",
      "Andrea is an honest, passionate, dedicated professional…",
    ],
  },
  {
    name: "Jobanny Estrella-Elmonis",
    role: "Pit bull family",
    headline: "A calm trainer with great results",
    quote: "She has this super calm aura that has helped so much with the dogs we have adopted.",
    story: [
      "Andrea is an OUTSTANDING trainer! She has this super calm aura that has helped so much with the dogs we have adopted. Going from a miniature pinscher to american pitbull terriers is a big change and what we would let our small dog get away with is just not possible or safe to allow our new dogs to do. She has taught us very kind and simple ways to have well behaved dogs at home and in public. I feel good applying the techniques she has taught us, I could not imagine being harsh to my dogs just because they are of a large and powerful breed. When we considered adopting anotherdog that hadn’t been socialized and was what seemed to be very aggressive, Andrea was there to help guide us through introducing the dogs, making sure that it was safe for both, and what to do upon bringing the new dog home in order to successfully integrate him into our family. It has been a pleasure to work with her and we continue to have her help us with their training so that in time the dogs will be able to be certified therapy dogs.",
    ],
  },
  {
    name: "Nicholas Phillips",
    role: "Busy’s dad",
    headline: "Busy the barker",
    quote:
      "The barking problem which persisted before we contacted her has been significantly reduced through her patience and attention to our dog.",
    story: [
      "Andrea Smith did a fantastic job with our dog, Busy. She worked very closely and diligently with her to improve her self-esteem, demeanor and overall behavior. The barking problem which persisted before we contacted her has been significantly reduced through her patience and attention to our dog. She also worked closely with us to design a plan specific to Busy and her particular areas of concern, and she kept us informed as to what her system was and how she was going about implementing it.",
      "I would definitely recommend her!",
    ],
  },
  {
    name: "Rebecca Gillaspie",
    headline: "Socializing can be simple",
    quote: "She taught me some simple strategies on how to deal with my dog greeting guests. It was simple and it worked.",
    story: [
      "(Andrea Smith is) a behaviorist who I recommend. She taught me some simple strategies on how to deal with my dog greeting guests. It was simple and it worked. I was to put the dog on a leash 15 minutes before guests came over. Then I instructed my guests to ignore him for 15 minutes when they got there. After that usually the dog was calm and I could let him off leash and he’d be sweet. Keeping him close to me on leash while guest where they showed him I was in charge, I was safe, and that he didn’t need to protect me.",
    ],
  },
  {
    name: "Molly Wootton",
    role: "Molly’s Mutts & Meows",
    headline: "Our ‘go-to’ trainer",
    quote: "She is outstanding, reliable and very good at her job.",
    story: [
      "She is the primary consultant I use for all of my dog adoptions at Molly’s Mutts & Meows, my non-profit animal rescue organization based in Los Angeles. She is outstanding, reliable and very good at her job. I feel lucky to have found someone like Andrea to work with on a regular basis.",
    ],
  },
  {
    name: "Cassandra A.",
    headline: "A real southern hound, finally at home",
    quote: "now barks with enthusiasm to go outside and wags his upright tail like a helicopter",
    source: "Yelp",
    dog: {
      name: "Otis",
      photo: "/images/reviews/otis.jpg",
      alt: "Otis, a black and white rescue mix, lying happily on a wooden floor",
    },
    story: [
      "Drea is a FANTASTIC dog trainer and person and we truly don't know where we'd be without her!",
      "We rescued our dog Otis in September 2019 from hurricane Dorian. He's a 2 year old American Staffie/Basset Hound/Chow/Terrier mix from Florida--a sweet, cuddly, goofy, hunk. Otis was SO ready to be loved and properly cared for, but as he settled into his new home it became clear he had never been socialized, showed physical and emotional signs of severe abuse, and had major anxiety/fear of strangers. We felt in over our heads, and worried Otis might harm someone out of fear (no fault of his own) but felt committed to giving Otis every chance we could to thrive.",
      "We found Drea on Yelp and were drawn to her experience with rescue dogs in particular. We contacted her right away and had an appointment set up within days. Drea came to our apartment to meet us and Otis and it instantly felt like the stars had aligned. She had total confidence upon meeting him-- no fear, and a great openness and connection with him and us. The first thing she said when she met Otis was \"ok, you guys got yourself a real southern hound!\" We knew we had found the right person.",
      "Drea observed right from the start that Otis is a pack dog and how important it was going to be for us to grow his pack and take steps to build both his and our confidence. Drea's training method focuses on the role that both owner and pet play and how those roles need to be established and reinforced through commitment, repetition, and positive motivation as the key drivers of success. Over the last 10 months we've learned how to use our voices, bodies and body language to do everything from solidifying Otis' basic obedience skills to being able to take Otis and ourselves out of our comfort zones and introduce new people, places and experiences into our lives.",
      "The results are tangible--a traumatized rescue who used to cower and tuck his tail between his legs on walks now barks with enthusiasm to go outside and wags his upright tail like a helicopter. Otis' behavior with, and fear of strangers is also noticeably different. His default reaction used to be aggression, but he's learned to control those urges, be calm and put his trust in us that all is okay.",
      "While we and Otis still have work ahead of us, the tools Drea has and continues to give us have provided invaluable confidence, patience, and a keen understanding of what it means, and what's needed to own and love a rescue pup. We couldn't love our Otis more and we are so grateful to Drea and know she will be a part of our pack for the long haul.",
    ],
  },
  {
    name: "Jean B.",
    headline: "The dog I knew he could be",
    quote: "Within 2 weeks I had a completely different dog",
    source: "Yelp",
    dog: {
      name: "Max",
      photo: "/images/reviews/max.jpg",
      alt: "Max, a white mixed breed dog in a black harness, smiling up at the camera on the sidewalk",
    },
    story: [
      "I can't say enough great things about Drea, both as a person and as a professional dog trainer.",
      "I adopted my dog, Max, earlier this year - he was a cute and friendly little guy and I knew immediately that he was the right dog for me. Max was described as a high-energy but friendly dog by the shelter. He was high-energy for sure, but one by one, the other problems started to come out. Hyperactivity, separation anxiety, chewing, barking, biting - you name it, Max was doing it! I found I was quickly in over my head with this dog.",
      "Drea was recommended to me without hesitation by both my vet and one of my girlfriend's good friends. That she was immediately mentioned by two unrelated people said a lot to me about her reputation. Though she is a busy and well-known trainer in the Bed-Stuy area, she listened carefully when I called her and found time to meet with me right away.",
      "Drea's \"intake\" is thorough. My GF joined us so that we could take turns demonstrating how we handled Max and describing his history, steps we'd taken with him and what we hoped to accomplish. The advice came right away, in the form of adjustments to his daily schedule and some exercises we would complete as \"homework\" before the next session. Drea worked with the both of us to make sure we understood both the how and the why, and to make sure we could properly execute the commands to improve consistency for Max.",
      "The advice was simple but had a huge impact on Max's wellbeing. Drea sought to teach him that indoors is a place of relaxation and self-control, and following our instructions led to safety, fun and rewards. Within 2 weeks I had a completely different dog - the sassy, goofy, yet sweet and loving companion I knew Max could be.",
      "Drea's methods were positive, with rewards tailored to the dog's individual preferences (treats, toys, or whatever they like best). Communicating with a dog is a physical skill, and she teaches you how to use your voice, hands, expressions and body language to help the dog understand you. She was always available via text whenever we had questions or needed some help.",
      "In the end, I got 2 great things from Drea - the perfectly-behaved Max I had dreamed of, and the great sense of confidence that I know how to fix anything that might come up with him. The only other thing I wish for is that I had hired her sooner!",
      "I recommend Drea to anyone looking to solve behavior or obedience issues in their dog, and to anyone looking to get their first dog or puppy and wanting to start on the right foot. You can't go wrong with her!",
    ],
  },
  {
    name: "Nicole J.",
    headline: "Starting a new puppy off right",
    quote: "Drea was very informative and will help with training from start to finish.",
    source: "Yelp",
    dog: {
      name: "Nori",
      photo: "/images/reviews/nori.jpg",
      alt: "Nori, a fluffy cream puppy in a lavender sweater, sitting on a rug",
    },
    story: [
      "I found Drea Dog World from a group on FB, she came highly recommended. I have a brand new puppy and wanted to start the training process from the start. Drea was very informative and will help with training from start to finish. She helps with commands, house training, puppy manners and the whole process. We did leash training as well as introduction into dog parks. I would recommend Drea to anyone looking to train a new pup or a older pup. It's hard work and having someone to help and assist with the process goes along way.",
    ],
  },
]

export type TestimonialWithDog = Testimonial & { dog: NonNullable<Testimonial["dog"]> }

export function pickTestimonials(names: string[]): Testimonial[] {
  return names.flatMap((name) => testimonials.filter((t) => t.name === name))
}

export function hasDog(testimonial: Testimonial): testimonial is TestimonialWithDog {
  return Boolean(testimonial.dog)
}

// ---------- Socials ----------

export type InstagramPost = {
  image: string
  alt: string
  href: string
}

export const instagramPosts: InstagramPost[] = [
  {
    image: "/images/instagram/rainy-sidewalk.jpg",
    alt: "A puppy and a Rottweiler on a rainy Brooklyn sidewalk",
    href: "https://www.instagram.com/p/Dfiky9SRmA_/",
  },
  {
    image: "/images/instagram/backyard-training.jpg",
    alt: "Andrea training a puppy and a Rottweiler in a backyard",
    href: "https://www.instagram.com/p/DfFTZQARuCc/",
  },
  {
    image: "/images/instagram/sidewalk-pit-bull.jpg",
    alt: "Andrea sitting on a Brooklyn sidewalk with a pit bull",
    href: "https://www.instagram.com/p/DfE5MuOx9og/",
  },
  {
    image: "/images/instagram/pond-walk.jpg",
    alt: "Andrea walking a puppy beside a pond full of geese",
    href: "https://www.instagram.com/p/DdNJJ5ARlri/",
  },
  {
    image: "/images/instagram/rescue-dog.jpg",
    alt: "A search and rescue dog carried on a rope line at Ground Zero",
    href: "https://www.instagram.com/p/DdHl7YTyWMy/",
  },
  {
    image: "/images/instagram/brick-wall-poodle.jpg",
    alt: "Andrea holding a curly poodle mix against a brick wall",
    href: "https://www.instagram.com/p/DbdYcJmxRvG/",
  },
]

// ---------- Video ----------

export type Video = {
  title: string
  provider: "vimeo" | "youtube"
  videoId: string
  duration: string
  thumbnail: string
}

export const heroVideo: Video = {
  title: "Bad Dog/Good Dog",
  provider: "vimeo",
  videoId: "82690809",
  duration: "4:19",
  thumbnail: "/images/photos/apartment.jpg",
}

export const watchVideos: Video[] = [
  {
    title: "Brooklyn Bites Back with Drea Smith",
    provider: "vimeo",
    videoId: "180978314",
    duration: "6:37",
    thumbnail: "/images/videos/brooklyn-bites-back-title-card.jpg",
  },
  {
    title: "Andrea Meets a Wolf Hybrid",
    provider: "vimeo",
    videoId: "68337365",
    duration: "3:02",
    thumbnail: "/images/videos/wolf-hybrid.jpg",
  },
  {
    title: "Critter Crusades presents Dog Trainer Andrea Smith",
    provider: "youtube",
    videoId: "1SKF7MFDoAs",
    duration: "27:18",
    thumbnail: "/images/videos/critter-crusades.jpg",
  },
  heroVideo,
]
