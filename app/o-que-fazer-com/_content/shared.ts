import type { LinkKey } from './types';

export const SITE_URL = 'https://chefinhoia.com.br';
export const HUB_PATH = '/o-que-fazer-com';
export const HUB_URL = `${SITE_URL}${HUB_PATH}`;
// pageName on page_visit and seo_recipe_cta_click. Topic pages use `o-que-fazer-com/<slug>`.
export const HUB_PAGE_NAME = 'o-que-fazer-com';
export const topicPageName = (slug: string) => `${HUB_PAGE_NAME}/${slug}`;
export const topicPath = (slug: string) => `${HUB_PATH}/${slug}`;

// The data lines count recipes made in the app up to this day (owner and test accounts left out)
export const DATA_NOTE = 'Contagem das receitas criadas no app até 1º de dezembro de 2026.';

// Same source as the storage answers on /sobras-da-ceia. Change the answers only against this page.
export const USDA_SOURCE = {
  label: 'USDA Food Safety and Inspection Service, “Leftovers and Food Safety” (em inglês)',
  url: 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/leftovers-and-food-safety',
};

export const LINKS: Record<LinkKey, { href: string; label: string; line: string }> = {
  'arroz-que-sobrou': {
    href: topicPath('arroz-que-sobrou'),
    label: 'O que fazer com arroz que sobrou',
    line: 'Bolinho, torta, arroz de forno, baião de dois e mais.',
  },
  'frango-desfiado': {
    href: topicPath('frango-desfiado'),
    label: 'O que fazer com frango desfiado',
    line: 'Escondidinho, panqueca, coxinha, sanduíche e salpicão.',
  },
  'frango-e-batata': {
    href: topicPath('frango-e-batata'),
    label: 'Receitas com frango e batata',
    line: 'Assado, ao molho, cremoso, escondidinho e sopa.',
  },
  'carne-moida': {
    href: topicPath('carne-moida'),
    label: 'O que fazer com carne moída',
    line: 'Escondidinho, bolonhesa, bolinho, panqueca e pastel de forno.',
  },
  'banana-madura': {
    href: topicPath('banana-madura'),
    label: 'O que fazer com banana madura',
    line: 'Panqueca, bolo, bolinho, doce e banana caramelizada.',
  },
  'sobras-da-ceia': {
    href: '/sobras-da-ceia',
    label: 'O que fazer com as sobras da ceia',
    line: 'Peru, chester, pernil, arroz e farofa do Natal.',
  },
};
