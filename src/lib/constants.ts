/**
 * Application Constants
 * Centralized configuration for consistent values across the app
 */

// App Metadata
export const APP_NAME = "UniAdvisor";
export const APP_DESCRIPTION = "Your path to global education";
export const APP_TAGLINE = "Guiding students to achieve their academic dreams worldwide";

// Contact Information (Fallback values if Sanity fails)
export const DEFAULT_CONTACT = {
  email: "info@uniadvisor.us",
  phone: "+1 (914) 860-6950",
  address: "123 Education St, City, State",
} as const;

// Social Media Links
export const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/UniAdvisor",
  twitter: "https://twitter.com/uniadvisor",
  x: "http://uniadvisor.us/",
  linkedin: "https://www.linkedin.com/company/uniadvisor",
  instagram: "https://www.instagram.com/uniadvisor",
  youtube: "https://www.youtube.com/@uniadvisor",
  telegram: "http://uniadvisor.us/",
} as const;

// Gallery Categories
export const GALLERY_CATEGORIES = {
  ALL: "all",
  ACHIEVEMENTS: "achievements",
  EVENTS: "events",
  COMMUNITY: "community",
  SERVICES: "services",
} as const;

export const GALLERY_CATEGORY_LABELS = {
  [GALLERY_CATEGORIES.ALL]: "All",
  [GALLERY_CATEGORIES.ACHIEVEMENTS]: "Achievements",
  [GALLERY_CATEGORIES.EVENTS]: "Events",
  [GALLERY_CATEGORIES.COMMUNITY]: "Community",
  [GALLERY_CATEGORIES.SERVICES]: "Services",
} as const;

// Resource Categories
export const RESOURCE_CATEGORIES = {
  ALL: "all",
  ESSAY: "Essay Writing",
  TEST: "Test Preparation",
  APPLICATION: "Application Tips",
  ADMISSION: "Admission Strategy",
  INTERVIEW: "Interview Preparation",
  PLANNING: "Education Planning",
} as const;

// Animation Variants (for Framer Motion)
export const ANIMATION_VARIANTS = {
  fadeIn: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  },
  slideIn: {
    initial: { x: -50, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: 50, opacity: 0 },
  },
  scaleIn: {
    initial: { scale: 0.9, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0.9, opacity: 0 },
  },
  slideUp: {
    initial: { y: 50, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: -50, opacity: 0 },
  },
} as const;

// React Query Cache Times
export const CACHE_TIMES = {
  SHORT: 1 * 60 * 1000,    // 1 minute
  MEDIUM: 5 * 60 * 1000,   // 5 minutes
  LONG: 15 * 60 * 1000,    // 15 minutes
  VERY_LONG: 60 * 60 * 1000, // 1 hour
} as const;

// Default React Query Options
export const DEFAULT_QUERY_OPTIONS = {
  staleTime: CACHE_TIMES.MEDIUM,
  refetchOnWindowFocus: false,
  retry: 1,
} as const;

// Navigation Links
export const NAV_LINKS = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/services", label: "Services" },
  { path: "/resources", label: "Resources" },
  { path: "/testimonials", label: "Testimonials" },
  { path: "/gallery", label: "Gallery" },
  { path: "/faqs", label: "FAQs" },
  { path: "/contact", label: "Contact" },
] as const;

// Statistics (Default values)
export const DEFAULT_STATS = {
  studentsHelped: "2000+",
  successRate: "95%",
  universities: "100+",
  yearsExperience: "10+",
} as const;

// Form Validation Messages
export const VALIDATION_MESSAGES = {
  required: "This field is required",
  email: "Please enter a valid email address",
  phone: "Please enter a valid phone number",
  minLength: (min: number) => `Must be at least ${min} characters`,
  maxLength: (max: number) => `Must not exceed ${max} characters`,
} as const;

// Error Messages
export const ERROR_MESSAGES = {
  generic: "Something went wrong. Please try again.",
  network: "Network error. Please check your connection.",
  loading: "Failed to load content. Please try again.",
  notFound: "The page you're looking for doesn't exist.",
} as const;

// Success Messages
export const SUCCESS_MESSAGES = {
  formSubmit: "Thank you! We'll get back to you soon.",
  newsletter: "Successfully subscribed to our newsletter!",
} as const;
