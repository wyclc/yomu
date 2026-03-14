/**
 * Static copy for the Home page.
 * Per implementation_plan_v1.md 2.10: home page copy comes from mocks/copy.ts, not hardcoded in JSX.
 */

export const homeCopy = {
  hero: {
    headline: 'Your City, Explored.',
    subheadline: 'Events, services, local offers, and workspaces — wherever you land.',
    cta: 'Start Exploring',
  },
  idea: {
    label: 'The Idea',
    heading: 'A digital concierge for digital nomads.',
    body: 'YOMOO connects you to local events, services, and deals the moment you land in a new city. No more endless searching — just discover.',
  },
  whatItSolves: {
    label: 'What it Solves',
    heading: "Arriving somewhere new shouldn't feel like starting from zero.",
    points: [
      'Information is scattered across dozens of sites and apps',
      'Local deals are hard to find without local knowledge',
      'Building a new routine in every city takes too long',
    ],
  },
  target: {
    label: 'The Target',
    heading: 'Built for people who move.',
    body: 'Digital nomads, long-stay travelers, and remote workers who value connection, routine, and local experience — no matter which city they\'re in.',
  },
  howItWorks: {
    label: 'How It Works',
    steps: [
      { number: '01', title: 'Pick your city', description: 'Select where you are — or where you\'re headed next.' },
      { number: '02', title: 'Explore what\'s local', description: 'Browse events, services, offers, and workspaces curated for nomads.' },
      { number: '03', title: 'Save what matters', description: 'Bookmark the spots and deals you want to come back to.' },
    ],
  },
  featuredCategories: {
    heading: 'Everything you need, in one place.',
    categories: [
      { id: 'events', label: 'Events', description: 'Meetups, workshops & cultural experiences', href: '/events' },
      { id: 'services', label: 'Services', description: 'SIM cards, laundry, gyms & transport', href: '/services' },
      { id: 'offers', label: 'Local Offers', description: 'Deals and discounts curated for nomads', href: '/offers' },
      { id: 'workspaces', label: 'Workspaces', description: 'Co-working spaces & café spots', href: '/workspaces' },
    ],
  },
  footer: {
    tagline: 'YOMOO — Your city, explored.',
    links: [
      { label: 'Explore', href: '/explore' },
      { label: 'Events', href: '/events' },
      { label: 'Services', href: '/services' },
      { label: 'Local Offers', href: '/offers' },
      { label: 'Workspaces', href: '/workspaces' },
      { label: 'For Partners', href: '/partners' },
    ],
  },
};
