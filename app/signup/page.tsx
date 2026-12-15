'use client';

import { Suspense, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import LegacySignup from '../pages/LegacySignup';
import { trackPageVisit } from '../lib/analytics';

export default function SignupPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-primary/30" />}>
      <SignupContent />
    </Suspense>
  );
}

// The previous signup page, the control arm of the landing A/B test, which won. Since the test ended everyone
// gets it, also visitors with an old "redesign" cookie. The redesign's signup page (../pages/Signup) stays in the
// repo for the next landing test.
function SignupContent() {
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirectTo') === '/recipe' ? '/recipe' : '/';

  useEffect(() => {
    // redirectTo "/recipe" means the visitor came from "Gerar Receita" on the landing page
    trackPageVisit('signup', { redirectTo });
  }, [redirectTo]);

  return <LegacySignup redirectTo={redirectTo} />;
}
