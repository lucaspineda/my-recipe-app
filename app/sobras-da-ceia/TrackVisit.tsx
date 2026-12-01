'use client';

import { useEffect } from 'react';
import { auth } from '../hooks/userAuth';
import { trackPageVisit } from '../lib/analytics';
import { PAGE_NAME } from './content';

// One page_visit per view, logged once Firebase knows whether the visitor is signed in (so userId is right)
export default function TrackVisit() {
  useEffect(() => {
    auth.authStateReady().then(() => trackPageVisit(PAGE_NAME));
  }, []);

  return null;
}
