import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import RecipeButton from './_components/RecipeButton';
import TrackVisit from './_components/TrackVisit';
import { TOPICS } from './_content';
import { HUB_PAGE_NAME, HUB_PATH, HUB_URL, LINKS, SITE_URL } from './_content/shared';
import type { Photo } from './_content/types';

// The hub of the "O que fazer com …" pages (SEO audit, section 7). It lists every topic page and /sobras-da-ceia.
const TITLE = 'O que fazer com o que tem em casa: receitas por ingrediente';
const DESCRIPTION =
  'Arroz que sobrou, frango desfiado, carne moída ou banana madura? Escolha o ingrediente e veja receitas fáceis, ou monte a sua com o Chefinho IA.';
const H1 = 'O que fazer com o que você tem em casa?';
// Update with app/sitemap.ts when the list or the copy changes
const UPDATED_AT = '2026-12-02';
const OG_IMAGE = { url: '/images/o-que-fazer-com/og-hub.jpg', width: 1200, height: 630, alt: 'Arroz cremoso com linguiça e ovos fritos' };

export const metadata: Metadata = {
  title: `${TITLE} | Chefinho IA`,
  description: DESCRIPTION,
  alternates: { canonical: HUB_PATH },
  openGraph: {
    title: H1,
    description: DESCRIPTION,
    url: HUB_PATH,
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Chefinho IA',
    images: [OG_IMAGE],
  },
  twitter: { card: 'summary_large_image', title: H1, description: DESCRIPTION, images: [OG_IMAGE] },
};

type Card = { href: string; eyebrow: string; title: string; line: string; photo: Photo };

const cards: Card[] = [
  ...TOPICS.map((topic) => ({
    href: LINKS[topic.slug].href,
    eyebrow: topic.eyebrow,
    title: LINKS[topic.slug].label,
    line: topic.answer.split('. ')[0] + '.',
    // Every topic has at least one recipe photo
    photo: topic.recipes.find((recipe) => recipe.photo)!.photo!,
  })),
  {
    href: LINKS['sobras-da-ceia'].href,
    eyebrow: 'Natal e Ano-Novo',
    title: LINKS['sobras-da-ceia'].label,
    line: 'Peru, chester, pernil, arroz e farofa viram salpicão, panqueca, arroz carreteiro e mais.',
    photo: {
      src: '/images/sobras-da-ceia/panqueca-recheada.jpg',
      alt: 'Panqueca dobrada com recheio de carne desfiada e queijo, na frigideira',
    },
  },
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${HUB_URL}#pagina`,
      url: HUB_URL,
      name: H1,
      description: DESCRIPTION,
      inLanguage: 'pt-BR',
      dateModified: UPDATED_AT,
      isPartOf: { '@type': 'WebSite', name: 'Chefinho IA', url: SITE_URL },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: cards.map((card, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: card.title,
          url: `${SITE_URL}${card.href}`,
        })),
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${HUB_URL}#trilha`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Chefinho IA', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'O que fazer com', item: HUB_URL },
      ],
    },
  ],
};

export default function OQueFazerComPage() {
  return (
    <main className="mx-auto w-full max-w-3xl pb-6 pt-2 text-zinc-800 md:pt-10">
      <TrackVisit pageName={HUB_PAGE_NAME} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <header>
        <p className="text-sm font-semibold uppercase tracking-[0.08em] text-secondary">Receitas por ingrediente</p>
        <h1 className="mt-2 text-balance text-[2.25rem] font-semibold leading-[1.08] tracking-[-0.02em] text-zinc-900 md:text-[3.25rem]">
          {H1}
        </h1>
        <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-zinc-700 md:text-lg">
          Escolha o ingrediente que está sobrando na sua cozinha. Cada página traz receitas fáceis, revisadas uma a
          uma, e um botão que abre o Chefinho IA com esse ingrediente já no formulário.
        </p>
      </header>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {cards.map((card) => (
          <li key={card.href}>
            <Link
              href={card.href}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200/80 bg-white no-underline shadow-sm transition-colors hover:border-secondary/40"
            >
              <Image
                src={card.photo.src}
                alt={card.photo.alt}
                width={720}
                height={720}
                sizes="(min-width: 640px) 360px, calc(100vw - 40px)"
                className="aspect-[16/9] w-full object-cover"
              />
              <span className="flex flex-1 flex-col p-4">
                <span className="text-xs font-semibold uppercase tracking-[0.08em] text-secondary">{card.eyebrow}</span>
                <span className="mt-1 text-lg font-semibold leading-snug text-zinc-900 group-hover:text-secondary">
                  {card.title}
                </span>
                <span className="mt-1.5 flex-1 text-[15px] leading-relaxed text-zinc-600">{card.line}</span>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-secondary">
                  Ver receitas
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <section aria-labelledby="final-titulo" className="mt-14 rounded-3xl bg-secondary px-5 py-8 text-white sm:px-8 md:mt-16">
        <h2 id="final-titulo" className="text-[1.75rem] font-semibold leading-tight tracking-[-0.015em]">
          Não achou o seu ingrediente?
        </h2>
        <p className="mt-2 max-w-[52ch] text-[17px] leading-relaxed text-white/90">
          Diga o que tem na geladeira e o Chefinho IA monta uma receita com quantidades e modo de preparo.
        </p>
        <RecipeButton
          pageName={HUB_PAGE_NAME}
          section="final"
          ingredients={[]}
          label="Criar receita com o que tenho"
          tone="white"
          className="mt-5"
        />
      </section>
    </main>
  );
}
