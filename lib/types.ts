export type BillingCycle = 'monthly' | 'annual';
export type SubscriptionStatus = 'active' | 'paused' | 'canceled';
export type Theme = 'light' | 'dark' | 'system';

export interface User {
  id: string;
  email: string;
  createdAt: Date;
}

export interface UserSettings {
  id: string;
  userId: string;
  currency: string;
  locale: string;
  theme: Theme;
  liteMode: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Subscription {
  id: string;
  userId: string;
  name: string;
  category: string;
  cycle: BillingCycle;
  price: number;
  currency: string;
  startAt: Date;
  nextRenewalAt: Date;
  paymentMethod: string;
  status: SubscriptionStatus;
  logo?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface LedgerEntry {
  id: string;
  userId: string;
  subscriptionId: string;
  date: Date;
  amount: number;
  currency: string;
  note?: string;
  createdAt: Date;
}

export interface CreateSubscriptionInput {
  name: string;
  category: string;
  cycle: BillingCycle;
  price: number;
  currency: string;
  startAt: Date;
  nextRenewalAt: Date;
  paymentMethod: string;
  status: SubscriptionStatus;
  logo?: string;
  notes?: string;
}

export interface UpdateSubscriptionInput extends Partial<CreateSubscriptionInput> {
  id: string;
}
