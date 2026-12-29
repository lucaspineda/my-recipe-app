// A/B test of the logged-out landing page: "control" is the previous page, "redesign" the new one.
// The test ended on 11 Dec 2026 and control won, so every visitor now gets control. The redesign's pages stay
// in the repo for the next landing test.
// The variant still lives in a cookie, so trackEvent keeps tagging events with it and conversion can be compared
// with the test period. middleware.ts sets it on the server for "/", so the first response already has the page.

export type LandingVariant = 'control' | 'redesign';

const VARIANTS: LandingVariant[] = ['control', 'redesign'];
export const VARIANT_COOKIE = 'lp_variant';
export const VISITOR_COOKIE = 'lp_vid';
export const COOKIE_MAX_AGE = 60 * 60 * 24 * 90; // 90 days

export const isVariant = (value: string | null | undefined): value is LandingVariant =>
  VARIANTS.includes(value as LandingVariant);

/** Control for everyone since the test ended, also for visitors who were in the redesign arm. */
export function pickLandingVariant(): LandingVariant {
  return 'control';
}

/**
 * True on pages that render their own header and footer instead of the global ones. Only the redesign landing did.
 * While the variant is unknown (always the case for returning signed-in users) it is false: they get the global
 * header, and leaving it out of the first render made the page jump when it came in.
 */
export function isPublicLandingPage(pathname: string, signedIn: boolean, variant: LandingVariant | null): boolean {
  if (signedIn) return false;
  return pathname === '/' && variant === 'redesign';
}

function readCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const entry = document.cookie.split('; ').find((cookie) => cookie.startsWith(`${name}=`));
  return entry ? decodeURIComponent(entry.slice(name.length + 1)) : null;
}

function writeCookie(name: string, value: string) {
  const secure = window.location.protocol === 'https:' ? '; secure' : '';
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${COOKIE_MAX_AGE}; samesite=lax${secure}`;
}

function randomId(): string {
  return crypto.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

export function getLandingVariant(): LandingVariant | null {
  const variant = readCookie(VARIANT_COOKIE);
  return isVariant(variant) ? variant : null;
}

/** Anonymous id that links a logged-out visit to the signup that follows it. */
export function getLandingVisitorId(): string | null {
  return readCookie(VISITOR_COOKIE);
}

/** Returns the visitor's variant (control) and saves it, overwriting an old "redesign" cookie. */
export function assignLandingVariant(): LandingVariant {
  const variant = pickLandingVariant();

  writeCookie(VARIANT_COOKIE, variant);
  writeCookie(VISITOR_COOKIE, getLandingVisitorId() ?? randomId());
  return variant;
}
