'use client';

import { Suspense, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import LegacyLogin from '../pages/LegacyLogin';
import { trackPageVisit } from '../lib/analytics';

export default function LoginPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-primary/30" />}>
      <LoginContent />
    </Suspense>
  );
}

// The previous login page, the control arm of the landing A/B test, which won. Since the test ended everyone
// gets it, also visitors with an old "redesign" cookie. The redesign's login page (../pages/Login) stays in the
// repo for the next landing test.
function LoginContent() {
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirectTo') === '/recipe' ? '/recipe' : '/';

  useEffect(() => {
    trackPageVisit('login');
  }, []);

  return <LegacyLogin redirectTo={redirectTo} />;
}
