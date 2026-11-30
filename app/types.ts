import { FieldValue, Timestamp } from "firebase/firestore";

export interface Plan {
  id: number;
  /** Monthly price; for a pack, the one-off price */
  cost: number;
  description: string;
  name: string;
  recommended: boolean;
  active?: boolean;
  /** Subscriptions: recipes per month. Packs: recipes in the pack. */
  recipeCount?: number;
  /** "pack" is paid once and adds recipes; anything else is a subscription or the free plan */
  kind?: 'subscription' | 'pack';
  /** Yearly price, when the plan can also be paid once a year */
  annualCost?: number;
  /** Retired: kept for existing subscribers, not sold any more */
  hidden?: boolean;
}

export type BillingInterval = 'month' | 'year';

export interface UserPlan {
  planId: number;
  cost: number;
  startedAt: Timestamp | FieldValue;
  updatedAt?: Timestamp | FieldValue;
  expiresAt?: Timestamp | FieldValue;
  name: string;
  recipeCount?: number;
  toBeCanceled?: boolean;
  /** Recipes left from bought packs: part of recipeCount, never expire, come with a photo. Server-written. */
  packRecipes?: number;
  /** How a paid plan is billed; missing means monthly */
  interval?: BillingInterval;
  /** Recipes a paid plan gives each month */
  monthlyRecipes?: number | null;
}

// Written only by the backend from Stripe events (firestore.rules doesn't let the browser change it).
export interface UserBilling {
  customerId?: string | null;
  subscriptionId?: string | null;
  // Stripe subscription status: active, past_due (a renewal failed, Stripe is retrying), canceled, ...
  status?: string | null;
  paymentFailedAt?: Timestamp | null;
  nextPaymentAttemptAt?: Timestamp | null;
  cancelAt?: Timestamp | null;
}

export interface User {
  uid: string;
  email: string;
  plan: UserPlan;
  billing?: UserBilling;
  lastLoginAt: Date;
  name?: string;
  surveyCompletedAt?: Timestamp;
}
