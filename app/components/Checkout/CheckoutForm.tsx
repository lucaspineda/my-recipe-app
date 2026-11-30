'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useUserAuth } from '../../hooks/userAuth';
import { PIX_SUPPORT_WHATSAPP, billingErrorMessage, postBilling } from '../../lib/billingApi';
import { BillingInterval, Plan, User } from '../../types';
import { trackEvent } from '../../lib/analytics';
import { formatBRL } from '../../lib/offer';
import { BTN_PRIMARY, CARD, TEXT_LINK } from '../Card/offerStyles';
import { useCardFormEvents } from './cardFormEvents';
import { Loader2, Lock } from 'lucide-react';

export const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      fontSize: '16px',
      color: '#1f2937',
      '::placeholder': { color: '#9ca3af' },
    },
    invalid: { color: '#ef4444' },
  },
  hidePostalCode: true,
};

// Checkout takes cards only; Pix goes through the support WhatsApp for now.
export function PixContactLine() {
  return (
    <div className="mt-6 pt-6 border-t border-gray-100 text-center">
      <p className="text-sm text-gray-500">
        Prefere pagar com PIX?{' '}
        <a
          href={`${PIX_SUPPORT_WHATSAPP}?text=Ol%C3%A1%2C%20gostaria%20de%20pagar%20com%20PIX`}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex min-h-[44px] items-center ${TEXT_LINK}`}
        >
          Entre em contato com nosso suporte
        </a>
      </p>
    </div>
  );
}

interface CheckoutFormProps {
  plan: Plan;
  user: User;
  interval?: BillingInterval;
  openedAt: number;
}

export default function CheckoutForm({ plan, user, interval = 'month', openedAt }: CheckoutFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const router = useRouter();
  const { getUser } = useUserAuth();
  const cardEvents = useCardFormEvents(openedAt, { planId: plan.id, interval });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  type CheckoutResult =
    | { status: 'active'; subscriptionId: string }
    | { status: 'requires_action'; subscriptionId: string; clientSecret: string };

  const fail = (message: string, event: string, metadata: Record<string, unknown> = {}) => {
    setError(message);
    trackEvent(event, { planId: plan.id, interval, ...metadata });
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    const cardElement = elements.getElement(CardElement);
    if (!cardElement) return;

    setLoading(true);
    setError(null);

    try {
      trackEvent('checkout_started', { planId: plan.id, planName: plan.name, interval });

      // Step 1: SetupIntent for the user's Stripe customer
      const { clientSecret, customerId } = await postBilling<{ clientSecret: string; customerId: string }>('setup-intent');

      // Step 2: Save the card with Stripe
      const { error: stripeError, setupIntent } = await stripe.confirmCardSetup(clientSecret, {
        payment_method: {
          card: cardElement,
          billing_details: {
            email: user.email,
          },
        },
      });

      if (stripeError) {
        fail(stripeError.message || 'Erro ao processar o cartão', 'checkout_card_error', { error: stripeError.message });
        return;
      }

      // Step 3: Create the subscription. The server picks the price from the plan id and charges the first month.
      let result = await postBilling<CheckoutResult>('confirm-subscription', {
        customerId,
        paymentMethodId: setupIntent.payment_method,
        planId: plan.id,
        interval,
      });

      // Step 4 (only if the bank asks for 3-D Secure): confirm with the bank, then let the server check it.
      if (result.status === 'requires_action') {
        trackEvent('checkout_3ds_required', { planId: plan.id });
        const { error: actionError } = await stripe.confirmCardPayment(result.clientSecret);
        if (actionError) {
          fail(
            actionError.message || 'Seu banco não confirmou o pagamento. Tente de novo ou use outro cartão.',
            'checkout_card_error',
            { error: actionError.message, step: '3ds' },
          );
          return;
        }
        result = await postBilling<CheckoutResult>('complete-subscription', { subscriptionId: result.subscriptionId });
      }

      if (result.status !== 'active') {
        fail('Seu pagamento ainda não foi confirmado. Tente de novo em alguns segundos.', 'checkout_error', {
          error: `status_${result.status}`,
        });
        return;
      }

      trackEvent('checkout_completed', {
        planId: plan.id,
        planName: plan.name,
        interval,
        subscriptionId: result.subscriptionId,
      });

      // The server already saved the new plan; reload it before showing the thank-you page.
      await getUser();
      router.push(`/plans/thank-you?kind=${interval === 'year' ? 'premium_annual' : 'premium'}`);
    } catch (err: any) {
      console.error('Checkout error:', err);
      const status = err?.response?.status ?? null;
      if (status === 402) {
        fail(
          billingErrorMessage(err, 'Seu cartão foi recusado. Tente outro cartão ou pague com Pix.'),
          'checkout_declined',
          { code: err?.response?.data?.code ?? 'unknown' },
        );
        return;
      }
      const message = billingErrorMessage(err, 'Não conseguimos concluir o pagamento agora. Tente de novo em alguns segundos.');
      fail(message, 'checkout_error', { error: message, status, code: err?.response?.data?.code ?? null });
    }
  };

  return (
    <div className={`${CARD} p-6 md:p-8`}>
      <h2 className="text-lg font-semibold text-gray-900 mb-6">Dados do pagamento</h2>

      <form onSubmit={handleSubmit}>
        {/* Card Input */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Cartão de crédito</label>
          <div className="border border-gray-300 rounded-lg p-4 focus-within:border-secondary focus-within:ring-1 focus-within:ring-secondary transition-colors">
            <CardElement options={CARD_ELEMENT_OPTIONS} {...cardEvents} />
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={!stripe || loading}
          className={BTN_PRIMARY}
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Processando...
            </>
          ) : interval === 'year' && plan.annualCost ? (
            `Assinar por ${formatBRL(plan.annualCost)}/ano`
          ) : (
            `Assinar por ${formatBRL(plan.cost)}/mês`
          )}
        </button>

        {/* Security badge */}
        <div className="flex items-center justify-center gap-2 mt-4 text-gray-400">
          <Lock className="w-3.5 h-3.5" />
          <span className="text-xs">Pagamento seguro processado pelo Stripe</span>
        </div>
      </form>

      <PixContactLine />
    </div>
  );
}
