'use client';

import { useEffect } from 'react';
import { auth } from '../../hooks/userAuth';
import { trackPageVisit } from '../../lib/analytics';

// One page_visit per view, logged once Firebase knows whether the visitor is signed in (so userId is right)
export default function TrackVisit({ pageName }: { pageName: string }) {
  useEffect(() => {
    auth.authStateReady().then(() => trackPageVisit(pageName));
  }, [pageName]);

  return null;
}
