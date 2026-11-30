import { collection, getDocs } from 'firebase/firestore';
import { db } from '../hooks/userAuth';
import { BillingInterval, Plan, UserPlan } from '../types';

// The offer on /plans, /plans-public, checkout and the limit screen. Prices and recipe counts come from
// the Firestore `plans` catalog, the same documents the backend charges from; the copy lives here.
export const FREE_PLAN_ID = 1;
export const PREMIUM_PLAN_ID = 2;
export const PACK_PLAN_ID = 4;

export interface Catalog {
  free: Plan | null;
  premium: Plan | null;
  pack: Plan | null;
  /** Every plan, retired ones included, to name an existing subscriber's plan */
  all: Plan[];
}

// Firestore stores ids and counts as numbers, but older documents were edited by hand.
function normalize(raw: Record<string, unknown>): Plan {
  const num = (v: unknown) => (v === undefined || v === null || v === '' ? undefined : Number(v));
  return {
    ...(raw as unknown as Plan),
    id: Number(raw.id),
    cost: Number(raw.cost ?? 0),
    recipeCount: num(raw.recipeCount),
    annualCost: num(raw.annualCost),
    kind: raw.kind === 'pack' ? 'pack' : 'subscription',
    hidden: raw.hidden === true,
  };
}

let catalogRequest: Promise<Catalog> | null = null;

// One request per page load; a failed one is tried again next time.
export function loadCatalog(): Promise<Catalog> {
  if (!catalogRequest) {
    catalogRequest = getDocs(collection(db, 'plans'))
      .then((snapshot) => {
        const all = snapshot.docs.map((d) => normalize(d.data())).sort((a, b) => a.id - b.id);
        const visible = (id: number) => all.find((p) => p.id === id && !p.hidden) ?? null;
        const pack = visible(PACK_PLAN_ID);
        return {
          free: visible(FREE_PLAN_ID),
          premium: visible(PREMIUM_PLAN_ID),
          pack: pack?.kind === 'pack' ? pack : null,
          all,
        };
      })
      .catch((error) => {
        catalogRequest = null;
        throw error;
      });
  }
  return catalogRequest;
}

export const formatBRL = (value: number) => `R$${Number(value).toFixed(2).replace('.', ',')}`;

// "R$6,66/mês" for the yearly price, and how much it saves against 12 monthly payments.
export function annualBreakdown(premium: Plan): { perMonth: string; savingPercent: number } | null {
  if (!premium.annualCost || !premium.cost) return null;
  const perMonth = Math.round((premium.annualCost / 12) * 100) / 100;
  const savingPercent = Math.round((1 - premium.annualCost / (premium.cost * 12)) * 100);
  return { perMonth: formatBRL(perMonth), savingPercent };
}

export const isPaidPlanId = (planId: unknown) => Number(planId) >= PREMIUM_PLAN_ID;

export const intervalFrom = (value: string | null | undefined): BillingInterval => (value === 'year' ? 'year' : 'month');

// Copy from docs/revenue-plan.md, change 5, with two corrections: checkout takes cards only (Pix goes
// through WhatsApp for now), and "Mais opções" isn't a Premium perk because every plan has it.
export const OFFER_COPY = {
  title: 'Cozinhe com o que tem em casa, todo dia',
  subtitle: 'Escolha como continuar. Pague com cartão de crédito.',
  free: {
    name: 'Grátis',
    tagline: 'Para experimentar.',
    bullets: (recipes: number) => [`${recipes} receitas por mês`, 'Mais opções parecidas com um toque', 'Salvar e compartilhar receitas'],
  },
  premium: {
    name: 'Premium',
    badge: 'Recomendado',
    tagline: 'Para quem cozinha toda semana.',
    bullets: (recipes: number) => [
      `${recipes} receitas por mês`,
      'Foto de cada receita, feita por IA',
      'Refinar: mais leve, sem glúten, trocar um ingrediente',
    ],
  },
  pack: {
    tagline: 'Para quem cozinha de vez em quando. Paga uma vez, não expira.',
    bullets: (recipes: number) => [`${recipes} receitas, cada uma com foto feita por IA`, 'Sem assinatura', 'Não expira'],
  },
  // The rating is the in-app survey's (138 answers, average 4,33, checked 2026-11-28).
  trust: ['Pagamento seguro pelo Stripe', 'Cartão de crédito', 'Nota 4,3 de 5 em mais de 130 avaliações no app'],
};

// What making one recipe does to the user's credits. A free account spends its pack first, so the
// recipes it just paid for come with their photo; a paid plan spends its monthly recipes first, so the
// pack (which never expires) is kept. packRecipes is part of recipeCount and never above it.
export function spendRecipeCredit(plan: UserPlan): { recipeCount: number; packRecipes?: number; fromPack: boolean } {
  const recipeCount = Number(plan.recipeCount ?? 0) - 1;
  const pack = Math.max(0, Number(plan.packRecipes ?? 0));
  if (pack <= 0) return { recipeCount, fromPack: false };
  if (!isPaidPlanId(plan.planId)) return { recipeCount, packRecipes: pack - 1, fromPack: true };
  const left = Math.max(0, recipeCount);
  return left < pack ? { recipeCount, packRecipes: left, fromPack: false } : { recipeCount, fromPack: false };
}

// The Firestore update for spendRecipeCredit's result.
export function creditUpdate(spent: ReturnType<typeof spendRecipeCredit>): Record<string, number> {
  return {
    'plan.recipeCount': spent.recipeCount,
    ...(spent.packRecipes !== undefined ? { 'plan.packRecipes': spent.packRecipes } : {}),
  };
}
