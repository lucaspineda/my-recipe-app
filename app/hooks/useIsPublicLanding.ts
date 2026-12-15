import { usePathname } from 'next/navigation';
import { useUserStore } from '../store/user';
import { useLandingExperimentStore } from '../store/landingExperiment';
import { useInitialRender } from '../components/ClientWrapper/InitialRender';
import { isPublicLandingPage } from '../lib/landingExperiment';

// True on logged-out pages that render their own header and footer (see isPublicLandingPage). Since the landing
// A/B test ended, everyone gets control, whose "/", "/signup" and "/login" use the global ones.
// On "/" the server already knows the variant from its cookie, so the server HTML gets the right header.
export function useIsPublicLanding() {
  const pathname = usePathname();
  const { user } = useUserStore();
  const { variant } = useLandingExperimentStore();
  const { landingVariant } = useInitialRender();
  return isPublicLandingPage(pathname, Boolean(user), variant ?? landingVariant);
}
