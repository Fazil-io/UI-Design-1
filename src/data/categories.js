import cardFlora from '../assets/card-flora.jpg';
import cardFresh from '../assets/card-fresh.jpg';
import cardPowders from '../assets/card-powders.jpg';
import featuredFlora from '../assets/featured-flora.jpg';
import featuredFresh from '../assets/featured-fresh.jpg';
import featuredPowders from '../assets/featured-powders.jpg';

export const categories = [
  {
    slug: 'flora',
    path: '/flora',
    name: 'Bugiri Flora',
    shortDescription: 'Fresh Flowers',
    ctaLabel: 'Explore Flora',
    cardImage: cardFlora,
    cardAlt: 'Fresh pink lilies, blush carnations, and deep red roses arranged on warm ivory stone',
    featuredImage: featuredFlora,
    featuredAlt: 'Dew-kissed pink lilies, carnations, and red roses against dark Nilgiris foliage',
    editorialIntro:
      'Grown in the cool mountain air of the Nilgiris, Bugiri Flora brings together vibrant lilies, delicate carnations, and rich garden roses.',
    highlights: [
      {
        title: 'Seasonal Hill Blooms',
        text: 'Celebrating fresh lilies, carnations, and roses suited to thoughtful everyday moments and celebrations.',
      },
      {
        title: 'Natural Colour & Fragrance',
        text: 'Selected for crisp petals, balanced form, and authentic botanical beauty.',
      },
      {
        title: 'Rooted in the Nilgiris',
        text: 'Cultivated in cool highland climates that lend lasting vibrancy to every stem.',
      },
    ],
  },
  {
    slug: 'fresh',
    path: '/fresh',
    name: 'Bugiri Fresh',
    shortDescription: 'Fresh Fruits',
    ctaLabel: 'Explore Fresh',
    cardImage: cardFresh,
    cardAlt: 'Fresh ripe strawberries, plump blueberries, and mountain fruits in a woven basket',
    featuredImage: featuredFresh,
    featuredAlt: 'Harvested strawberries and wild blueberries nestled in a dark woven basket',
    editorialIntro:
      'Naturally grown mountain fruits including fresh strawberries and blueberries, gathered with care from the cool slopes of the Nilgiris.',
    highlights: [
      {
        title: 'Cool-Climate Harvests',
        text: 'Strawberries, blueberries, and seasonal orchard fruits shaped by crisp mountain mornings.',
      },
      {
        title: 'Pure & Wholesome Taste',
        text: 'Focused on natural flavour and freshness without unnecessary complication.',
      },
      {
        title: 'Handled with Care',
        text: 'Thoughtfully selected to bring the quiet richness of the hills to your table.',
      },
    ],
  },
  {
    slug: 'powders',
    path: '/powders',
    name: 'Bugiri Powders',
    shortDescription: 'Natural Powders',
    ctaLabel: 'Explore Powders',
    cardImage: cardPowders,
    cardAlt: 'Handcrafted wooden bowls holding turmeric, beetroot, and moringa powders',
    featuredImage: featuredPowders,
    featuredAlt: 'Rustic wooden bowls filled with golden turmeric, ruby beetroot, and green moringa powders',
    editorialIntro:
      'Naturally sourced botanical powders—including golden turmeric, deep crimson beetroot, and verdant moringa—crafted to enrich daily rituals.',
    highlights: [
      {
        title: 'Turmeric, Beetroot & Moringa',
        text: 'Vibrant single-ingredient botanical hues and earthy aromas inspired by nature.',
      },
      {
        title: 'Soil to Soul Philosophy',
        text: 'Respecting the integrity of natural ingredients from source to everyday use.',
      },
      {
        title: 'Everyday Versatility',
        text: 'Prepared for thoughtful kitchens, wellness routines, and natural living.',
      },
    ],
  },
];

export function getCategoryBySlug(slug) {
  return categories.find((c) => c.slug === slug);
}
