'use client';
import React, { useEffect, useRef, useState } from 'react';
import OfferCards, { IntervalSwitch, OfferOption } from '../components/Card/PlansCard';
import { OfferFaq, OfferTrust } from '../components/Card/OfferDetails';
import { WRAP } from '../components/Card/offerStyles';
import { trackEvent, trackPageVisit } from '../lib/analytics';
import { Catalog, OFFER_COPY, loadCatalog } from '../lib/offer';
import { BillingInterval } from '../types';

// The plans for visitors who aren't signed in (linked from signup). Every button leads to signup.
export default function PublicPlans() {
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [failed, setFailed] = useState(false);
  const [interval, setBillingInterval] = useState<BillingInterval>('month');
  const viewTracked = useRef(false);

  useEffect(() => {
    trackPageVisit('plans-public');
    loadCatalog()
      .then(setCatalog)
      .catch((e) => {
        console.error('Error getting plans:', e);
        setFailed(true);
      });
  }, []);

  useEffect(() => {
    if (!catalog || viewTracked.current) return;
    viewTracked.current = true;
    trackEvent('paywall_viewed', { source: 'plans_public' });
  }, [catalog]);

  const handleChoose = (option: OfferOption) => {
    trackEvent('paywall_option_selected', { source: 'plans_public', option, method: 'card' });
  };

  return (
    <div className="min-h-screen">
      <main className={`${WRAP} flex flex-col gap-10 py-10 md:gap-12 md:py-16`}>
        <header className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-8">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-gray-900 md:text-[2.75rem]">{OFFER_COPY.title}</h1>
            <p className="mt-3 text-lg text-gray-600">{OFFER_COPY.subtitle}</p>
          </div>
          {catalog?.premium && <IntervalSwitch premium={catalog.premium} value={interval} onChange={setBillingInterval} />}
        </header>

        {catalog ? (
          <OfferCards catalog={catalog} interval={interval} onChoose={handleChoose} />
        ) : failed ? (
          <p className="text-gray-600">Não conseguimos carregar os planos. Atualize a página.</p>
        ) : (
          <div className="flex justify-center py-16" aria-label="Carregando planos">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-secondary" />
          </div>
        )}

        <OfferTrust />
        <OfferFaq />
      </main>
    </div>
  );
}
