# New offer (revenue plan, change 5): what changes and how to put it live

The offer after this change:
- **Grátis:** R$0, 3 receitas por mês.
- **Premium (Recomendado):** R$9,90/mês or R$79,90/ano. 40 receitas por mês, a photo for every recipe, refinar.
- **Pacote 10 receitas:** R$6,90, paid once by card. Never expires, and each of its recipes comes with a photo.
- **Premium Plus:** no longer sold. Existing accounts on it keep working.

Code: web app (this repo) and backend (`recipe-app-server`, branch `claude/new-offer`).

## How it works

- **Catalog.** The pages read prices and recipe counts from the Firestore `plans` docs. The backend charges the
  Stripe price those docs name, never a price the browser sends. The copy lives in `app/lib/offer.ts`.
- **Yearly Premium.**
  - It's the same plan (`planId` 2) with a second, yearly Stripe price (`annualPriceId`). Every Premium check in
    the app keeps working.
  - Stripe bills it once a year, so the daily credits job (`/jobs/reset-free-credits`) refills it to 40 every
    30 days.
  - It's a card subscription that renews every year, not the one-off Pix payment the plan described. That
    reuses the existing renewal, failed-payment and cancel handling.
- **The pack.**
  - Payment: a Stripe PaymentIntent for the pack's one-off price, confirmed with the card field (3-D Secure
    included).
  - The backend adds the recipes once per payment, through a transaction on
    `users/{uid}/purchases/{paymentIntentId}`. It does this both when the browser reports the payment
    (`/subscription/complete-pack`) and on the `payment_intent.succeeded` webhook, whichever arrives first.
  - The recipes go into `plan.recipeCount`, and `plan.packRecipes` tracks how many are left. Neither touches
    `plan.updatedAt`, so the free reset keeps its date.
  - Which recipes get spent first:
    - **Free accounts spend the pack first.** Each of those recipes is saved with `photoIncluded: true` and gets
      its photo.
    - **Paid plans spend their monthly recipes first**, so the pack, which never expires, is kept.
  - The pack survives:
    - the monthly reset, with the free 3 added on top (2 pack recipes left become 5);
    - subscribing, where 40 are added on top;
    - renewals;
    - going back to Básico.
- **Existing subscribers.**
  - The R$9,99 price is listed in `legacyPriceIds`, so its renewals still find Premium. This covers the owner's
    test subscription, which ends on 26 Dec.
  - Accounts on Premium Plus are untouched. New Premium Plus checkouts are refused.
- **Firestore rules.** The browser may lower `plan.packRecipes`, never raise it. Only the backend adds pack
  recipes.

## Production changes, in this order

Ask the owner before each step.

1. **Stripe, live** (account `acct_1QVBgTHwruaG3Uql`):
   - On the live Premium product (the one that holds `price_1RISqVHwruaG3UqllSPXj13s`), add a **R$9,90 monthly**
     price and a **R$79,90 yearly** price.
   - Create a product "Pacote 10 receitas" with a **R$6,90 one-off** price. The card statement shows the
     account's usual descriptor, since a one-off payment doesn't use a product's descriptor.
   - On the live webhook `we_1RLF7LHwruaG3UqlnNrCgHw7`, check that **`payment_intent.succeeded`** is among its
     events, and add it if it isn't. Without it, a pack is still granted when the browser completes, but not
     when the browser closes right after paying.
   - Keep the R$9,99 price active. Archiving it wouldn't affect existing subscriptions, but nothing needs it
     gone.
   - Test mode already has the same three prices: `price_1UgdcmHwruaG3Uqlwr7iNgde` (monthly),
     `price_1UgdcnHwruaG3UqlSPizGUaD` (yearly) and `price_1UgdcoHwruaG3UqlZkLT61IW` (pack).
2. **Firestore rules:** `firebase deploy --only firestore:rules --project recipe-app-1bbdc`. This is backward
   compatible, since today's web app never writes `packRecipes`. It must be live before the web app, or a
   recipe paid with a pack credit fails to save its credit write.
3. **Backend:** deploy the `recipe-app-server` PR with `--no-traffic --tag newoffer`, smoke-test it, then shift
   traffic.
   - It works with today's web app and today's `plans` docs.
   - The reset job's new rules only apply to accounts with pack recipes or a yearly plan, and none exist yet.
4. **Web app:** deploy this PR with `--no-traffic --tag newoffer`, check it, then shift traffic.
   - With today's `plans` docs, it shows Grátis and Premium R$9,99 monthly: no yearly switch and no pack. It's
     safe to run before step 5.
5. **Firestore `plans` docs, last** (Admin SDK or console):
   - `7bkPW3AoFlHPcqXFD0oi` (id 2, Premium):
     - `cost: 9.9`
     - `priceId:` the new monthly live price
     - `annualPriceId:` the new yearly live price
     - `annualCost: 79.9`
     - `legacyPriceIds: ["price_1RISqVHwruaG3UqllSPXj13s"]`
     - `description: "40 receitas por mês, foto de cada receita, refinar"`
   - `3rXIHeKpxjbd8QtQ4XaI` (id 3, Premium Plus): `hidden: true`.
   - A new doc for the pack:
     `{ id: 4, kind: "pack", name: "Pacote 10 receitas", cost: 6.9, priceId: <live one-off price>, recipeCount: 10, recommended: false, description: "10 receitas com foto, paga uma vez" }`
   - `4GBCCFgrCAjbvhhKHGRd` (id 1, Básico): unchanged.
   - **Why last:** before the new web app, `/plans` lists every doc, so the pack would show as a fourth
     "monthly" plan.
   - **Rollback:** undo these docs first, then roll back the deploys.
6. **Check live:**
   - `/plans`, `/plans-public`, `/checkout/2`, `/checkout/2?interval=year` and `/checkout/4` load, and the card
     field draws.
   - The webhook deliveries return 200.
   - If the owner wants, one real pack purchase (R$6,90), then check `users/{uid}/purchases`.

**Env vars:** none new. The web app keeps the live `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`. The backend keeps
`stripe-secret-key` and `stripe-webhook-secret` from Secret Manager.

**Don't run** `scripts/reset-recipe-counts.js`. It predates packs and the daily job replaces it.

## Copy that differs from the plan, and why

- **No "Pix" promise.** Checkout takes cards only, and Pix goes through the support WhatsApp. Subtext: "Escolha
  como continuar. Pague com cartão de crédito." The trust line says "Cartão de crédito", with a "Prefere Pix?"
  WhatsApp link. Real Pix payments are a separate checklist item.
- **The rating is real but rounded.**
  - Source: the in-app survey, 138 ratings from 138 accounts, average 4,33, none from paid accounts (checked
    2026-11-28 in `survey_responses_view`).
  - It's shown as "Nota 4,3 de 5 em mais de 130 avaliações no app", so the count doesn't go stale.
  - Until PR #40, answering the survey earned +5 recipes.
- **Cancel path.** The plan said "Perfil › Meu plano". The real path is **Meu Plano** in the menu (desktop and
  mobile), then "Cancelar meu plano" on `/plans`. Cancelling is verified live (2026-11-26).
- **No refund line.** "Peça o reembolso em até 7 dias" is left out: the terms have no payment or refund section,
  and no refund flow exists.
  - Online purchases in Brazil carry a 7-day right of withdrawal (CDC art. 49) either way. That isn't legal
    advice.
  - Once the owner sets the policy, add it to `app/terms` and the FAQ in `app/components/Card/OfferDetails.tsx`.
- **"Mais opções parecidas" isn't listed as a Premium perk.** Every plan has it, so it appears on the Grátis
  card.
- The 3 Premium bullets and the pack line are otherwise the plan's own.

## Checkout events

Logged with `trackEvent`, on Premium monthly, Premium yearly and the pack alike. The plan fields are `planId` plus
`interval` (Premium) or `kind: "pack"`.

- `page_visit` (`pageName: "checkout"`) when the page opens.
- **`checkout_form_ready`** when Stripe's card field is drawn, with `ms` since the checkout page opened. It
  carries `late: true` if the field showed up after the 10-second limit below.
- **`checkout_form_load_error`**, at most once per visit, with `ms` and `error`:
  - `stripe_js_null` or Stripe.js's own message when Stripe.js doesn't load;
  - Stripe's message when the card field fails to load;
  - `timeout` when the field isn't drawn within 10 seconds.
- Then, as before: `checkout_started`, `checkout_3ds_required`, `checkout_card_error`, `checkout_declined`,
  `checkout_error`, `checkout_completed`.

The two form events add no card or personal data; `trackEvent` adds its usual account fields to every event. A
visitor who leaves within 10 seconds logs neither, so a `page_visit` with no `checkout_form_ready` after it is
the sign. Code: `app/components/Checkout/cardFormEvents.ts`.

## Known gaps

- A monthly subscriber can't switch to yearly yet: checkout answers "Você já tem uma assinatura ativa".
- Pack photos are allowed in the browser, the same way Premium photos are today. Server-side credits (B4) are
  still to come.
- Purchases aren't logged as `purchase_completed` events by the backend yet. The browser logs
  `checkout_completed` with `kind`/`interval`, and `paywall_viewed`/`paywall_option_selected` now use
  `source: plans | plans_public | limit`.
