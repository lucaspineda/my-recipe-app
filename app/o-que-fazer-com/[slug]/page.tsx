import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, BarChart3, ChevronRight, Lightbulb } from 'lucide-react';
import IngredientChips from '../_components/IngredientChips';
import RecipeButton from '../_components/RecipeButton';
import TrackVisit from '../_components/TrackVisit';
import { TOPICS, getTopic } from '../_content';
import {
  DATA_NOTE,
  HUB_PATH,
  HUB_URL,
  LINKS,
  SITE_URL,
  USDA_SOURCE,
  topicPageName,
  topicPath,
} from '../_content/shared';
import type { Topic, TopicRecipe } from '../_content/types';

// One page per topic in app/o-que-fazer-com/_content. Unknown slugs are a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return TOPICS.map(({ slug }) => ({ slug }));
}

type Params = { params: { slug: string } };

export function generateMetadata({ params }: Params): Metadata {
  const topic = getTopic(params.slug);
  if (!topic) return {};
  const path = topicPath(topic.slug);
  const image = { url: topic.ogImage.src, width: 1200, height: 630, alt: topic.ogImage.alt };
  return {
    title: `${topic.title} | Chefinho IA`,
    description: topic.description,
    alternates: { canonical: path },
    openGraph: {
      title: topic.h1,
      description: topic.description,
      url: path,
      type: 'article',
      locale: 'pt_BR',
      siteName: 'Chefinho IA',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: topic.h1,
      description: topic.description,
      images: [image],
    },
  };
}

const chefinho = {
  '@type': 'Organization',
  name: 'Chefinho IA',
  url: SITE_URL,
  logo: { '@type': 'ImageObject', url: `${SITE_URL}/icons/icon-512x512.png` },
};

function structuredData(topic: Topic) {
  const url = `${SITE_URL}${topicPath(topic.slug)}`;
  const photos = topic.recipes.flatMap((recipe) => (recipe.photo ? [`${SITE_URL}${recipe.photo.src}`] : []));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#artigo`,
        headline: topic.h1,
        description: topic.description,
        image: [`${SITE_URL}${topic.ogImage.src}`, ...photos],
        datePublished: topic.updatedAt,
        dateModified: topic.updatedAt,
        inLanguage: 'pt-BR',
        author: chefinho,
        publisher: chefinho,
        mainEntityOfPage: url,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#trilha`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Chefinho IA', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'O que fazer com', item: HUB_URL },
          { '@type': 'ListItem', position: 3, name: topic.shortName, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#duvidas`,
        inLanguage: 'pt-BR',
        mainEntity: topic.faq.map(({ question, answer }) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
    ],
  };
}

// "a, b e c"
function listPt(items: string[]) {
  if (items.length < 2) return items.join('');
  return `${items.slice(0, -1).join(', ')} e ${items[items.length - 1]}`;
}

const h2Class = 'text-balance text-[1.75rem] font-semibold leading-tight tracking-[-0.015em] text-zinc-900 md:text-[2rem]';
const sectionClass = 'mt-12 scroll-mt-24 border-t border-zinc-900/10 pt-10 md:mt-14 md:pt-12';

function RecipeCard({ recipe, index, pageName }: { recipe: TopicRecipe; index: number; pageName: string }) {
  return (
    <article id={recipe.id} aria-labelledby={`${recipe.id}-titulo`} className="scroll-mt-24 py-8 first:pt-6">
      <div className={recipe.photo ? 'md:grid md:grid-cols-[minmax(0,1fr)_248px] md:gap-8' : ''}>
        {recipe.photo && (
          <figure className="md:col-start-2 md:row-start-1">
            <Image
              src={recipe.photo.src}
              alt={recipe.photo.alt}
              width={720}
              height={720}
              sizes="(min-width: 768px) 248px, calc(100vw - 40px)"
              className="aspect-[16/10] w-full rounded-2xl object-cover md:aspect-square"
            />
            <figcaption className="mt-2 text-xs text-zinc-500">Imagem de uma receita criada no Chefinho IA</figcaption>
          </figure>
        )}

        <div className={recipe.photo ? 'mt-5 md:col-start-1 md:row-start-1 md:mt-0' : ''}>
          <h3 id={`${recipe.id}-titulo`} className="flex items-baseline gap-3 text-[1.375rem] font-semibold leading-snug text-zinc-900">
            <span
              aria-hidden="true"
              className="flex h-7 w-7 shrink-0 translate-y-[-2px] items-center justify-center rounded-full bg-tertiary text-sm font-semibold text-zinc-900"
            >
              {index + 1}
            </span>
            {recipe.name}
          </h3>
          <p className="mt-4 text-sm font-semibold uppercase tracking-[0.06em] text-zinc-500">Você vai precisar de</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 leading-relaxed text-zinc-700 marker:text-secondary/60">
            {recipe.ingredients.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm font-semibold uppercase tracking-[0.06em] text-zinc-500">Como fazer</p>
          <p className="mt-2 text-[17px] leading-relaxed text-zinc-700">{recipe.how}</p>
        </div>
      </div>

      {recipe.tip && (
        <p className="mt-5 flex gap-3 rounded-xl bg-tertiary/20 px-4 py-3 text-[15px] leading-relaxed text-zinc-800">
          <Lightbulb className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#a45f06]" aria-hidden="true" />
          <span>
            <strong className="font-semibold">Dica:</strong> {recipe.tip}
          </span>
        </p>
      )}

      <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
        <RecipeButton
          pageName={pageName}
          section={recipe.id}
          ingredients={recipe.formIngredients}
          label="Gerar receita com estes ingredientes"
          tone="outline"
          className="sm:shrink-0 sm:whitespace-nowrap"
        />
        <p className="text-center text-sm text-zinc-500 sm:text-left">
          Abre o formulário com {listPt(recipe.formIngredients)}.
        </p>
      </div>
    </article>
  );
}

export default function TopicPage({ params }: Params) {
  const topic = getTopic(params.slug);
  if (!topic) notFound();

  const pageName = topicPageName(topic.slug);
  const navLinks = [
    ...topic.recipes.map(({ id, name }) => ({ id, label: name })),
    ...(topic.extra ? [{ id: topic.extra.id, label: topic.extra.navLabel }] : []),
    { id: 'duvidas', label: 'Dúvidas' },
  ];

  return (
    <main className="mx-auto w-full max-w-3xl pb-6 pt-2 text-zinc-800 md:pt-10">
      <TrackVisit pageName={pageName} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(topic)) }} />

      <nav aria-label="Trilha" className="text-sm text-zinc-500">
        <ol className="flex flex-wrap items-center gap-1">
          <li>
            <Link href={HUB_PATH} className="font-medium text-secondary no-underline hover:underline">
              O que fazer com
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-4 w-4" />
          </li>
          <li aria-current="page">{topic.shortName}</li>
        </ol>
      </nav>

      <header className="mt-4">
        <p className="text-sm font-semibold uppercase tracking-[0.08em] text-secondary">{topic.eyebrow}</p>
        <h1 className="mt-2 text-balance text-[2.25rem] font-semibold leading-[1.08] tracking-[-0.02em] text-zinc-900 md:text-[3.25rem]">
          {topic.h1}
        </h1>
        <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-zinc-700 md:text-lg">{topic.answer}</p>
        <p className="mt-3 text-sm text-zinc-500">
          Atualizado em <time dateTime={topic.updatedAt}>{topic.updatedAtLabel}</time>
        </p>
      </header>

      <div className="mt-6 rounded-2xl border border-zinc-200/80 bg-white p-4 shadow-sm sm:p-6">
        <p className="text-lg font-semibold text-zinc-900">{topic.heroCtaTitle}</p>
        <p className="mt-1 text-[15px] leading-relaxed text-zinc-600">
          O formulário já abre com estes ingredientes. Tire ou adicione o que quiser antes de gerar a receita.
        </p>
        <IngredientChips items={topic.heroIngredients} />
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <RecipeButton pageName={pageName} section="topo" ingredients={topic.heroIngredients} label={topic.heroCtaLabel} />
          <p className="text-center text-sm text-zinc-500 sm:text-left">3 receitas grátis ao criar sua conta</p>
        </div>
      </div>

      <aside aria-label="Nos dados do Chefinho IA" className="mt-6 rounded-2xl bg-secondary/5 px-4 py-4 sm:px-6">
        <p className="flex items-center gap-2 text-sm font-semibold text-secondary">
          <BarChart3 className="h-4 w-4" aria-hidden="true" />
          Nos dados do Chefinho IA
        </p>
        <p className="mt-1.5 text-[17px] leading-relaxed text-zinc-800">{topic.dataFact}</p>
        <p className="mt-1 text-xs text-zinc-500">{DATA_NOTE}</p>
      </aside>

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

      <section aria-labelledby="receitas-titulo" className={sectionClass}>
        <h2 id="receitas-titulo" className={h2Class}>
          {topic.recipesTitle}
        </h2>
        <div className="divide-y divide-zinc-900/10">
          {topic.recipes.map((recipe, index) => (
            <RecipeCard key={recipe.id} recipe={recipe} index={index} pageName={pageName} />
          ))}
        </div>
      </section>

      {topic.extra && (
        <section id={topic.extra.id} aria-labelledby={`${topic.extra.id}-titulo`} className={sectionClass}>
          <h2 id={`${topic.extra.id}-titulo`} className={h2Class}>
            {topic.extra.title}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-zinc-700">{topic.extra.intro}</p>
          <ul className="mt-5 space-y-5">
            {topic.extra.items.map((item) => (
              <li key={item.name}>
                <h3 className="text-[17px] font-semibold text-zinc-900">{item.name}</h3>
                <p className="mt-1 leading-relaxed text-zinc-700">{item.how}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-2xl border border-zinc-200/80 bg-white p-4 shadow-sm sm:p-5">
            <p className="text-[15px] text-zinc-600">O formulário abre com estes ingredientes:</p>
            <IngredientChips items={topic.extra.formIngredients} />
            <RecipeButton
              pageName={pageName}
              section={topic.extra.id}
              ingredients={topic.extra.formIngredients}
              label={topic.extra.ctaLabel}
              className="mt-4"
            />
          </div>
        </section>
      )}

      <section id="duvidas" aria-labelledby="duvidas-titulo" className={sectionClass}>
        <h2 id="duvidas-titulo" className={h2Class}>
          {topic.faqTitle}
        </h2>
        <div className="mt-6 divide-y divide-zinc-900/10 rounded-2xl border border-zinc-200/80 bg-white px-4 shadow-sm sm:px-6">
          {topic.faq.map(({ question, answer }) => (
            <div key={question} className="py-5">
              <h3 className="text-[17px] font-semibold text-zinc-900">{question}</h3>
              <p className="mt-1.5 leading-relaxed text-zinc-700">{answer}</p>
            </div>
          ))}
        </div>
        {topic.faqFromUsda && (
          <p className="mt-3 text-sm text-zinc-500">
            Fonte dos prazos:{' '}
            <a href={USDA_SOURCE.url} target="_blank" rel="noopener noreferrer" className="text-zinc-600">
              {USDA_SOURCE.label}
            </a>
          </p>
        )}
      </section>

      <section aria-labelledby="mais-ideias-titulo" className={sectionClass}>
        <h2 id="mais-ideias-titulo" className={h2Class}>
          Mais ideias para o que você tem em casa
        </h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {topic.related.map((key) => {
            const link = LINKS[key];
            return (
              <li key={key}>
                <Link
                  href={link.href}
                  className="group flex h-full flex-col rounded-2xl border border-zinc-200/80 bg-white p-4 no-underline shadow-sm transition-colors hover:border-secondary/40"
                >
                  <span className="font-semibold text-zinc-900 group-hover:text-secondary">{link.label}</span>
                  <span className="mt-1 text-[15px] leading-relaxed text-zinc-600">{link.line}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <Link
          href={HUB_PATH}
          className="mt-4 inline-flex items-center gap-1.5 font-medium text-secondary no-underline hover:underline"
        >
          Ver todos os ingredientes
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>

      <section aria-labelledby="final-titulo" className="mt-14 rounded-3xl bg-secondary px-5 py-8 text-white sm:px-8 md:mt-16">
        <h2 id="final-titulo" className="text-[1.75rem] font-semibold leading-tight tracking-[-0.015em]">
          Tem outra coisa na geladeira?
        </h2>
        <p className="mt-2 max-w-[52ch] text-[17px] leading-relaxed text-white/90">
          Diga o que tem em casa e o Chefinho IA monta uma receita com quantidades e modo de preparo.
        </p>
        <RecipeButton
          pageName={pageName}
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
