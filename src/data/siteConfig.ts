import type { SiteConfig } from '../types';

export type { SiteConfig };

export const SITE_CONFIG: SiteConfig = {
  brandName: 'Royal Horizon Cabs',
  tagline: 'Comfortable • Safe • Reliable',
  phoneDisplay: '+91 80109 47110',
  phoneHref: 'tel:+918010947110',
  whatsappNumber: '918010947110',
  email: 'abhijitmungase608@gmail.com',
  officeAddress: 'Office 402, Pride Corporate Park, Shivajinagar, Pune, Maharashtra 411005',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Shivajinagar,Pune,Maharashtra&output=embed',
  establishedYears: '15+ Years of Trust',
  payment: {
    upiId: '8010947110-2@ybl',
    merchantName: 'Central Bank Of India - 3575',
    supportedApps: [
      { name: 'Google Pay', badgeColor: 'bg-blue-50 text-blue-700 border-blue-200', shortCode: 'GPay' },
      { name: 'PhonePe', badgeColor: 'bg-purple-50 text-purple-700 border-purple-200', shortCode: 'PhonePe' },
      { name: 'Paytm', badgeColor: 'bg-sky-50 text-sky-700 border-sky-200', shortCode: 'Paytm' },
    ],
    securityLabel: '100% Secure Payments',
    note: 'Pay via UPI only after trip confirmation and fare quote from our dispatch desk.',
  },
  socials: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    twitter: 'https://x.com',
    linkedin: 'https://linkedin.com',
  },
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
