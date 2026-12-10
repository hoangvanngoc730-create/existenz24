/**
 * Homepage configuration (generated per site)
 */
export const homepageConfig = {
  modules: {
    hero: true,
    featured: true,
    destinations: true,
    timeline: true,
    guides: true,
    latest: true,
    newsletter: true,
  },

  limits: {
    hero: 3,
    featured: 3,
    destinations: 6,
    guides: 4,
    itineraries: 6,
    latest: 9,
    timelineItems: 7,
  },

  categoryMapping: {
    destinations: ["software","review"],
    guides: ["startup","guide"],
  },

  autoDetection: {
    itineraryKeywords: ['itinerary', 'day trip', 'plan', 'checklist'],
    priceKeywords: ['price', 'deal', 'comparison', 'tracker'],
    guideKeywords: ['guide', 'how to', 'tips', 'tutorial'],
  },

  copy: {
    heroSubtitle: 'Start Your Business Right',
    heroFallbackDescription: 'Startup guides, business software reviews and ideas worth testing.',
    heroCtaText: 'Read The Guide',

    featuredEyebrow: 'Founder Reads',
    featuredTitle: 'Top Guides This Month',

    destinationsEyebrow: 'Tools',
    destinationsTitle: 'Business Software Reviews',
    destinationsSubtitle: 'The tools every founder should compare',

    guidesEyebrow: 'Build',
    guidesTitle: 'Startup Guides',

    latestEyebrow: 'Fresh',
    latestTitle: 'Latest Business Articles',

    emptyStateTitle: 'Drafting The Business Plan',
    emptyStateDescription: 'New startup guides and tool reviews are in the works.',

    newsletterTitle: 'Build Something of Your Own',
    newsletterDescription: 'Startup guides and tool reviews for new founders',
  },
};
