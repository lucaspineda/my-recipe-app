'use client';

import Link from 'next/link';
import React, { Suspense, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { trackPageVisit } from '../../lib/analytics';
import { useUserStore } from '../../store/user';
import { CheckCircle2 } from 'lucide-react';
import { BTN_PRIMARY, CARD } from '../../components/Card/offerStyles';

// ?kind=pack | premium | premium_annual, set by the checkout forms.
function ThankYouContent() {
  const kind = useSearchParams().get('kind');
  const { user } = useUserStore();

  useEffect(() => {
    trackPageVisit('thank-you', { kind });
  }, [kind]);

  const recipes = typeof user?.plan?.recipeCount === 'number' ? user.plan.recipeCount : null;
  const detail =
    kind === 'pack'
      ? 'As receitas do pacote já estão na sua conta, cada uma com foto. Elas não expiram.'
      : 'Seu Premium já está ativo: foto em cada receita e refinar quando quiser.';

  return (
    <main className="mx-auto w-full max-w-lg px-4 py-12 md:py-20">
      <div className={`${CARD} p-6 md:p-8`}>
        <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-secondary/10" aria-hidden="true">
          <CheckCircle2 className="h-6 w-6 text-secondary" />
        </span>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900 mb-3">
          Pagamento confirmado! Suas receitas já estão liberadas.
        </h1>
        <p className="text-gray-600">{detail}</p>
        {recipes !== null && <p className="mt-2 font-semibold text-secondary">Você tem {recipes} receitas disponíveis.</p>}
        <div className="mt-8">
          <Link href="/recipe" className={BTN_PRIMARY}>
            Criar uma receita
          </Link>
        </div>
      </div>
    </main>
  );
}

const ThankYouPage: React.FC = () => (
  <Suspense fallback={null}>
    <ThankYouContent />
  </Suspense>
);

export default ThankYouPage;
