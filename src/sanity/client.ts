import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

// Sanity client configuration
export const client = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID || 'your-project-id-here',
  dataset: import.meta.env.VITE_SANITY_DATASET || 'production',
  apiVersion: import.meta.env.VITE_SANITY_API_VERSION || '2024-02-14',
  useCdn: false, // Disabled so published changes reflect immediately
})

// Image URL builder
const builder = imageUrlBuilder(client)

// Helper function to generate image URLs from Sanity image objects
export function urlFor(source: any) {
  return builder.image(source)
}
