'use client';
import React, { useEffect, useRef, useState } from 'react';
import { Timestamp } from 'firebase/firestore';
import OfferCards, { IntervalSwitch, OfferOption } from '../components/Card/PlansCard';
import { OfferFaq, OfferTrust } from '../components/Card/OfferDetails';
import { CARD, WRAP } from '../components/Card/offerStyles';
import { BillingInterval } from '../types';
import { useUserAuth } from '../hooks/userAuth';
import { useUserStore } from '../store/user';
import Modal from '../components/Modal/Modal';
import Button from '../components/Button/Button';
import { formatDate } from '../utils/date';
import { trackEvent, trackPageVisit } from '../lib/analytics';
import { billingErrorMessage, postBilling } from '../lib/billingApi';
import { Catalog, OFFER_COPY, PACK_PLAN_ID, PREMIUM_PLAN_ID, loadCatalog } from '../lib/offer';

const OPTION_PLAN: Record<OfferOption, number> = {
  free: 1,
  premium_monthly: PREMIUM_PLAN_ID,
  premium_annual: PREMIUM_PLAN_ID,
  pack10: PACK_PLAN_ID,
};

export default function Plans() {
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [catalogFailed, setCatalogFailed] = useState(false);
  const [interval, setBillingInterval] = useState<BillingInterval>('month');
  const { user } = useUserStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [cancelError, setCancelError] = useState<string | null>(null);
  const { getUser } = useUserAuth();
  const viewTracked = useRef(false);

  useEffect(() => {
    trackPageVisit('plans-private');
  }, []);

  useEffect(() => {
    if (!user) return;
    loadCatalog()
      .then(setCatalog)
      .catch((e) => {
        console.log('Error getting plans:', e);
        setCatalogFailed(true);
      });
  }, [user]);

  useEffect(() => {
    if (!catalog || !user || viewTracked.current) return;
    viewTracked.current = true;
    trackEvent('paywall_viewed', { source: 'plans', planId: Number(user.plan?.planId) || 1 });
  }, [catalog, user]);

  const handleChoose = (option: OfferOption) => {
    const planId = OPTION_PLAN[option];
    const plan = catalog?.all.find((p) => p.id === planId);
    trackEvent('paywall_option_selected', { source: 'plans', option, method: 'card' });
    // Kept so the series goes on from before the new offer.
    trackEvent('select_plan_btn_clicked', {
      planId,
      planName: plan?.name,
      planCost: option === 'premium_annual' ? plan?.annualCost : plan?.cost,
      interval: option === 'premium_annual' ? 'year' : option === 'pack10' ? 'once' : 'month',
    });
  };

  const handlePlanCanceling = async () => {
    setLoading(true);
    setCancelError(null);
    try {
      // Cancels in Stripe at the end of the paid period; the backend also marks plan.toBeCanceled.
      await postBilling<{ cancelAt: string | null }>('cancel');
      trackEvent('subscription_cancel_requested', { planId: user.plan.planId });
      await getUser();
      setModalOpen(false);
    } catch (e) {
      console.log('Error canceling plan:', e);
      setCancelError(
        billingErrorMessage(e, 'Não conseguimos cancelar agora. Tente de novo ou fale com o suporte no WhatsApp.'),
      );
    } finally {
      setLoading(false);
    }
  };

  const formattedDate = formatDate(user?.plan.expiresAt as Timestamp);
  const premiumEndsOn = formatDate((user?.billing?.cancelAt ?? user?.plan.expiresAt) as Timestamp);

  // Full height, so the footer isn't on screen first and then pushed away by the plans
  if (!user) return <div className="min-h-screen" />;

  const showSwitch = Boolean(catalog?.premium && Number(user.plan?.planId) !== PREMIUM_PLAN_ID);

  return (
    <div className="min-h-screen">
      <main className={`${WRAP} flex flex-col gap-10 py-10 md:gap-12 md:py-14`}>
        <header className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-8">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-gray-900 md:text-[2.75rem]">{OFFER_COPY.title}</h1>
            <p className="mt-3 text-lg text-gray-600">{OFFER_COPY.subtitle}</p>
          </div>
          {showSwitch && catalog?.premium && (
            <IntervalSwitch premium={catalog.premium} value={interval} onChange={setBillingInterval} />
          )}
        </header>

        {catalog ? (
          <OfferCards catalog={catalog} interval={interval} user={user} onChoose={handleChoose} />
        ) : catalogFailed ? (
          <p className="text-gray-600">Não conseguimos carregar os planos. Atualize a página.</p>
        ) : (
          <div className="flex justify-center py-16" aria-label="Carregando planos">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-secondary" />
          </div>
        )}

        <OfferTrust />

        {/* Cancel: right under the plans, where the FAQ sends people */}
        {user.plan.planId !== 1 && !user.plan.toBeCanceled && (
          <section aria-labelledby="cancel-title" className={`${CARD} flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between`}>
            <div>
              <h2 id="cancel-title" className="font-semibold text-gray-900">
                Cancelar plano
              </h2>
              <p className="mt-1 text-sm text-gray-600">
                Seu plano continua até o fim do período já pago. Depois disso, você volta para o plano Básico.
              </p>
            </div>
            <button
              onClick={() => setModalOpen(true)}
              className="inline-flex min-h-[44px] items-center self-start rounded-lg px-1 text-sm font-semibold text-red-600 underline decoration-red-200 underline-offset-4 transition-colors hover:decoration-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 md:self-auto"
            >
              Cancelar meu plano
            </button>
          </section>
        )}

        {user.plan.planId !== 1 && user.plan.toBeCanceled && (
          <section aria-labelledby="canceled-title" className={`${CARD} p-6`}>
            <h2 id="canceled-title" className="font-semibold text-gray-900">
              Assinatura cancelada
            </h2>
            <p className="mt-1 text-sm text-gray-600">
              {premiumEndsOn
                ? `Seu ${user.plan.name} continua até ${premiumEndsOn}. Depois disso, você volta para o plano Básico.`
                : 'Você volta para o plano Básico no fim do período já pago.'}
            </p>
          </section>
        )}

        <OfferFaq />

        {/* Cancel Modal */}
        <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)}>
          <p className="font-medium">Confirmar Cancelamento de Plano</p>
          <p className="font-normal mt-2">
            Tem certeza que deseja cancelar seu plano? Você ainda terá acesso as funcionalidades do seu plano até dia{' '}
            {formattedDate}
          </p>
          {cancelError && <p className="text-sm text-red-600 mt-3">{cancelError}</p>}
          <div className="flex gap-4 mt-4">
            <Button color="bg-red-500" loading={loading} onClick={handlePlanCanceling}>
              Cancelar Plano
            </Button>
            <Button onClick={() => setModalOpen(false)}>Voltar</Button>
          </div>
        </Modal>
      </main>
    </div>
  );
}
