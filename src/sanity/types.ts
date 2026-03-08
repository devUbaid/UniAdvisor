// TypeScript types for Sanity data

export interface SiteSettings {
  _id: string
  siteName: string
  logo?: any
  contactInfo: {
    phone: string
    email: string
    address: string
  }
  officeHours: {
    weekdays: string
    saturday: string
  }
  socialMedia: {
    facebook?: string
    twitter?: string
    linkedin?: string
    instagram?: string
  }
}

export interface HeroSlide {
  _id: string
  order: number
  badgeIcon: string
  badgeText: string
  title: string
  highlightText: string
  description: string
  primaryButton: {
    text: string
    link: string
  }
  secondaryButton: {
    text: string
    link: string
  }
  stats: Array<{
    value: string
    label: string
  }>
  image?: any
}

export interface Service {
  _id: string
  title: string
  slug: {
    current: string
  }
  icon: string
  description: string
  features: string[]
  order: number
}

export interface Testimonial {
  _id: string
  name: string
  university: string
  quote: string
  rating: number
  image?: any
  order: number
}

export interface TeamMember {
  _id: string
  name: string
  role: string
  bio: string
  image?: any
  order: number
}

export interface Value {
  _id: string
  title: string
  icon: string
  description: string
  order: number
}

export interface FAQ {
  _id: string
  question: string
  answer: string
  category: string
  order: number
}

export interface AboutPage {
  _id: string
  heroTitle: string
  heroDescription: string
  missionTitle: string
  missionContent: any[]
  stats: Array<{
    value: string
    label: string
  }>
}

export interface ContactPage {
  _id: string
  heroTitle: string
  heroDescription: string
  formTitle: string
  contactInfoTitle: string
  contactInfoDescription: string
}

export interface GalleryItem {
  _id: string
  cardKey?: string
  title: string
  description: string
  category: string
  icon: string
  image?: any  // Legacy single image field (for backward compatibility)
  images?: any[]  // New multiple images array
  videoUrl?: string  // YouTube URL for video category cards
  order: number
}
