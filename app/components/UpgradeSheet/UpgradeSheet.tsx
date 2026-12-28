'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import * as Dialog from '@radix-ui/react-dialog';
import { Loader2 } from 'lucide-react';
import { useUserStore } from '../../store/user';
import { trackEvent } from '../../lib/analytics';
import {
  Catalog,
  OFFER_COPY,
  PACK_PLAN_ID,
  PREMIUM_PLAN_ID,
  annualBreakdown,
  formatBRL,
  loadCatalog,
} from '../../lib/offer';
import { Bullets, CardHead, Price } from '../Card/PlansCard';
import { BTN_PRIMARY, BTN_SECONDARY, CARD, CARD_FEATURED } from '../Card/offerStyles';

// The Premium gates on the recipe page open this sheet in place instead of sending people to /plans
// (docs/revenue-plan.md, change 6). It also opens once by itself after a free user's first recipe
// ('first_recipe', app/recipe/[id]/useFirstRecipeOffer.ts).
export type UpgradeSheetSource = 'photo_lock' | 'refine_gate' | 'options_gate' | 'first_recipe';

type SheetOption = 'premium_monthly' | 'premium_annual' | 'pack10';
type DismissMethod = 'agora_nao' | 'backdrop' | 'escape';

// paywall_option_selected names the paywall in `source`, like the limit screen ('limit') and /plans ('plans').
const PAYWALL_SOURCE = 'upgrade_sheet';

// Copy from docs/revenue-plan.md, change 6. The price comes from the `plans` catalog.
const SHEET_COPY = {
  title: 'Veja sua receita pronta',
  text: 'Com o Premium, toda receita ganha uma foto feita por IA, e você pode refinar: mais leve, sem lactose, trocar ingrediente.',
  primary: (monthlyPrice: string | null) => (monthlyPrice ? `Assinar Premium · ${monthlyPrice}/mês` : 'Assinar Premium'),
  secondary: 'Ver outras opções',
  escape: 'Agora não',
};

const CHECKOUT_HREF: Record<SheetOption, string> = {
  premium_monthly: `/checkout/${PREMIUM_PLAN_ID}`,
  premium_annual: `/checkout/${PREMIUM_PLAN_ID}?interval=year`,
  pack10: `/checkout/${PACK_PLAN_ID}`,
};

interface UpgradeSheetProps {
  open: boolean;
  /** What opened it; sent with every event */
  source: UpgradeSheetSource;
  recipeId?: string;
  onClose: () => void;
}

export default function UpgradeSheet({ open, source, recipeId, onClose }: UpgradeSheetProps) {
  const { user } = useUserStore();
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [catalogFailed, setCatalogFailed] = useState(false);
  const [showOthers, setShowOthers] = useState(false);
  const [leaving, setLeaving] = useState<SheetOption | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const othersRef = useRef<HTMLDivElement>(null);
  const openTracked = useRef(false);

  const planId = Number(user?.plan?.planId) || 1;
  const packLeft = Math.max(0, Number(user?.plan?.packRecipes ?? 0));

  // The gate is mounted with the recipe, so the prices are usually here before the first tap.
  // A failed load (loadCatalog forgets it) is tried again when the sheet opens.
  useEffect(() => {
    if (catalog) return;
    let active = true;
    loadCatalog()
      .then((loaded) => {
        if (!active) return;
        setCatalog(loaded);
        setCatalogFailed(false);
      })
      .catch((error) => {
        console.error('Error loading the plans:', error);
        if (active) setCatalogFailed(true);
      });
    return () => {
      active = false;
    };
  }, [open, catalog]);

  // One event per opening; each opening starts on the Premium card again.
  useEffect(() => {
    if (!open) {
      openTracked.current = false;
      return;
    }
    if (openTracked.current) return;
    openTracked.current = true;
    setShowOthers(false);
    setLeaving(null);
    trackEvent('upgrade_sheet_opened', { source, planId, ...(recipeId ? { recipeId } : {}) });
  }, [open, source, planId, recipeId]);

  const dismiss = (method: DismissMethod) => {
    trackEvent('upgrade_sheet_dismissed', { source, method });
    onClose();
  };

  // The Link navigates to checkout; the sheet stays up with a spinner until the page changes.
  const choose = (option: SheetOption) => {
    setLeaving(option);
    trackEvent('paywall_option_selected', { source: PAYWALL_SOURCE, option, entry: source, planId });
  };

  const revealOthers = () => {
    trackEvent('upgrade_sheet_other_options', { source });
    setShowOthers(true);
    requestAnimationFrame(() => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      othersRef.current?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
      othersRef.current?.focus({ preventScroll: true });
    });
  };

  const premium = catalog?.premium ?? null;
  const pack = catalog?.pack ?? null;
  const annual = premium ? annualBreakdown(premium) : null;
  const monthlyPrice = premium ? formatBRL(premium.cost) : null;
  const hasOthers = Boolean((annual && premium?.annualCost) || pack);
  // Without the catalog the recipe count is unknown, so that one bullet is left out.
  const bullets = premium?.recipeCount
    ? OFFER_COPY.premium.bullets(premium.recipeCount)
    : OFFER_COPY.premium.bullets(0).slice(1);

  const spinner = (option: SheetOption) =>
    leaving === option ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null;

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        if (!next) dismiss('backdrop');
      }}
    >
      <Dialog.Portal>
        {/* z-[60]: above RecipeOptionsModal (z-50), which the options gate opens it from */}
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-gray-950/60 motion-safe:data-[state=open]:animate-overlay-in motion-safe:data-[state=closed]:animate-overlay-out" />
        <Dialog.Content
          ref={contentRef}
          onOpenAutoFocus={(event) => {
            // Focus the sheet itself, so a screen reader starts at the title rather than on "Assinar".
            event.preventDefault();
            contentRef.current?.focus();
          }}
          onEscapeKeyDown={(event) => {
            event.preventDefault();
            dismiss('escape');
          }}
          onPointerDownOutside={(event) => {
            event.preventDefault();
            dismiss('backdrop');
          }}
          className="fixed inset-x-0 bottom-0 z-[60] flex max-h-[92dvh] flex-col rounded-t-[28px] bg-white shadow-[0_-16px_48px_-16px_rgb(0_0_0/0.35)] outline-none sm:inset-0 sm:m-auto sm:h-fit sm:max-h-[90dvh] sm:w-[calc(100%-2rem)] sm:max-w-md sm:rounded-3xl motion-safe:data-[state=open]:animate-sheet-in motion-safe:data-[state=closed]:animate-sheet-out sm:motion-safe:data-[state=open]:animate-dialog-in sm:motion-safe:data-[state=closed]:animate-dialog-out"
        >
          <div className="min-h-0 overflow-y-auto overscroll-contain px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-7 sm:px-7 sm:pb-5 sm:pt-8">
            <Dialog.Title className="text-[1.375rem] font-bold leading-tight tracking-tight text-gray-900">
              {SHEET_COPY.title}
            </Dialog.Title>
            <Dialog.Description className="mt-2 text-[0.9375rem] leading-relaxed text-gray-600">
              {SHEET_COPY.text}
            </Dialog.Description>

            {/* The Premium card from /plans, without its own button: the sheet has one primary button. */}
            <article className={`${CARD_FEATURED} mt-6 flex flex-col gap-4 p-5`}>
              <CardHead name={OFFER_COPY.premium.name} tagline={OFFER_COPY.premium.tagline} badge={OFFER_COPY.premium.badge} />
              {monthlyPrice ? (
                <Price amount={monthlyPrice} unit="/mês" line="Renova todo mês. Cancele quando quiser." />
              ) : !catalogFailed ? (
                <div aria-hidden="true" className="flex flex-col gap-2">
                  <span className="h-9 w-36 animate-pulse rounded-lg bg-gray-100" />
                  <span className="h-4 w-56 animate-pulse rounded bg-gray-100" />
                </div>
              ) : null}
              <Bullets items={bullets} />
            </article>

            <div className="mt-5 flex flex-col gap-3">
              <Link
                href={CHECKOUT_HREF.premium_monthly}
                onClick={() => choose('premium_monthly')}
                aria-busy={leaving === 'premium_monthly'}
                className={BTN_PRIMARY}
              >
                {spinner('premium_monthly')}
                {SHEET_COPY.primary(monthlyPrice)}
              </Link>
              {showOthers ? null : !(catalogFailed || (catalog && !hasOthers)) ? (
                <button type="button" onClick={revealOthers} className={BTN_SECONDARY}>
                  {SHEET_COPY.secondary}
                </button>
              ) : (
                // No prices, or nothing else on sale: the plans page has it all
                <Link href="/plans" onClick={() => trackEvent('upgrade_sheet_other_options', { source, to: 'plans' })} className={BTN_SECONDARY}>
                  {SHEET_COPY.secondary}
                </Link>
              )}
            </div>

            {/* The rest of the /plans offer, in place */}
            {showOthers && (
              <div
                ref={othersRef}
                tabIndex={-1}
                aria-label="Outras opções"
                className="mt-5 flex flex-col gap-3 outline-none motion-safe:animate-fade-in"
              >
                {annual && premium?.annualCost ? (
                  <article className={`${CARD} flex flex-col gap-4 p-5`}>
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <h3 className="font-bold text-gray-900">Premium anual</h3>
                        <p className="mt-1 text-sm font-medium text-secondary">
                          {annual.perMonth} por mês · {annual.savingPercent}% de desconto
                        </p>
                      </div>
                      <p className="shrink-0 text-right">
                        <span className="text-xl font-extrabold tabular-nums tracking-tight text-gray-900">
                          {formatBRL(premium.annualCost)}
                        </span>
                        <span className="text-sm font-medium text-gray-500">/ano</span>
                      </p>
                    </div>
                    <Link
                      href={CHECKOUT_HREF.premium_annual}
                      onClick={() => choose('premium_annual')}
                      aria-busy={leaving === 'premium_annual'}
                      className={BTN_SECONDARY}
                    >
                      {spinner('premium_annual')}
                      Assinar Premium anual
                    </Link>
                  </article>
                ) : null}

                {pack && (
                  <article className={`${CARD} flex flex-col gap-4 p-5`}>
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <h3 className="font-bold text-gray-900">{pack.name}</h3>
                        <p className="mt-1 text-sm text-gray-500">{OFFER_COPY.pack.tagline}</p>
                      </div>
                      <p className="shrink-0 text-right">
                        <span className="block text-xl font-extrabold tabular-nums tracking-tight text-gray-900">
                          {formatBRL(pack.cost)}
                        </span>
                        <span className="text-sm font-medium text-gray-500">pago uma vez</span>
                      </p>
                    </div>
                    <Link
                      href={CHECKOUT_HREF.pack10}
                      onClick={() => choose('pack10')}
                      aria-busy={leaving === 'pack10'}
                      className={BTN_SECONDARY}
                    >
                      {spinner('pack10')}
                      {packLeft > 0 ? 'Comprar outro pacote' : 'Comprar pacote'}
                    </Link>
                  </article>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={() => dismiss('agora_nao')}
              className="mt-2 inline-flex min-h-[48px] w-full items-center justify-center rounded-xl text-sm font-semibold text-gray-500 transition-colors duration-150 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              {SHEET_COPY.escape}
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
