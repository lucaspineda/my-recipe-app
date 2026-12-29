import { useEffect, useState } from 'react';
import { auth } from './userAuth';
import { useUserStore } from '../store/user';
import { useInitialRender } from '../components/ClientWrapper/InitialRender';

// True while a signed-in user's profile is still loading: Firebase Auth has a user, or this browser was signed in
// last time and Auth hasn't answered yet. Show neither the logged-out nor the logged-in version meanwhile.
export function useSignedInPending() {
  const { user } = useUserStore();
  const { signedInHint } = useInitialRender();
  const [authResolved, setAuthResolved] = useState(false);

  useEffect(() => auth.onAuthStateChanged(() => setAuthResolved(true)), []);

  return !user && (Boolean(auth.currentUser) || (signedInHint && !authResolved));
}
