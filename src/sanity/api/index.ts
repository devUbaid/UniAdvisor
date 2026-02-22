/**
 * Centralized API layer for all Sanity queries
 * This provides a single entry point for data fetching with consistent error handling
 */

export { galleryApi } from './gallery';
export { testimonialsApi } from './testimonials';
export { servicesApi } from './services';
export { heroApi } from './hero';
export { aboutApi } from './about';
export { contactApi } from './contact';
export { faqsApi } from './faqs';
export { resourcesApi } from './resources';
export { ctaApi } from './cta';
export { siteSettingsApi } from './siteSettings';
export { handleSanityError, getErrorMessage } from './errorHandler';

// Grouped API object for convenient imports
import { galleryApi } from './gallery';
import { testimonialsApi } from './testimonials';
import { servicesApi } from './services';
import { heroApi } from './hero';
import { aboutApi } from './about';
import { contactApi } from './contact';
import { faqsApi } from './faqs';
import { resourcesApi } from './resources';
import { ctaApi } from './cta';
import { siteSettingsApi } from './siteSettings';

export const sanityApi = {
  gallery: galleryApi,
  testimonials: testimonialsApi,
  services: servicesApi,
  hero: heroApi,
  about: aboutApi,
  contact: contactApi,
  faqs: faqsApi,
  resources: resourcesApi,
  cta: ctaApi,
  siteSettings: siteSettingsApi,
};
