/**
 * Founder and partner profiles.
 *
 * Copy is transcribed from the writeups supplied in `assets/management/`
 * (`about-founder.md`, `about-partner.md`) with light typographic normalisation
 * only — no names, dates, milestones or claims were added. The partner's name
 * is taken from the supplied portrait filename and matches `siteConfig.payment`.
 * See docs/CONTENT_AND_ASSETS.md §1.2.
 */
import { IMAGES } from './images'

export type Founder = {
  id: string
  name: string
  role: string
  image: string
  imageWidth: number
  imageHeight: number
  alt: string
  bio: string[]
  stats?: { value: string; label: string }[]
}

export const FOUNDERS: Founder[] = [
  {
    id: 'melvis-sakwe',
    name: 'Melvis Yome Orenge Sakwe',
    role: 'Founder',
    image: IMAGES.founders.melvis,
    imageWidth: 900,
    imageHeight: 1125,
    alt: 'Portrait of Melvis Yome Orenge Sakwe, founder of S & N Fragrance World',
    bio: [
      'My name is Melvis Yome Orenge Sakwe, an LL.M graduate from the University of Buea, proudly born and raised in the South-West Region of Cameroon and currently based in Buea.',
      'I am the founder of S & N Fragrance World, a brand born on 12 December 2025, out of passion, determination and a vision that goes beyond simply selling perfumes.',
      'My decision to venture into the perfume business was inspired by my love for authentic oil fragrances and, more importantly, my desire to build something meaningful that would stand as a legacy for my children. I wanted to create more than a business; I wanted to build a name, a brand and an inheritance founded on hard work, honesty and perseverance.',
      'Since our establishment, our journey has been one of growth, learning and resilience. In just one year, we have proudly sold over 5,000 ml of perfume oils and served more than 300 clients, with our business continuing to grow.',
      "However, the journey has not been without challenges. One of our biggest obstacles has been earning customers' trust in a market where many people have previously fallen victim to fraudulent perfume vendors. Understandably, some potential customers have found it difficult to trust a new brand, even when dealing with genuine products and honest intentions.",
      'But rather than allowing this challenge to discourage us, we have remained committed to proving ourselves through authenticity, consistency, transparency and customer satisfaction. We understand that trust is not demanded; it is earned, one customer and one transaction at a time.',
      'At S & N Fragrance World, our mission is simple: to make authentic, quality perfume oils accessible while building lasting relationships with everyone who chooses us.',
      'Today, we are proud of how far we have come, grateful to every customer who has believed in us, and excited about the journey ahead.',
      'We are not just selling fragrances; we are building a legacy, one bottle at a time.',
    ],
    stats: [
      { value: '12 Dec 2025', label: 'Brand founded' },
      { value: 'Over 5,000 ml', label: 'Perfume oils sold' },
      { value: 'More than 300', label: 'Clients served' },
    ],
  },
  {
    id: 'yannick-bebongnchu',
    name: 'Bebongnchu Yannick Nkwetta',
    role: 'Business & Finance Partner',
    image: IMAGES.founders.yannick,
    imageWidth: 800,
    imageHeight: 1000,
    alt: 'Portrait of Bebongnchu Yannick Nkwetta, Business & Finance Partner at S & N Fragrance World',
    bio: [
      "I'm one of the partners behind S & N Fragrance World, a business built on a shared passion for fragrances and a commitment to making quality scents accessible to more people.",
      "My role focuses primarily on the business's financial management, planning, and overall growth. I believe that building a successful business goes beyond simply selling a product. It requires discipline, transparency, thoughtful decisions, consistency, and, most importantly, understanding and earning the trust of customers.",
      'As we grow, my goal is to help build S & N Fragrance World into a reliable fragrance destination where customers can confidently discover scents they love, enjoy a smooth shopping experience, and receive the care and attention they deserve.',
      'For me, this journey is about more than business. It is about building something meaningful, creating value, and growing a brand that customers can trust.',
      'Thank you for being part of our journey.',
    ],
  },
]
