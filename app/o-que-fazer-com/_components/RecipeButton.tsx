'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Sparkles } from 'lucide-react';
import { auth } from '../../hooks/userAuth';
import { trackEvent } from '../../lib/analytics';

interface RecipeButtonProps {
  pageName: string;
  section: string;
  ingredients: string[];
  label: string;
  tone?: 'teal' | 'white' | 'outline';
  className?: string;
}

// Opens the recipe form with these ingredients, the same hand-off as /sobras-da-ceia and the landing page: the form
// on /recipe reads them from localStorage, so they also survive signup. Logged-out visitors go to
// /signup?redirectTo=/recipe first.
export default function RecipeButton({
  pageName,
  section,
  ingredients,
  label,
  tone = 'teal',
  className = '',
}: RecipeButtonProps) {
  const router = useRouter();
  const [opening, setOpening] = useState(false);

  const openRecipeForm = async () => {
    setOpening(true);
    if (ingredients.length > 0) localStorage.setItem('ingredients', JSON.stringify(ingredients));
    else localStorage.removeItem('ingredients');

    // Right after the page loads Firebase may not know yet whether someone is signed in
    await auth.authStateReady();
    const signedIn = Boolean(auth.currentUser);
    trackEvent('seo_recipe_cta_click', { pageName, section, signedIn });
    router.push(signedIn ? '/recipe' : '/signup?redirectTo=/recipe');
  };

  const colors = {
    teal: 'bg-secondary text-white shadow-[0px_0px_10px_rgba(3,3,3,0.1)] hover:bg-secondary/90',
    white: 'bg-white text-secondary shadow-[0px_0px_10px_rgba(3,3,3,0.1)] hover:bg-primary',
    outline: 'border border-secondary/30 bg-white text-secondary hover:border-secondary hover:bg-secondary/5',
  }[tone];

  return (
    <button
      type="button"
      onClick={openRecipeForm}
      disabled={opening}
      className={`flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-center text-[15px] font-semibold transition-colors sm:w-auto sm:px-6 sm:text-base ${colors} ${className}`}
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
