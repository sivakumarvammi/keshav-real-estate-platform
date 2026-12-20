export type ProjectStatus = 'AVAILABLE' | 'COMING_SOON' | 'SOLD_OUT' | 'ARCHIVED' | 'ENQUIRE'
export type ProjectSource = 'OWN' | 'BROKERAGE' | 'UNCLASSIFIED'
export type ProjectStage = 'UPCOMING' | 'ONGOING' | 'COMPLETED' | 'UNCONFIRMED'
export type ProjectVerificationStatus = 'NOT_PROVIDED' | 'PENDING_VERIFICATION' | 'VERIFIED' | 'EXPIRED' | 'REJECTED'
export interface Project {
  id: string
  slug: string
  name: string
  name_te?: string
  location: string
  location_te?: string
  category: string
  status: ProjectStatus
  sourceType?: ProjectSource
  stage?: ProjectStage
  published: boolean
  demo: boolean
  description: string
  description_te?: string
  cover_image: string
  images: string[]
  plot_sizes: string[]
  price?: string
  price_unit?: string
  amenities: string[]
  map_url?: string
  landmarks: string[]
  connectivity: string[]
  approvals: { label: string; verification_status: 'UNVERIFIED' | 'VERIFIED' }[]
  dtcpStatus?: ProjectVerificationStatus
  dtcpApprovalNumber?: string
  dtcpVerifiedAt?: string
  reraStatus?: ProjectVerificationStatus
  reraRegistrationNumber?: string
  reraVerifiedAt?: string
  bankLoanStatus?: ProjectVerificationStatus
  bankNames?: string[]
  bankConfirmationDate?: string
  faqs: { question: string; answer: string }[]
  brochure_url?: string
  layout_url?: string
}
export interface Enquiry {
  id: string
  name: string
  phone: string
  email?: string
  project_id?: string
  enquiry_type: 'GENERAL' | 'SITE_VISIT' | 'PRICE' | 'BROCHURE'
  message?: string
  preferred_date?: string
  consent: boolean
  status: 'NEW' | 'CONTACTED' | 'INTERESTED' | 'SITE_VISIT_SCHEDULED' | 'CONVERTED' | 'NOT_INTERESTED'
  created_at: string
}
