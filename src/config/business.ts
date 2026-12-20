export const businessConfig = {
  name: 'Keshav Projects',
  location: 'Hyderabad, Telangana',
  phone: (import.meta.env.VITE_BUSINESS_PHONE as string | undefined) || '9912999060',
  whatsapp: (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined) || '919912999060',
}

export function phoneHref(): string {
  return businessConfig.phone ? `tel:${businessConfig.phone.replace(/[^0-9+]/g, '')}` : '/contact'
}

export function whatsappHref(message = 'I would like to know more about your projects'): string {
  if (!businessConfig.whatsapp) return '/contact'
  return `https://wa.me/${businessConfig.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`
}
