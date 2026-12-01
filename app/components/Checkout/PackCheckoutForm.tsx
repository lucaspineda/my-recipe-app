'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { Loader2, Lock } from 'lucide-react';
import { useUserAuth } from '../../hooks/userAuth';
import { billingErrorMessage, postBilling } from '../../lib/billingApi';
import { trackEvent } from '../../lib/analytics';
import { formatBRL } from '../../lib/offer';
import { Plan, User } from '../../types';
import { CARD_ELEMENT_OPTIONS, PixContactLine } from './CheckoutForm';
import { BTN_PRIMARY, CARD } from '../Card/offerStyles';
import { useCardFormEvents } from './cardFormEvents';

interface PackCheckoutFormProps {
  plan: Plan;
  user: User;
  openedAt: number;
}

type PackResult =
  | { status: 'succeeded'; paymentIntentId: string }
  | { status: 'processing'; paymentIntentId: string }
  | { status: 'requires_action'; paymentIntentId: string; clientSecret: string };

// "Pacote 10 receitas": one card payment. The server creates the payment, the card is confirmed here
// (3-D Secure included), then the server checks it with Stripe and adds the recipes.
export default function PackCheckoutForm({ plan, user, openedAt }: PackCheckoutFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const router = useRouter();
  const { getUser } = useUserAuth();
  const cardEvents = useCardFormEvents(openedAt, { planId: plan.id, kind: 'pack' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // A declined card can be retried on the same payment instead of starting a new one.
  const pending = useRef<{ clientSecret: string; paymentIntentId: string } | null>(null);

  const fail = (message: string, event: string, metadata: Record<string, unknown> = {}) => {
    setError(message);
    trackEvent(event, { planId: plan.id, kind: 'pack', ...metadata });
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
      trackEvent('checkout_started', { planId: plan.id, planName: plan.name, kind: 'pack' });

      if (!pending.current) {
        pending.current = await postBilling<{ clientSecret: string; paymentIntentId: string }>('pack-payment', {
          planId: plan.id,
        });
      }
      const { clientSecret, paymentIntentId } = pending.current;

      const { error: stripeError } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: { card: cardElement, billing_details: { email: user.email } },
      });
      if (stripeError) {
        // Already paid (a retry after a timeout, say): let the server finish it.
        if (stripeError.code !== 'payment_intent_unexpected_state') {
          fail(stripeError.message || 'Seu cartão foi recusado. Tente outro cartão.', 'checkout_card_error', {
            error: stripeError.message,
            code: stripeError.decline_code ?? stripeError.code ?? null,
          });
          return;
        }
      }

      const result = await postBilling<PackResult>('complete-pack', { paymentIntentId });
      if (result.status !== 'succeeded') {
        fail(
          result.status === 'processing'
            ? 'Seu pagamento está sendo processado. As receitas aparecem assim que ele for confirmado.'
            : 'Seu banco ainda não confirmou o pagamento. Tente de novo.',
          'checkout_error',
          { error: `status_${result.status}` },
        );
        return;
      }

      trackEvent('checkout_completed', { planId: plan.id, planName: plan.name, kind: 'pack', paymentIntentId });
      pending.current = null;
      await getUser();
      router.push('/plans/thank-you?kind=pack');
    } catch (err: any) {
      console.error('Pack checkout error:', err);
      const status = err?.response?.status ?? null;
      if (status === 402) {
        fail(billingErrorMessage(err, 'Seu cartão foi recusado. Tente outro cartão.'), 'checkout_declined', {
          code: err?.response?.data?.code ?? 'unknown',
        });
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
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Cartão de crédito</label>
          <div className="border border-gray-300 rounded-lg p-4 focus-within:border-secondary focus-within:ring-1 focus-within:ring-secondary transition-colors">
            <CardElement options={CARD_ELEMENT_OPTIONS} {...cardEvents} />
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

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
          ) : (
            `Pagar ${formatBRL(plan.cost)}`
          )}
        </button>

        <div className="flex items-center justify-center gap-2 mt-4 text-gray-400">
          <Lock className="w-3.5 h-3.5" />
          <span className="text-xs">Pagamento único, seguro pelo Stripe. Sem assinatura.</span>
        </div>
      </form>

      <PixContactLine />
    </div>
  );
}
