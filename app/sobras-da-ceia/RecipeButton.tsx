'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Sparkles } from 'lucide-react';
import { auth } from '../hooks/userAuth';
import { trackEvent } from '../lib/analytics';
import { PAGE_NAME } from './content';

interface RecipeButtonProps {
  section: string;
  ingredients: string[];
  label: string;
  tone?: 'teal' | 'white';
  className?: string;
}

// Opens the recipe form with these ingredients. The form on /recipe reads them from localStorage, the same hand-off
// the landing page uses, so they also survive signup: logged-out visitors go to /signup?redirectTo=/recipe first.
export default function RecipeButton({ section, ingredients, label, tone = 'teal', className = '' }: RecipeButtonProps) {
  const router = useRouter();
  const [opening, setOpening] = useState(false);

  const openRecipeForm = async () => {
    setOpening(true);
    if (ingredients.length > 0) localStorage.setItem('ingredients', JSON.stringify(ingredients));
    else localStorage.removeItem('ingredients');

    // Right after the page loads Firebase may not know yet whether someone is signed in
    await auth.authStateReady();
    const signedIn = Boolean(auth.currentUser);
    trackEvent('seo_recipe_cta_click', { pageName: PAGE_NAME, section, signedIn });
    router.push(signedIn ? '/recipe' : '/signup?redirectTo=/recipe');
  };

  const colors =
    tone === 'white'
      ? 'bg-white text-secondary hover:bg-primary'
      : 'bg-secondary text-white hover:bg-secondary/90';

  return (
    <button
      type="button"
      onClick={openRecipeForm}
      disabled={opening}
      className={`flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-center text-[15px] font-semibold shadow-[0px_0px_10px_rgba(3,3,3,0.1)] transition-colors sm:w-auto sm:px-6 sm:text-base ${colors} ${className}`}
    >
      {opening ? (
        <Loader2 className="h-[18px] w-[18px] animate-spin" aria-hidden="true" />
      ) : (
        <Sparkles className="h-[18px] w-[18px]" aria-hidden="true" />
      )}
      {label}
    </button>
  );
}
