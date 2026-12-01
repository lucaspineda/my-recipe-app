'use client';

import { BillingInterval, Plan } from '../../types';
import { Check, Package, Sparkles } from 'lucide-react';
import { OFFER_COPY, annualBreakdown, formatBRL } from '../../lib/offer';
import { CARD } from '../Card/offerStyles';

interface OrderSummaryProps {
  plan: Plan;
  /** null for the pack, which is paid once */
  interval: BillingInterval | null;
}

export default function OrderSummary({ plan, interval }: OrderSummaryProps) {
  const isPack = interval === null;
  const yearly = interval === 'year' && Boolean(plan.annualCost);
  const PlanIcon = isPack ? Package : Sparkles;
  const bullets = isPack
    ? OFFER_COPY.pack.bullets(plan.recipeCount ?? 10)
    : OFFER_COPY.premium.bullets(plan.recipeCount ?? 40);
  const total = yearly ? (plan.annualCost as number) : plan.cost;
  const annual = yearly ? annualBreakdown(plan) : null;

  return (
    <div className={`${CARD} p-6 md:p-8`}>
      <h2 className="text-lg font-semibold text-gray-900 mb-6">Resumo</h2>

      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
          <PlanIcon className="w-5 h-5 text-secondary" />
        </div>
        <div>
          <p className="font-semibold text-gray-900">{plan.name}</p>
          <p className="text-sm text-gray-500">
            {isPack ? 'Pagamento único' : yearly ? 'Assinatura anual' : 'Assinatura mensal'}
          </p>
        </div>
      </div>

      <div className="border-t border-gray-100 pt-4 mb-6">
        <p className="text-sm font-medium text-gray-700 mb-3">Inclui:</p>
        <ul className="space-y-2">
          {bullets.map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <Check className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
              <span className="text-sm text-gray-600">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-gray-100 pt-4">
        <div className="flex justify-between items-center">
          <span className="text-gray-600">{isPack ? 'Total' : yearly ? 'Total por ano' : 'Total por mês'}</span>
          <span className="text-xl font-bold text-gray-900">{formatBRL(total)}</span>
        </div>
        {annual && <p className="text-sm text-secondary mt-1 text-right">{annual.perMonth} por mês</p>}
        <p className="text-xs text-gray-400 mt-2">
          {isPack
            ? 'Paga uma vez. Sem assinatura, as receitas não expiram.'
            : `Renova ${yearly ? 'todo ano' : 'todo mês'}. Cancele quando quiser em Meu Plano, no menu; o Premium continua até o fim do período pago.`}
        </p>
      </div>
    </div>
  );
}
