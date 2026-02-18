import { useQuery } from '@tanstack/react-query'
import { client } from './client'
import * as queries from './queries'

// Custom hooks for fetching Sanity data

export const useSiteSettings = () => {
  return useQuery({
    queryKey: ['siteSettings'],
    queryFn: () => client.fetch(queries.siteSettingsQuery),
  })
}

export const useHeroSlides = () => {
  return useQuery({
    queryKey: ['heroSlides'],
    queryFn: () => client.fetch(queries.heroSlidesQuery),
  })
}

export const useServices = () => {
  return useQuery({
    queryKey: ['services'],
    queryFn: () => client.fetch(queries.servicesQuery),
  })
}

export const useTestimonials = () => {
  return useQuery({
    queryKey: ['testimonials'],
    queryFn: () => client.fetch(queries.testimonialsQuery),
  })
}

export const useTeamMembers = () => {
  return useQuery({
    queryKey: ['teamMembers'],
    queryFn: () => client.fetch(queries.teamMembersQuery),
  })
}

export const useValues = () => {
  return useQuery({
    queryKey: ['values'],
    queryFn: () => client.fetch(queries.valuesQuery),
  })
}

export const useFAQs = () => {
  return useQuery({
    queryKey: ['faqs'],
    queryFn: () => client.fetch(queries.faqsQuery),
  })
}

export const useAboutPage = () => {
  return useQuery({
    queryKey: ['aboutPage'],
    queryFn: () => client.fetch(queries.aboutPageQuery),
  })
}

export const useCtaSection = () => {
  return useQuery({
    queryKey: ['ctaSection'],
    queryFn: () => client.fetch(queries.ctaSectionQuery),
  })
}

export const useContactPage = () => {
  return useQuery({
    queryKey: ['contactPage'],
    queryFn: () => client.fetch(queries.contactPageQuery),
  })
}

export const useGalleryItems = () => {
  return useQuery({
    queryKey: ['galleryItems'],
    queryFn: () => client.fetch(queries.galleryItemsQuery),
  })
}

export const useResourceItems = () => {
  return useQuery({
    queryKey: ['resourceItems'],
    queryFn: () => client.fetch(queries.resourceItemsQuery),
  })
}
