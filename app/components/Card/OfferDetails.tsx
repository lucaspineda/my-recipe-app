'use client';

import { Lock } from 'lucide-react';
import { OFFER_COPY } from '../../lib/offer';
import { PIX_SUPPORT_WHATSAPP } from '../../lib/billingApi';
import { TEXT_LINK } from './offerStyles';

const PIX_LINK = `${PIX_SUPPORT_WHATSAPP}?text=${encodeURIComponent('Olá, gostaria de pagar com Pix')}`;

// Under the plan cards on /plans and /plans-public, on the cards' left line.
export function OfferTrust() {
  return (
    <div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between md:gap-6">
      <p className="flex flex-col gap-y-1 text-sm text-gray-600 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2">
        {OFFER_COPY.trust.map((item, i) => (
          <span key={item} className="inline-flex items-center gap-2 sm:whitespace-nowrap">
            {i === 0 ? (
              <Lock className="h-3.5 w-3.5 flex-shrink-0 text-gray-500" aria-hidden="true" />
            ) : (
              <span className="hidden text-gray-300 sm:inline" aria-hidden="true">
                ·
              </span>
            )}
            {item}
          </span>
        ))}
      </p>
      <p className="text-sm text-gray-600">
        Prefere Pix?{' '}
        <a href={PIX_LINK} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-[44px] items-center ${TEXT_LINK}`}>
          Fale com a gente no WhatsApp
        </a>
      </p>
    </div>
  );
}

// Only answers that are true today. The plan's "Peça o reembolso em até 7 dias" waits for a refund
// policy in the terms (see docs/new-offer.md).
const FAQ = [
  {
    q: 'Posso cancelar?',
    a: 'Sim, a qualquer momento em Meu Plano, no menu: toque em "Cancelar meu plano". Você continua Premium até o fim do período pago.',
  },
  {
    q: 'O pacote expira?',
    a: 'Não. As receitas do pacote ficam na sua conta até você usar, e as 3 receitas grátis do mês continuam chegando.',
  },
  {
    q: 'Posso pagar com Pix?',
    a: 'Por enquanto, o pagamento no site é só por cartão. Se preferir Pix, fale com a gente no WhatsApp.',
  },
];

// The buyer's last questions, answers open on load.
export function OfferFaq() {
  return (
    <section aria-labelledby="offer-faq-title" className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-5">
      <div>
        <h2 id="offer-faq-title" className="text-xl font-bold text-gray-900">
          Perguntas frequentes
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          Outra dúvida?{' '}
          <a href={PIX_SUPPORT_WHATSAPP} target="_blank" rel="noopener noreferrer" className={TEXT_LINK}>
            Fale com a gente
          </a>
        </p>
      </div>
      <div className="md:col-span-2">
        {FAQ.map(({ q, a }) => (
          <div key={q} className="border-b border-gray-200 py-5 first:pt-0 last:border-b-0">
            <h3 className="font-semibold text-gray-900">{q}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
