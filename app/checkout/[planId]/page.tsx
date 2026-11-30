'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { Elements } from '@stripe/react-stripe-js';
import { useUserStore } from '../../store/user';
import { BillingInterval, Plan } from '../../types';
import { trackPageVisit } from '../../lib/analytics';
import { PREMIUM_PLAN_ID, intervalFrom, loadCatalog } from '../../lib/offer';
import CheckoutForm from '../../components/Checkout/CheckoutForm';
import PackCheckoutForm from '../../components/Checkout/PackCheckoutForm';
import OrderSummary from '../../components/Checkout/OrderSummary';
import { stripePromise } from '../../components/Checkout/cardFormEvents';
import { ArrowLeft } from 'lucide-react';
import { BTN_SECONDARY, CARD } from '../../components/Card/offerStyles';

// /checkout/2 (Premium monthly), /checkout/2?interval=year (Premium yearly), /checkout/4 (the pack).
export default function CheckoutPage() {
  const { planId } = useParams<{ planId: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user } = useUserStore();
  const [plan, setPlan] = useState<Plan | null>(null);
  const [loading, setLoading] = useState(true);
  // When the checkout page opened, for the card form's load timing.
  const [openedAt] = useState(() => performance.now());
  // Decided once, when the plan loads: the payment this page takes makes the account Premium, and the form
  // must not turn into "Você já tem o Premium" while it moves on to the thank-you page.
  const [startedPremium, setStartedPremium] = useState<boolean | null>(null);

  const isPack = plan?.kind === 'pack';
  // The yearly price only when the plan has one.
  const interval: BillingInterval = intervalFrom(searchParams.get('interval')) === 'year' && plan?.annualCost ? 'year' : 'month';

  useEffect(() => {
    trackPageVisit('checkout');
  }, []);

  useEffect(() => {
    if (!user) return;
    loadCatalog()
      .then((catalog) => {
        const found = catalog.all.find((p) => p.id === Number(planId) && !p.hidden && p.cost > 0);
        if (found) setPlan(found);
        else router.push('/plans');
      })
      .catch((e) => {
        console.error('Error fetching plan:', e);
        router.push('/plans');
      })
      .finally(() => setLoading(false));
  }, [user, planId, router]);

  const premiumNow = !isPack && Number(user?.plan?.planId) >= PREMIUM_PLAN_ID;
  useEffect(() => {
    if (plan && user && startedPremium === null) setStartedPremium(premiumNow);
  }, [plan, user, startedPremium, premiumNow]);

  if (!user || loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-secondary" />
      </div>
    );
  }

  if (!plan) return null;

  const alreadyPremium = startedPremium ?? premiumNow;

  return (
    <div className="min-h-screen">
      <div className="mx-auto w-full max-w-4xl px-4 py-8 md:px-6 md:py-12">
        <Link
          href="/plans"
          className="-ml-1 mb-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg px-1 text-sm text-gray-600 no-underline transition-colors hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Voltar para planos
        </Link>

        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900 mb-8">
          {isPack ? 'Comprar pacote' : 'Finalizar assinatura'}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-5 md:gap-6 items-start">
          <div className="md:col-span-3">
            {alreadyPremium ? (
              <div className={`${CARD} p-6 md:p-8`}>
                <p className="font-semibold text-gray-900 mb-2">Você já tem o {user.plan.name}.</p>
                <p className="text-sm text-gray-600 mb-5">
                  Para mudar a forma de pagamento ou cancelar, veja a página de planos.
                </p>
                <Link href="/plans" className={BTN_SECONDARY}>
                  Ver meu plano
                </Link>
              </div>
            ) : (
              <Elements stripe={stripePromise} options={{ locale: 'pt-BR' }}>
                {isPack ? (
                  <PackCheckoutForm plan={plan} user={user} openedAt={openedAt} />
                ) : (
                  <CheckoutForm plan={plan} user={user} interval={interval} openedAt={openedAt} />
                )}
              </Elements>
            )}
          </div>

          <div className="md:col-span-2">
            <OrderSummary plan={plan} interval={isPack ? null : interval} />
          </div>
        </div>
      </div>
    </div>
  );
}
