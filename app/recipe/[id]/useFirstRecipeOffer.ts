import { useEffect, useState } from 'react';
import { collection, getDocs, limit, query, where } from 'firebase/firestore';
import { db } from '../../hooks/userAuth';
import {
  FIRST_RECIPE_OFFER_DELAY_MS,
  isFirstRecipeOfferDue,
  markFirstRecipeOfferShown,
  wasFirstRecipeOfferShown,
} from '../../lib/firstRecipeOffer';

interface FirstRecipeOfferOptions {
  /** A free user looking at their own recipe, without a photo from a pack */
  eligible: boolean;
  userId?: string;
  recipeId: string;
  /** When the recipe was saved, in ms; null while unknown */
  createdAt: number | null;
  /** Another modal, the reason picker or a refinement is on screen */
  busy: boolean;
  /** The upgrade sheet is open, from here or from one of the page's gates */
  sheetOpen: boolean;
  onOpen: () => void;
}

/**
 * Opens the upgrade sheet once after a free user's first recipe, when they've had a few seconds alone with it.
 * Returns whether the offer is still to come, so the rating popup can wait for it.
 */
export function useFirstRecipeOffer({
  eligible,
  userId,
  recipeId,
  createdAt,
  busy,
  sheetOpen,
  onOpen,
}: FirstRecipeOfferOptions): boolean {
  const [dueFor, setDueFor] = useState<string | null>(null);
  const [visible, setVisible] = useState(true);
  const due = eligible && dueFor === recipeId;

  useEffect(() => {
    if (!eligible || !userId || createdAt === null) return;
    const isDue = (recipeCount: number) =>
      isFirstRecipeOfferDue({ recipeCount, createdAt, now: Date.now(), alreadyShown: wasFirstRecipeOfferShown(userId) });
    if (!isDue(1)) return; // Already shown, or an old recipe: no need to count

    let active = true;
    getDocs(query(collection(db, 'recipes'), where('userId', '==', userId), limit(2)))
      .then((snapshot) => {
        if (active && isDue(snapshot.size)) setDueFor(recipeId);
      })
      .catch((error) => console.error('Error checking the first recipe:', error));
    return () => {
      active = false;
    };
  }, [eligible, userId, recipeId, createdAt]);

  useEffect(() => {
    const update = () => setVisible(document.visibilityState === 'visible');
    update();
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);

  // The sheet opened, by itself or from a gate: this account has seen the offer.
  useEffect(() => {
    if (!due || !sheetOpen || !userId) return;
    markFirstRecipeOfferShown(userId);
    setDueFor(null);
  }, [due, sheetOpen, userId]);

  // The wait starts again after a modal closes or the person comes back to the tab.
  useEffect(() => {
    if (!due || busy || sheetOpen || !visible) return;
    const timer = setTimeout(onOpen, FIRST_RECIPE_OFFER_DELAY_MS);
    return () => clearTimeout(timer);
    // onOpen is a new function on every render; depending on it would keep restarting the wait
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [due, busy, sheetOpen, visible]);

  return due;
}
