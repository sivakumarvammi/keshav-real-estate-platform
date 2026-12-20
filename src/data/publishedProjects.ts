import type { Project } from '../types'

const galleryBase = 'https://keshavprojects.com/wp-content/uploads/2026/06'

/**
 * Publicly presented project details and photos sourced from the existing
 * Keshav Projects website. Pricing, availability, approvals and legal facts
 * remain intentionally unset until confirmed by the owner.
 */
export const publishedProjects: Project[] = [
  {
    id: 'published-bharath-future-city',
    slug: 'bharath-future-city',
    name: 'Bharath Future City',
    name_te: 'భారత్ ఫ్యూచర్ సిటీ',
    location: 'Kadthal – Maisigandi, Hyderabad',
    location_te: 'కడ్తాల్ – మైసిగండి, హైదరాబాద్',
    category: 'Open plots',
    status: 'ENQUIRE',
    published: true,
    demo: false,
    description: 'An open-plot project currently presented on the Keshav Projects website. Contact the team to confirm current plot sizes, pricing, availability and documents before making a decision.',
    description_te: 'కేశవ్ ప్రాజెక్ట్స్ వెబ్‌సైట్‌లో ప్రస్తుతం చూపిస్తున్న ఓపెన్ ప్లాట్ల ప్రాజెక్ట్. నిర్ణయం తీసుకునే ముందు ప్రస్తుత ప్లాట్ పరిమాణాలు, ధరలు, లభ్యత మరియు పత్రాలను బృందంతో నిర్ధారించండి.',
    cover_image: `${galleryBase}/3.jpg`,
    images: Array.from({ length: 8 }, (_, index) => `${galleryBase}/${index + 1}.jpg`),
    plot_sizes: [],
    amenities: [],
    landmarks: [],
    connectivity: [],
    approvals: [],
    faqs: [],
  },
]

export const projectPhotoAttribution = 'Image from the existing Keshav Projects website gallery'
