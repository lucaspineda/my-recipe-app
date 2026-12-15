import { NextRequest, NextResponse } from 'next/server';
import { COOKIE_MAX_AGE, VARIANT_COOKIE, VISITOR_COOKIE, pickLandingVariant } from './app/lib/landingExperiment';
import { SIGNED_IN_COOKIE } from './app/lib/signedInHint';

// Sets the landing variant cookie on the server, so the HTML for "/" already contains the landing page instead of
// a blank screen that waits for JavaScript. Same cookies as assignLandingVariant(). The A/B test has ended and
// everyone gets control; old "redesign" cookies are overwritten here, also on /signup and /login, so events from
// those visitors are tagged control too.
export function middleware(request: NextRequest) {
  // Returning signed-in users get their dashboard, not the landing page
  if (request.cookies.has(SIGNED_IN_COOKIE)) return NextResponse.next();

  const currentVariant = request.cookies.get(VARIANT_COOKIE)?.value;
  const currentVisitorId = request.cookies.get(VISITOR_COOKIE)?.value;
  // Off "/", only fix an existing cookie, so a first visit to /signup or /login is tagged as before. (The header's
  // link to "/" is prefetched, which runs this for "/" and sets the cookie a moment later, as during the test.)
  if (request.nextUrl.pathname !== '/' && !currentVariant) return NextResponse.next();
  const variant = pickLandingVariant();
  const visitorId = currentVisitorId || crypto.randomUUID();
  if (variant === currentVariant && visitorId === currentVisitorId) return NextResponse.next();

  // Hand the cookies to this request's render too, then set them in the browser
  request.cookies.set(VARIANT_COOKIE, variant);
  request.cookies.set(VISITOR_COOKIE, visitorId);
  const response = NextResponse.next({ request: { headers: request.headers } });
  const options = {
    path: '/',
    maxAge: COOKIE_MAX_AGE,
    sameSite: 'lax' as const,
    secure: process.env.NODE_ENV === 'production',
  };
  response.cookies.set(VARIANT_COOKIE, variant, options);
  response.cookies.set(VISITOR_COOKIE, visitorId, options);
  return response;
}

export const config = { matcher: ['/', '/signup', '/login'] };
