import { useQuery } from '@tanstack/react-query'
import { sanityApi } from './api'

// Custom hooks for fetching Sanity data
// Now using centralized API layer with consistent error handling

export const useSiteSettings = () => {
  return useQuery({
    queryKey: ['siteSettings'],
    queryFn: () => sanityApi.siteSettings.get(),
  })
}

export const useHeroSlides = () => {
  return useQuery({
    queryKey: ['heroSlides'],
    queryFn: () => sanityApi.hero.getSlides(),
  })
}

export const useServices = () => {
  return useQuery({
    queryKey: ['services'],
    queryFn: () => sanityApi.services.getAll(),
  })
}

export const useTestimonials = () => {
  return useQuery({
    queryKey: ['testimonials'],
    queryFn: () => sanityApi.testimonials.getAll(),
  })
}

export const useTeamMembers = () => {
  return useQuery({
    queryKey: ['teamMembers'],
    queryFn: () => sanityApi.about.getTeamMembers(),
  })
}

export const useValues = () => {
  return useQuery({
    queryKey: ['values'],
    queryFn: () => sanityApi.about.getValues(),
  })
}

export const useFAQs = () => {
  return useQuery({
    queryKey: ['faqs'],
    queryFn: () => sanityApi.faqs.getAll(),
  })
}

export const useAboutPage = () => {
  return useQuery({
    queryKey: ['aboutPage'],
    queryFn: () => sanityApi.about.getPage(),
  })
}

export const useCtaSection = () => {
  return useQuery({
    queryKey: ['ctaSection'],
    queryFn: () => sanityApi.cta.getData(),
  })
}

export const useContactPage = () => {
  return useQuery({
    queryKey: ['contactPage'],
    queryFn: () => sanityApi.contact.getPage(),
  })
}

export const useGalleryItems = () => {
  return useQuery({
    queryKey: ['galleryItems'],
    queryFn: () => sanityApi.gallery.getAll(),
  })
}

export const useResourceItems = () => {
  return useQuery({
    queryKey: ['resourceItems'],
    queryFn: () => sanityApi.resources.getAll(),
  })
}
