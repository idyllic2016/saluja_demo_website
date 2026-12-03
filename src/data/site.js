export const PHONE = '+91 84604 27855';
export const TEL = 'tel:+918460427855';
export const WHATSAPP_NUMBER = '919326393911';
export const WHATSAPP = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I'm looking for warehouse space at Waluj")}`;
export const LANGUAGES = 'English, Hindi and Marathi';
export const EMAIL = 'contact@swcpl.com';
export const MAILTO = `mailto:${EMAIL}`;
export const OFFICE_HOURS = 'Mon–Sat, 10 am–7 pm';
export const SITE_INCHARGE = { name: 'Vijay Raind', role: 'Senior Site Incharge', phone: '+91 98345 26548', tel: 'tel:+919834526548' };
export const STAFF_PORTAL = 'https://saluja-backend.vercel.app';

export const HOME_COORDS = [19.842, 75.236];
export const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${HOME_COORDS[0]},${HOME_COORDS[1]}`;

export const IMG = (id, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=70&auto=format&fit=crop`;

export const fmt = (n) => Math.round(n).toLocaleString('en-IN');

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
