import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { HUB_PATH, LINKS } from '../../o-que-fazer-com/_content/shared';
import type { LinkKey } from '../../o-que-fazer-com/_content/types';

// Crawlable links from the landing page and the footer to the SEO content pages (SEO audit, change 5). Without them
// Google found no page linking to /sobras-da-ceia or the "O que fazer com …" pages. Add new topic pages here.
const ORDER: LinkKey[] = [
  'arroz-que-sobrou',
  'frango-desfiado',
  'frango-e-batata',
  'carne-moida',
  'banana-madura',
  'sobras-da-ceia',
];

export const RECIPE_TOPIC_LINKS = ORDER.map((key) => LINKS[key]);
export const HUB_LINK = { href: HUB_PATH, label: 'Ver todos os ingredientes' };
export const TOPIC_LINKS_HEADING = 'Receitas com o que você tem';

// The landing page's block, under the form
export default function RecipeTopicLinks() {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 pb-16" aria-labelledby="receitas-com-o-que-voce-tem">
      <div className="text-center mb-8">
        <h2 id="receitas-com-o-que-voce-tem" className="text-3xl font-bold text-gray-800 mb-3">
          {TOPIC_LINKS_HEADING}
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Ideias para os ingredientes que mais sobram em casa, com receitas para fazer hoje.
        </p>
      </div>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {RECIPE_TOPIC_LINKS.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="block h-full bg-white rounded-2xl p-5 text-left no-underline shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="block font-semibold text-secondary">{link.label}</span>
              <span className="block mt-1 text-sm text-gray-600">{link.line}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="text-center mt-8">
        <Link
          href={HUB_LINK.href}
          className="inline-flex items-center gap-2 font-semibold text-secondary no-underline hover:underline"
        >
          {HUB_LINK.label}
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
