import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Lightbulb, Snowflake } from 'lucide-react';
import RecipeButton from './RecipeButton';
import TrackVisit from './TrackVisit';
import {
  DESCRIPTION,
  H1,
  HERO_INGREDIENTS,
  INTRO,
  PAGE_PATH,
  PAGE_URL,
  SECTIONS,
  STORAGE_FAQ,
  STORAGE_SOURCE,
  TITLE,
  UPDATED_AT,
  UPDATED_AT_LABEL,
} from './content';

// The Open Graph and Twitter images are the opengraph-image.jpg and twitter-image.jpg files in this folder
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    title: H1,
    description: DESCRIPTION,
    url: PAGE_PATH,
    type: 'article',
    locale: 'pt_BR',
    siteName: 'Chefinho IA',
  },
  twitter: {
    card: 'summary_large_image',
    title: H1,
    description: DESCRIPTION,
  },
};

const chefinho = {
  '@type': 'Organization',
  name: 'Chefinho IA',
  url: 'https://chefinhoia.com.br',
  logo: { '@type': 'ImageObject', url: 'https://chefinhoia.com.br/icons/icon-512x512.png' },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      '@id': `${PAGE_URL}#artigo`,
      headline: H1,
      description: DESCRIPTION,
      image: [`${PAGE_URL}/opengraph-image.jpg`, ...SECTIONS.map((s) => `https://chefinhoia.com.br${s.photo.src}`)],
      datePublished: UPDATED_AT,
      dateModified: UPDATED_AT,
      inLanguage: 'pt-BR',
      author: chefinho,
      publisher: chefinho,
      mainEntityOfPage: PAGE_URL,
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#como-guardar`,
      inLanguage: 'pt-BR',
      mainEntity: STORAGE_FAQ.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  ],
};

const navLinks = [
  ...SECTIONS.map(({ id, navLabel }) => ({ id, label: navLabel })),
  { id: 'como-guardar', label: 'Como guardar' },
];

// Same look as the chips in the recipe form, so visitors recognise them there
function IngredientChips({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-2" aria-label="Ingredientes que vão para o formulário">
      {items.map((item) => (
        <li key={item} className="rounded-md bg-secondary/10 px-2.5 py-1 text-sm font-medium text-secondary">
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function SobrasDaCeiaPage() {
  return (
    <main className="mx-auto w-full max-w-3xl pb-6 pt-2 text-zinc-800 md:pt-10">
      <TrackVisit />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <header>
        <p className="text-sm font-semibold uppercase tracking-[0.08em] text-secondary">Natal e Ano-Novo</p>
        <h1 className="mt-2 text-balance text-[2.25rem] font-semibold leading-[1.08] tracking-[-0.02em] text-zinc-900 md:text-[3.25rem]">
          {H1}
        </h1>
        <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-zinc-700 md:text-lg">{INTRO}</p>
        <p className="mt-3 text-sm text-zinc-500">
          Atualizado em <time dateTime={UPDATED_AT}>{UPDATED_AT_LABEL}</time>
        </p>
      </header>

      <div className="mt-6 rounded-2xl border border-zinc-200/80 bg-white p-4 shadow-sm sm:p-6">
        <p className="text-lg font-semibold text-zinc-900">Sobrou um pouco de tudo?</p>
        <p className="mt-1 text-[15px] leading-relaxed text-zinc-600">
          O formulário já abre com estes ingredientes. Tire ou adicione o que quiser antes de gerar a receita.
        </p>
        <IngredientChips items={HERO_INGREDIENTS} />
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <RecipeButton section="topo" ingredients={HERO_INGREDIENTS} label="Gerar receita com as sobras" />
          <p className="text-center text-sm text-zinc-500 sm:text-left">3 receitas grátis ao criar sua conta</p>
        </div>
      </div>

      <nav aria-label="Nesta página" className="mt-8">
        <p className="text-sm font-medium text-zinc-500">Nesta página</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="inline-flex min-h-[40px] items-center rounded-full border border-secondary/25 bg-white px-4 text-sm font-medium text-secondary no-underline transition-colors hover:bg-secondary hover:text-white"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {SECTIONS.map((section) => (
        <section
          key={section.id}
          id={section.id}
          aria-labelledby={`${section.id}-titulo`}
          className="mt-12 scroll-mt-24 border-t border-zinc-900/10 pt-10 md:mt-14 md:pt-12"
        >
          <h2
            id={`${section.id}-titulo`}
            className="text-balance text-[1.75rem] font-semibold leading-tight tracking-[-0.015em] text-zinc-900 md:text-[2rem]"
          >
            {section.title}
          </h2>

          <div className="mt-5 md:grid md:grid-cols-[minmax(0,1fr)_248px] md:gap-8">
            <figure className="md:col-start-2 md:row-start-1">
              <Image
                src={section.photo.src}
                alt={section.photo.alt}
                width={720}
                height={720}
                sizes="(min-width: 768px) 248px, calc(100vw - 40px)"
                className="aspect-[16/10] w-full rounded-2xl object-cover md:aspect-square"
              />
              <figcaption className="mt-2 text-xs text-zinc-500">Imagem de uma receita criada no Chefinho IA</figcaption>
            </figure>

            <div className="mt-5 md:col-start-1 md:row-start-1 md:mt-0">
              <p className="text-[17px] leading-relaxed text-zinc-700">{section.intro}</p>
              <ol className="mt-6 space-y-5">
                {section.dishes.map((dish, index) => (
                  <li key={dish.name} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-px flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-tertiary text-sm font-semibold text-zinc-900"
                    >
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="text-[17px] font-semibold text-zinc-900">{dish.name}</h3>
                      <p className="mt-1 leading-relaxed text-zinc-700">{dish.how}</p>
                    </div>
                  </li>
                ))}
              </ol>
              {section.more && (
                <Link
                  href={section.more.href}
                  className="mt-5 inline-flex items-center gap-1.5 font-medium text-secondary no-underline hover:underline"
                >
                  {section.more.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>

          {section.tip && (
            <p className="mt-6 flex gap-3 rounded-xl bg-tertiary/20 px-4 py-3 text-[15px] leading-relaxed text-zinc-800">
              <Lightbulb className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#a45f06]" aria-hidden="true" />
              <span>
                <strong className="font-semibold">Dica:</strong> {section.tip}
              </span>
            </p>
          )}

          <div className="mt-6 rounded-2xl border border-zinc-200/80 bg-white p-4 shadow-sm sm:p-5">
            <p className="font-semibold text-zinc-900">{section.ctaTitle}</p>
            <p className="mt-1 text-[15px] text-zinc-600">O formulário abre com estes ingredientes:</p>
            <IngredientChips items={section.ingredients} />
            <RecipeButton
              section={section.id}
              ingredients={section.ingredients}
              label={section.ctaLabel}
              className="mt-4"
            />
          </div>
        </section>
      ))}

      <section
        id="como-guardar"
        aria-labelledby="como-guardar-titulo"
        className="mt-12 scroll-mt-24 border-t border-zinc-900/10 pt-10 md:mt-14 md:pt-12"
      >
        <h2
          id="como-guardar-titulo"
          className="flex items-center gap-3 text-[1.75rem] font-semibold leading-tight tracking-[-0.015em] text-zinc-900 md:text-[2rem]"
        >
          <Snowflake className="h-7 w-7 shrink-0 text-secondary" aria-hidden="true" />
          Como guardar as sobras da ceia
        </h2>
        <div className="mt-6 divide-y divide-zinc-900/10 rounded-2xl border border-zinc-200/80 bg-white px-4 shadow-sm sm:px-6">
          {STORAGE_FAQ.map(({ question, answer }) => (
            <div key={question} className="py-5">
              <h3 className="text-[17px] font-semibold text-zinc-900">{question}</h3>
              <p className="mt-1.5 leading-relaxed text-zinc-700">{answer}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-zinc-500">
          Fonte:{' '}
          <a href={STORAGE_SOURCE.url} target="_blank" rel="noopener noreferrer" className="text-zinc-600">
            {STORAGE_SOURCE.label}
          </a>
        </p>
      </section>

      <p className="mt-12 text-[17px] leading-relaxed text-zinc-700">
        Procurando ideias para o resto da semana? Veja{' '}
        <Link href="/o-que-fazer-com" className="font-medium text-secondary">
          o que fazer com arroz, frango, carne moída e banana madura
        </Link>
        .
      </p>

      <section aria-labelledby="final-titulo" className="mt-10 rounded-3xl bg-secondary px-5 py-8 text-white sm:px-8 md:mt-12">
        <h2 id="final-titulo" className="text-[1.75rem] font-semibold leading-tight tracking-[-0.015em]">
          Sobrou outra coisa?
        </h2>
        <p className="mt-2 max-w-[52ch] text-[17px] leading-relaxed text-white/90">
          Diga o que tem na geladeira e o Chefinho IA monta uma receita com quantidades e modo de preparo.
        </p>
        <RecipeButton section="final" ingredients={[]} label="Criar receita com o que tenho" tone="white" className="mt-5" />
      </section>
    </main>
  );
}
