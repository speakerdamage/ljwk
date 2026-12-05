import type { SiteConfig } from '../types';

/**
 * Central site configuration.
 *
 * Change your studio name, contact details, opening hours, social links,
 * form endpoints and SEO defaults here. Everything below is fictional demo
 * content — replace it before you launch.
 *
 * The production URL is set in `astro.config.mjs` (or the SITE_URL env var).
 */
export const site: SiteConfig = {
  name: 'Lindsay JW Kress',
  logoText: 'ljwk',
  tagline: 'The many areas of expertise and interest of one Lindsay JWK',
  description:
    'Lindsay JW Kress does brand and business consulting, offers aesthetic services, collects and sells vintage jewelry, and makes a wide range of art.',
  footerAbout: 'Something short about Lindsay',
  lang: 'en',
  locale: 'en_US',

  // Demo mode keeps the placeholder address and phone number out of structured data.
  isDemo: true,

  contact: {
    email: 'lindsayjwkress@gmail.com',
    phone: '+1 (000) 555-0100',
    phoneHref: '+10005550100',
    address: {
      street: '',
      locality: 'Pittsburgh',
      region: 'PA',
      postalCode: '',
      country: 'USA',
    },
  },

  // Replace these with your own profile URLs.
  socials: [
    //{ label: 'Instagram', href: 'https://www.instagram.com/', icon: 'camera' },
    //{ label: 'YouTube', href: 'https://www.youtube.com/', icon: 'play' },
    //{ label: 'WhatsApp', href: 'https://www.whatsapp.com/', icon: 'chat' },
    //{ label: 'Website', href: 'https://example.com/', icon: 'globe' },
  ],

  bookingUrl: '/contact',

  forms: {
    // e.g. 'https://formspree.io/f/your-form-id' — see README › Contact form.
    contactAction: '',
    newsletterAction: '',
  },

  seo: {
    defaultTitle: 'Lindsay JW Kress',
    titleSeparator: '|',
    ogImage: '/og-default.jpg',
    ogImageAlt: 'A woman meditating cross-legged in tall grass at sunset',
    twitterHandle: '',
    themeColor: '#F5F4F1',
  },

  copyright: 'Lindsay JW Kress. All rights reserved.',
};
