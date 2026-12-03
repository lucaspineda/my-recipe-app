// Shape of one "O que fazer com …" page (SEO audit, section 7). The page itself is app/o-que-fazer-com/[slug]/page.tsx;
// each topic's copy lives in its own file in this folder.

export type Photo = { src: string; alt: string };

export type TopicRecipe = {
  // Anchor id on the page and `section` on the seo_recipe_cta_click event
  id: string;
  name: string;
  // What goes in, in the amounts a home cook would use
  ingredients: string[];
  how: string;
  tip?: string;
  // Only photos of recipes made in the Chefinho IA app (public/images/o-que-fazer-com/)
  photo?: Photo;
  // What the recipe form opens with when the visitor taps this recipe's button
  formIngredients: string[];
};

export type ExtraSection = {
  id: string;
  navLabel: string;
  title: string;
  intro: string;
  items: { name: string; how: string }[];
  formIngredients: string[];
  ctaLabel: string;
};

export type FaqItem = { question: string; answer: string };

// Pages the "Mais ideias" block can link to (see LINKS in shared.ts)
export type LinkKey =
  | 'arroz-que-sobrou'
  | 'frango-desfiado'
  | 'frango-e-batata'
  | 'carne-moida'
  | 'banana-madura'
  | 'sobras-da-ceia';

export type Topic = {
  slug: Exclude<LinkKey, 'sobras-da-ceia'>;
  // Short name for the breadcrumb and the hub, e.g. "Arroz que sobrou"
  shortName: string;
  // <title> before " | Chefinho IA". Keep it under about 60 characters.
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  // The plain two-line answer under the H1, written so AI answers can lift it as is
  answer: string;
  // Shown on the page and in the Article structured data. Update both, and app/sitemap.ts, when the copy changes.
  updatedAt: string;
  updatedAtLabel: string;
  heroIngredients: string[];
  heroCtaTitle: string;
  heroCtaLabel: string;
  // One line of Chefinho IA data that no other page has. How it was counted: .github/instructions/bigquery.instructions.md
  dataFact: string;
  recipesTitle: string;
  recipes: TopicRecipe[];
  extra?: ExtraSection;
  faqTitle: string;
  faq: FaqItem[];
  // True when the FAQ answers come from the USDA page in shared.ts (storage times, the 2-hour rule)
  faqFromUsda: boolean;
  // The "Mais ideias" block: 2 sibling topics, plus any other page that should link here
  related: LinkKey[];
  ogImage: Photo;
};
