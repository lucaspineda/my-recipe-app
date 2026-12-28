'use client';

import Link from 'next/link';
import { useIsPublicLanding } from '../../hooks/useIsPublicLanding';
import { HUB_LINK, RECIPE_TOPIC_LINKS, TOPIC_LINKS_HEADING } from '../RecipeTopicLinks/RecipeTopicLinks';

export default function Footer() {
  // The logged-out landing renders its own footer
  if (useIsPublicLanding()) return null;

  return (
    <footer className="bg-secondary mt-auto pb-20 md:pb-0">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Links to the SEO content pages, on every page (SEO audit, change 5) */}
        <nav aria-label={TOPIC_LINKS_HEADING} className="mb-10 pb-8 border-b border-white/20 text-center md:text-left">
          <h3 className="text-white font-semibold mb-3">{TOPIC_LINKS_HEADING}</h3>
          <ul className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2">
            {[...RECIPE_TOPIC_LINKS, HUB_LINK].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/90 hover:text-white transition-colors duration-200 no-underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="text-center md:text-left">
            <h3 className="text-white font-semibold mb-2">Chefinho IA</h3>
            <p className="text-sm text-white/90">Receitas personalizadas com IA</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-white/90">© 2025 Chefinho IA. Todos os direitos reservados.</p>
          </div>
          <div className="flex justify-center md:justify-end space-x-8">
            <Link 
              href="/terms" 
              className="text-sm text-white hover:text-white/80 transition-colors duration-200 no-underline"
            >
              Termos de Uso
            </Link>
            <Link 
              href="/privacy" 
              className="text-sm text-white hover:text-white/80 transition-colors duration-200 no-underline"
            >
              Política de Privacidade
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
