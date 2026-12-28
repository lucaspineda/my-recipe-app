// The Premium offer that opens by itself, once per account, after a free user's first recipe
// (app/recipe/[id]/useFirstRecipeOffer.ts). Every other paywall waits for a tap or for the monthly limit.

/** Time to read the recipe before the offer opens. The rating popup waits for the offer. */
export const FIRST_RECIPE_OFFER_DELAY_MS = 8000;

// Only a recipe that was just made counts, so opening an old one never brings the offer up.
const JUST_MADE_MS = 30 * 60 * 1000;

interface FirstRecipe {
  /** The account's saved recipes, counted up to 2 */
  recipeCount: number;
  /** When this recipe was saved, in ms; null while the server time isn't known */
  createdAt: number | null;
  now: number;
  /** The offer already opened for this account on this device */
  alreadyShown: boolean;
}

export function isFirstRecipeOfferDue({ recipeCount, createdAt, now, alreadyShown }: FirstRecipe): boolean {
  if (alreadyShown || createdAt === null) return false;
  // Math.abs: a phone's clock can be a little behind the server's
  return recipeCount === 1 && Math.abs(now - createdAt) <= JUST_MADE_MS;
}

const shownKey = (userId: string) => `first_recipe_offer_shown_${userId}`;

export function wasFirstRecipeOfferShown(userId: string): boolean {
  try {
    return localStorage.getItem(shownKey(userId)) === 'true';
  } catch {
    return false;
  }
}

export function markFirstRecipeOfferShown(userId: string): void {
  try {
    localStorage.setItem(shownKey(userId), 'true');
  } catch {}
}
