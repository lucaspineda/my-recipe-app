'use client';

import Link from 'next/link';
import { Timestamp } from 'firebase/firestore';
import { Check } from 'lucide-react';
import { BillingInterval, Plan, User } from '../../types';
import { formatDate } from '../../utils/date';
import {
  Catalog,
  OFFER_COPY,
  PACK_PLAN_ID,
  PREMIUM_PLAN_ID,
  annualBreakdown,
  formatBRL,
  isPaidPlanId,
} from '../../lib/offer';
import { BTN_NOTE, BTN_PRIMARY, BTN_SECONDARY, CARD, CARD_FEATURED } from './offerStyles';

export type OfferOption = 'free' | 'premium_monthly' | 'premium_annual' | 'pack10';

const checkoutHref = (option: OfferOption) =>
  option === 'pack10'
    ? `/checkout/${PACK_PLAN_ID}`
    : option === 'premium_annual'
      ? `/checkout/${PREMIUM_PLAN_ID}?interval=year`
      : `/checkout/${PREMIUM_PLAN_ID}`;

// Signup only knows redirectTo=/recipe (and belongs to the landing A/B test), so visitors start there.
const SIGNUP_HREF = '/signup';

// Mensal / Anual for Premium. Only Premium's price changes with it; the cards keep their height.
export function IntervalSwitch({
  premium,
  value,
  onChange,
}: {
  premium: Plan;
  value: BillingInterval;
  onChange: (value: BillingInterval) => void;
}) {
  const annual = annualBreakdown(premium);
  if (!annual) return null;
  return (
    <div role="radiogroup" aria-label="Como pagar o Premium" className="inline-grid grid-cols-2 gap-1 rounded-xl border border-gray-200 bg-white p-1">
      {(['month', 'year'] as const).map((option) => (
        <button
          key={option}
          type="button"
          role="radio"
          aria-checked={value === option}
          onClick={() => onChange(option)}
          className={`min-h-[44px] whitespace-nowrap rounded-lg px-4 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
            value === option ? 'bg-secondary text-white' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
          }`}
        >
          {option === 'month' ? 'Mensal' : `Anual · -${annual.savingPercent}%`}
        </button>
      ))}
    </div>
  );
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 border-t border-gray-100 pt-5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm leading-snug text-gray-700">
          <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-secondary" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

// Each card has the same five rows; from md up they share the grid's rows (subgrid), so names,
// prices, buttons and lists line up across the three cards.
const CARD_ROWS = 'flex flex-col gap-5 p-6 md:p-7 md:grid md:[grid-row:span_5] md:[grid-template-rows:subgrid] md:gap-y-5';

export function CardHead({ name, tagline, badge }: { name: string; tagline: string; badge?: string }) {
  return (
    <div>
      <h2 className="flex flex-wrap items-center gap-2 text-lg font-bold text-gray-900">
        {name}
        {badge && (
          <span className="inline-flex h-6 items-center rounded-full bg-secondary/10 px-3 text-xs font-semibold text-secondary">
            {badge}
          </span>
        )}
      </h2>
      <p className="mt-1 text-sm text-gray-500">{tagline}</p>
    </div>
  );
}

export function Price({ amount, unit, line, accent }: { amount: string; unit?: string; line: string; accent?: boolean }) {
  return (
    <div>
      <p className="flex items-baseline gap-1.5">
        <span className="text-4xl font-extrabold tabular-nums tracking-tight text-gray-900">{amount}</span>
        {unit && <span className="text-sm font-medium text-gray-500">{unit}</span>}
      </p>
      <p className={`mt-1 text-sm ${accent ? 'font-medium text-secondary' : 'text-gray-500'}`}>{line}</p>
    </div>
  );
}

interface OfferCardsProps {
  catalog: Catalog;
  interval: BillingInterval;
  /** Signed-in user; without one, every button leads to signup */
  user?: User | null;
  onChoose?: (option: OfferOption) => void;
}

export default function OfferCards({ catalog, interval, user, onChoose }: OfferCardsProps) {
  const { free, premium, pack } = catalog;
  const annual = premium ? annualBreakdown(premium) : null;
  const yearly = interval === 'year' && Boolean(annual && premium?.annualCost);

  const planId = Number(user?.plan?.planId) || 1;
  const signedIn = Boolean(user);
  const isPremium = signedIn && planId === PREMIUM_PLAN_ID;
  const onLegacyPaidPlan = signedIn && isPaidPlanId(planId) && planId !== PREMIUM_PLAN_ID;
  const unlimited = signedIn && user?.plan?.recipeCount === null;
  const packLeft = Math.max(0, Number(user?.plan?.packRecipes ?? 0));
  const premiumEnds = formatDate((user?.billing?.cancelAt ?? user?.plan?.expiresAt) as Timestamp);

  const action = (option: OfferOption, label: string, primary = false) => (
    <Link
      href={signedIn ? checkoutHref(option) : SIGNUP_HREF}
      onClick={() => onChoose?.(option)}
      className={primary ? BTN_PRIMARY : BTN_SECONDARY}
    >
      {label}
    </Link>
  );

  return (
    <section
      aria-label="Planos"
      className="grid grid-cols-1 gap-5 md:grid-cols-3 md:[grid-template-rows:repeat(5,auto)] md:gap-x-5 md:gap-y-0"
    >
      {/* Premium first on phones; in the middle from md up */}
      {premium && (
        <article className={`${CARD_FEATURED} ${CARD_ROWS} order-first md:order-2`}>
          <CardHead name={OFFER_COPY.premium.name} tagline={OFFER_COPY.premium.tagline} badge={OFFER_COPY.premium.badge} />
          {yearly && annual ? (
            <Price
              amount={formatBRL(premium.annualCost as number)}
              unit="/ano"
              line={`${annual.perMonth} por mês · ${annual.savingPercent}% de desconto, cobrado uma vez por ano`}
              accent
            />
          ) : (
            <Price amount={formatBRL(premium.cost)} unit="/mês" line="Renova todo mês. Cancele quando quiser." />
          )}
          <div>
            {isPremium ? (
              <p className={BTN_NOTE}>
                {user?.plan?.toBeCanceled && premiumEnds
                  ? `Premium até ${premiumEnds}`
                  : user?.plan?.interval === 'year'
                    ? 'Seu plano: Premium anual'
                    : 'Seu plano: Premium'}
              </p>
            ) : onLegacyPaidPlan ? (
              <p className={BTN_NOTE}>Você já tem o {user?.plan?.name}</p>
            ) : (
              action(yearly ? 'premium_annual' : 'premium_monthly', yearly ? 'Assinar Premium anual' : 'Assinar Premium', true)
            )}
          </div>
          <Bullets items={OFFER_COPY.premium.bullets(premium.recipeCount ?? 40)} />
          <div aria-hidden="true" className="hidden md:block" />
        </article>
      )}

      {pack && (
        <article className={`${CARD} ${CARD_ROWS} md:order-3`}>
          <CardHead name={pack.name} tagline={OFFER_COPY.pack.tagline} />
          <Price
            amount={formatBRL(pack.cost)}
            unit="pago uma vez"
            line={pack.recipeCount ? `${formatBRL(pack.cost / pack.recipeCount)} por receita` : 'Sem assinatura'}
          />
          <div>
            {unlimited ? (
              <p className={BTN_NOTE}>Seu plano já é ilimitado</p>
            ) : (
              action('pack10', packLeft > 0 ? 'Comprar outro pacote' : 'Comprar pacote')
            )}
          </div>
          <Bullets items={OFFER_COPY.pack.bullets(pack.recipeCount ?? 10)} />
          {packLeft > 0 ? (
            <p className="text-sm font-medium text-secondary">
              Você tem {packLeft} {packLeft === 1 ? 'receita' : 'receitas'} do pacote
            </p>
          ) : (
            <div aria-hidden="true" className="hidden md:block" />
          )}
        </article>
      )}

      {free && (
        <article className={`${CARD} ${CARD_ROWS} md:order-1`}>
          <CardHead name={OFFER_COPY.free.name} tagline={OFFER_COPY.free.tagline} />
          <Price amount="R$0" line="Sem cartão." />
          <div>
            {!signedIn ? (
              action('free', 'Começar grátis')
            ) : planId === 1 ? (
              <p className={BTN_NOTE}>Seu plano atual</p>
            ) : (
              <p className={BTN_NOTE}>Você volta para ele se cancelar</p>
            )}
          </div>
          <Bullets items={OFFER_COPY.free.bullets(free.recipeCount ?? 3)} />
          <div aria-hidden="true" className="hidden md:block" />
        </article>
      )}
    </section>
  );
}
