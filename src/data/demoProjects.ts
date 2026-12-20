import type { Project } from '../types'

export const demoProjects: Project[] = [
  {
    id: 'demo-1', slug: 'demo-green-valley-hyderabad', name: 'Green Valley (Demo)', name_te: 'గ్రీన్ వాలీ (డెమో)',
    location: 'Hyderabad, Telangana', location_te: 'హైదరాబాద్, తెలంగాణ', category: 'Open Plots', status: 'AVAILABLE', published: true, demo: true,
    description: 'A clearly marked demonstration project for previewing the Keshav Projects website and marketing workflow. Replace this information with verified owner-provided details before publishing.',
    description_te: 'కెశవ్ ప్రాజెక్ట్స్ వెబ్‌సైట్ మరియు మార్కెటింగ్ నమూనాను పరీక్షించడానికి చూపించే డెమో ప్రాజెక్ట్. ప్రచురించే ముందు ప్రాజెక్ట్ వివరాలను యజమాని ధృవీకరించాలి.',
    cover_image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=85',
    images: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=85','https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1600&q=85'],
    plot_sizes: ['Owner to verify'], price: 'Enquire for price', price_unit: 'contact for details', amenities: ['Details pending verification'],
    landmarks: ['Location details pending verification'], connectivity: ['Connectivity details pending verification'],
    approvals: [{ label: 'Approval details pending owner verification', verification_status: 'UNVERIFIED' }], faqs: [{ question: 'Is this a real property listing?', answer: 'No. This is demo information and must not be presented as an actual property.' }]
  },
  {
    id: 'demo-2', slug: 'demo-golden-heights-hyderabad', name: 'Golden Heights (Demo)', name_te: 'గోల్డెన్ హైట్స్ (డెమో)',
    location: 'Hyderabad Region, Telangana', location_te: 'హైదరాబాద్ ప్రాంతం, తెలంగాణ', category: 'Open Plots', status: 'COMING_SOON', published: true, demo: true,
    description: 'Demonstration listing only. No approval, availability, distance, pricing or legal claims are represented here.', description_te: 'ఇది డెమో లిస్టింగ్ మాత్రమే. ఏ రకమైన ఆమోదం లేదా అమ్మకపు వాస్తవాలను ఇది సూచించదు.',
    cover_image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1600&q=85',
    images: ['https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1600&q=85','https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=85'],
    plot_sizes: ['Owner to verify'], price: 'Enquire for price', price_unit: 'contact for details', amenities: ['Details pending verification'],
    landmarks: ['Details pending verification'], connectivity: ['Details pending verification'], approvals: [{ label: 'Approval details pending owner verification', verification_status: 'UNVERIFIED' }], faqs: []
  }
]
