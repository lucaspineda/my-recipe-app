'use client';
import LandingExperiment from '../../pages/LandingExperiment';
import HomeDashboard from '../HomeDashboard/HomeDashboard';
import { useUserStore } from '../../store/user';
import { useSignedInPending } from '../../hooks/useSignedInPending';

// What "/" shows: the dashboard for signed-in users, the landing page for everyone else (app/page.tsx)
export default function HomeEntry() {
  const { user } = useUserStore();
  const signedInPending = useSignedInPending();

  if (user) return <HomeDashboard />;

  if (signedInPending) return <div className="min-h-screen bg-primary/30" />;

  // Everyone else gets the landing page straight away, already in the server HTML, without waiting for Auth.
  // If Auth then finds a user, the branches above take over.
  return <LandingExperiment />;
}
