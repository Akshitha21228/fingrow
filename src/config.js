const env = import.meta.env
export const config = {
  email: env.VITE_CONTACT_EMAIL || '',
  phone: env.VITE_CONTACT_PHONE || '',
  whatsapp: (env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, ''),
  address: env.VITE_OFFICE_ADDRESS || '',
  endpoint: env.VITE_ENQUIRY_ENDPOINT || '',
  socials: [
    {name:'LinkedIn',url:env.VITE_LINKEDIN_URL},
    {name:'Instagram',url:env.VITE_INSTAGRAM_URL},
    {name:'Facebook',url:env.VITE_FACEBOOK_URL},
  ],
}
