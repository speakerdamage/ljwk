import type { CallToAction, HeroWord, ImageData } from '../types';

/**
 * Copy and images for the home-page sections.
 * Lists (classes, coaches, pricing, …) live in their own files.
 * A `\n` inside a title becomes a line break.
 */

export const hero = {
  /** Words of the display headline, separated by the animated slashes. */
  title: [
    { text: 'lindsay', serif: true },
    { text: 'jw', serif: true },
    { text: 'kress', serif: true },
  ] satisfies HeroWord[],
  description:
    'The main description would go here. A few sentences about how awesome you are.',
  cta: { label: 'Get in Touch', href: '/#pricing' } satisfies CallToAction,
  image: {
    src: '/images/hero-v1.webp',
    alt: 'Seashell necklace',
  } satisfies ImageData,
};

export const solarSection = {
  title: 'Solar Lottery',
  intro: 'A section for Solar Lottery',
  cta: {
    label: 'View all Solar Lottery',
    href: '#',
  } satisfies CallToAction,
};

export const cashmereSection = {
  title: 'Cashmere Femur',
  intro: 'A section for Cashmere Femur',
  cta: {
    label: 'View all Cashmere Femur',
    href: '#',
  } satisfies CallToAction,
};

export const consultingSection = {
  title: 'Brand Consulting',
  intro: 'Brand Consulting intro content.',
};

export const merchcreativeSection = {
  title: 'Merchandising & Creative',
  intro: 'Merchandising & Creative intro content.',
};

export const storiesSection = {
  title: 'Testimonials',
  intro: 'Some nice words about ljwk',
};

export const faqSection = {
  title: 'Questions, Answered',
  intro:
    'Still unsure about something? Our front desk team replies to every message within one working day.',
  cta: { label: 'Ask Us Anything', href: '/contact' } satisfies CallToAction,
};

export const journalSection = {
  title: 'Blog',
  intro: 'Latest news & info (blog posts) from ljwk.',
  cta: { label: 'Read All Articles', href: '/blog' } satisfies CallToAction,
};
