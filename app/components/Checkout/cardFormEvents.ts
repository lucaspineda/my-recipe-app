import { useEffect, useRef } from 'react';
import { loadStripe, type StripeError } from '@stripe/stripe-js';
import { trackEvent } from '../../lib/analytics';

// Loaded once per visit and shared by every checkout form.
export const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

const READY_TIMEOUT_MS = 10_000;

// Did Stripe's card field appear? Logs checkout_form_ready once the field is drawn, or
// checkout_form_load_error when Stripe.js doesn't load, the field fails to load, or it isn't drawn
// within 10 s. `ms` counts from when the checkout page opened. Only the plan and timing are sent.
export function useCardFormEvents(openedAt: number, meta: Record<string, unknown>) {
  const state = useRef<'waiting' | 'ready' | 'failed'>('waiting');
  const metaRef = useRef(meta);
  metaRef.current = meta;
  const ms = () => Math.round(performance.now() - openedAt);

  const fail = (error: string) => {
    if (state.current !== 'waiting') return;
    state.current = 'failed';
    trackEvent('checkout_form_load_error', { ...metaRef.current, error, ms: ms() });
  };

  useEffect(() => {
    let active = true;
    stripePromise
      .then((stripe) => {
        if (active && !stripe) fail('stripe_js_null');
      })
      .catch((e) => {
        if (active) fail(e?.message || 'stripe_js_failed');
      });
    const timer = setTimeout(() => fail('timeout'), READY_TIMEOUT_MS);
    return () => {
      active = false;
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    onReady: () => {
      if (state.current === 'ready') return;
      // A field that shows up after the 10 s timeout is logged too, marked late.
      const late = state.current === 'failed';
      state.current = 'ready';
      trackEvent('checkout_form_ready', { ...metaRef.current, ms: ms(), ...(late && { late: true }) });
    },
    onLoadError: (event: { error: StripeError }) =>
      fail(event.error?.message || event.error?.type || 'element_load_error'),
  };
}
