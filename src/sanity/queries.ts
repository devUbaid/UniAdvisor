// Sanity GROQ Queries

// Site Settings
export const siteSettingsQuery = `*[_type == "siteSettings"][0]{
  _id,
  siteName,
  logo,
  contactInfo,
  officeHours,
  socialMedia,
  footerTagline,
  footerLink1,
  footerLink2,
  footerLink3,
  footerLink4,
  footerLink5,
  footerService1,
  footerService2,
  footerService3,
  footerService4,
  footerService5
}`

// Hero Slides
export const heroSlidesQuery = `*[_type == "heroSlide"] | order(cardKey asc){
  _id,
  cardKey,
  badgeIcon,
  badgeText,
  title,
  highlightText,
  description,
  primaryButton,
  secondaryButton,
  stat1Value, stat1Label,
  stat2Value, stat2Label,
  stat3Value, stat3Label,
  floatingCardTitle,
  floatingCardSubtitle,
  image
}`

// Services
export const servicesQuery = `*[_type == "service"] | order(cardKey asc){
  _id,
  cardKey,
  title,
  icon,
  description,
  feature1,
  feature2,
  feature3,
  feature4,
  feature5,
  image,
  heroTitle,
  heroSubtitle
}`

// Testimonials (includes page-config document fields)
export const testimonialsQuery = `*[_type == "testimonial"] | order(order asc){
  _id,
  cardKey,
  name,
  university,
  quote,
  rating,
  image,
  order,
  heroTitle,
  heroDescription,
  stat1Value, stat1Label,
  stat2Value, stat2Label,
  stat3Value, stat3Label,
  stat4Value, stat4Label
}`

// Team Members
export const teamMembersQuery = `*[_type == "teamMember"] | order(order asc){
  _id,
  cardKey,
  name,
  role,
  bio,
  image,
  order
}`

// Company Values
export const valuesQuery = `*[_type == "value"] | order(order asc){
  _id,
  cardKey,
  title,
  icon,
  description,
  order
}`

// FAQs (includes page-config document fields)
export const faqsQuery = `*[_type == "faq"] | order(order asc){
  _id,
  cardKey,
  question,
  answer,
  category,
  order,
  heroTitle,
  heroSubtitle
}`

// About Page
export const aboutPageQuery = `*[_type == "aboutPage"][0]{
  _id,
  heroTitle,
  heroDescription,
  missionTitle,
  missionParagraph1,
  missionParagraph2,
  stat1Value, stat1Label,
  stat2Value, stat2Label,
  stat3Value, stat3Label,
  stat4Value, stat4Label,
  valuesTitle,
  valuesSubtitle,
  teamTitle,
  teamSubtitle
}`

// CTA Section
export const ctaSectionQuery = `*[_type == "ctaSection"][0]{
  _id,
  title,
  description,
  benefit1,
  benefit2,
  benefit3,
  benefit4,
  cardLabel,
  cardTitle,
  cardDescription,
  buttonText,
  buttonLink
}`

// Contact Page
export const contactPageQuery = `*[_type == "contactPage"][0]{
  _id,
  heroTitle,
  heroDescription,
  formTitle,
  contactInfoTitle,
  contactInfoDescription,
  phone,
  email,
  addressLine1,
  addressLine2,
  officeHours1,
  officeHours2
}`

// Resource Items
export const resourceItemsQuery = `*[_type == "resourceItem"] | order(order asc){
  _id,
  cardKey,
  title,
  excerpt,
  category,
  date,
  image,
  readMoreLink,
  order,
  heroTitle,
  heroSubtitle
}`

// Gallery Items
export const galleryItemsQuery = `*[_type == "galleryItem"] | order(order asc){
  _id,
  cardKey,
  title,
  description,
  category,
  icon,
  image,
  images,
  videoUrl,
  order
}`
