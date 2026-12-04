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
