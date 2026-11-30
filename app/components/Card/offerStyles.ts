// One card style and one button pair for the plans, checkout and thank-you screens.
// Buttons step up 1px on hover and sink on press (150ms in, 90ms press); nothing moves under reduced motion.
const BTN_BASE =
  'inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-6 text-sm font-semibold no-underline ' +
  'transition-[transform,background-color,border-color,box-shadow] duration-150 ease-out active:duration-[90ms] ' +
  'motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px motion-safe:active:scale-[.985] ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 ' +
  'disabled:cursor-not-allowed disabled:opacity-50 disabled:translate-y-0 disabled:scale-100';

export const BTN_PRIMARY = `${BTN_BASE} bg-secondary text-white hover:bg-[rgb(11_77_90)]`;
export const BTN_SECONDARY = `${BTN_BASE} border border-gray-300 bg-white text-gray-900 hover:border-gray-400 hover:bg-gray-50`;

// A note in a button's place ("Seu plano atual"): same height, no action.
export const BTN_NOTE =
  'inline-flex min-h-[48px] w-full items-center justify-center rounded-xl border border-dashed border-gray-300 px-6 text-sm font-medium text-gray-500';

export const CARD = 'rounded-2xl border border-gray-200 bg-white';
export const CARD_FEATURED = 'rounded-2xl border border-secondary bg-white shadow-[inset_0_0_0_1px_rgb(var(--color-secondary))]';

export const TEXT_LINK =
  'font-semibold text-secondary underline decoration-secondary/30 underline-offset-4 transition-colors duration-150 hover:decoration-secondary ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 rounded-sm';

// The page's content edges: every block sits on the same left and right lines.
export const WRAP = 'mx-auto w-full max-w-6xl px-4 md:px-6';
