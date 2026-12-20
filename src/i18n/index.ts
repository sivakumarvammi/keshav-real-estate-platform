import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  en: { translation: {
    navProjects:'Projects', navAbout:'About', navGallery:'Gallery', navContact:'Contact', callNow:'Call now', whatsapp:'WhatsApp',
    enquire:'Enquire now', siteVisit:'Request site visit', viewProjects:'View projects', featured:'Featured projects', demo:'DEMO PROJECT',
    price:'Enquire for price', projectDetails:'Project details', search:'Search projects', allLocations:'All locations', allStatus:'All statuses',
    admin:'Admin', login:'Owner login', dashboard:'Dashboard', marketing:'Marketing Studio', marketingShort:'Marketing', projects:'Projects', leads:'Enquiries', settings:'Settings',
    name:'Name', phone:'Mobile number', email:'Email', message:'Message', submit:'Submit enquiry', success:'Your enquiry has been submitted.'
  }}
}

void i18n.use(initReactI18next).init({ resources: { en: resources.en }, lng: 'en', fallbackLng: 'en', supportedLngs: ['en'], interpolation: { escapeValue: false } })
export default i18n
