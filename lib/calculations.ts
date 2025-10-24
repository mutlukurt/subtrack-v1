import { differenceInDays, addMonths, addYears, isSameMonth, startOfMonth } from 'date-fns';
import type { Subscription } from './types';

const EXCHANGE_RATES: Record<string, number> = {
  TRY: 1,
  USD: 34.5,
  EUR: 37.2,
  GBP: 43.5,
};

export function convertToBaseCurrency(amount: number, fromCurrency: string, baseCurrency: string): number {
  if (fromCurrency === baseCurrency) return amount;

  const fromRate = EXCHANGE_RATES[fromCurrency] || 1;
  const toRate = EXCHANGE_RATES[baseCurrency] || 1;

  const tryAmount = amount * fromRate;
  return tryAmount / toRate;
}

export function calculateMonthlySpend(subscriptions: Subscription[], baseCurrency: string = 'TRY'): number {
  return subscriptions
    .filter((sub) => sub.status === 'active')
    .reduce((total, sub) => {
      const monthlyAmount =
        sub.cycle === 'monthly'
          ? sub.price
          : sub.price / 12;

      return total + convertToBaseCurrency(monthlyAmount, sub.currency, baseCurrency);
    }, 0);
}

export function calculateYearlyProjection(subscriptions: Subscription[], baseCurrency: string = 'TRY'): number {
  return subscriptions
    .filter((sub) => sub.status === 'active')
    .reduce((total, sub) => {
      const yearlyAmount =
        sub.cycle === 'annual'
          ? sub.price
          : sub.price * 12;

      return total + convertToBaseCurrency(yearlyAmount, sub.currency, baseCurrency);
    }, 0);
}

export function calculateNext30Days(subscriptions: Subscription[], baseCurrency: string = 'TRY'): number {
  const now = new Date();
  const thirtyDaysFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

  return subscriptions
    .filter((sub) => {
      if (sub.status !== 'active') return false;
      const renewalDate = new Date(sub.nextRenewalAt);
      return renewalDate >= now && renewalDate <= thirtyDaysFromNow;
    })
    .reduce((total, sub) => {
      return total + convertToBaseCurrency(sub.price, sub.currency, baseCurrency);
    }, 0);
}

export function getRenewalsSoon(subscriptions: Subscription[], days: number = 7): Subscription[] {
  const now = new Date();
  const targetDate = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);

  return subscriptions
    .filter((sub) => {
      if (sub.status !== 'active') return false;
      const renewalDate = new Date(sub.nextRenewalAt);
      return renewalDate >= now && renewalDate <= targetDate;
    })
    .sort((a, b) => new Date(a.nextRenewalAt).getTime() - new Date(b.nextRenewalAt).getTime());
}

export function getCategoryBreakdown(subscriptions: Subscription[], baseCurrency: string = 'TRY'): Record<string, number> {
  const breakdown: Record<string, number> = {};

  subscriptions
    .filter((sub) => sub.status === 'active')
    .forEach((sub) => {
      const monthlyAmount =
        sub.cycle === 'monthly'
          ? sub.price
          : sub.price / 12;

      const converted = convertToBaseCurrency(monthlyAmount, sub.currency, baseCurrency);

      if (breakdown[sub.category]) {
        breakdown[sub.category] += converted;
      } else {
        breakdown[sub.category] = converted;
      }
    });

  return breakdown;
}

export function getMonthlyTrend(subscriptions: Subscription[], baseCurrency: string = 'TRY', months: number = 6): Array<{ month: string; amount: number }> {
  const now = new Date();
  const trend: Array<{ month: string; amount: number }> = [];

  for (let i = months - 1; i >= 0; i--) {
    const targetMonth = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const monthName = targetMonth.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

    const amount = subscriptions
      .filter((sub) => {
        const startDate = new Date(sub.startAt);
        return startDate <= targetMonth && (sub.status === 'active' || isSameMonth(startDate, targetMonth));
      })
      .reduce((total, sub) => {
        const monthlyAmount =
          sub.cycle === 'monthly'
            ? sub.price
            : sub.price / 12;

        return total + convertToBaseCurrency(monthlyAmount, sub.currency, baseCurrency);
      }, 0);

    trend.push({ month: monthName, amount });
  }

  return trend;
}

export function formatCurrency(amount: number, currency: string = 'TRY'): string {
  const symbols: Record<string, string> = {
    TRY: '₺',
    USD: '$',
    EUR: '€',
    GBP: '£',
  };

  const symbol = symbols[currency] || currency;
  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);

  return currency === 'TRY' ? `${formatted}${symbol}` : `${symbol}${formatted}`;
}

export function calculateSavingsInsight(subscription: Subscription): { hasSavings: boolean; savings: number } | null {
  if (subscription.cycle !== 'monthly') return null;

  const annualEquivalent = subscription.price * 12;
  const typicalAnnualDiscount = 0.15;
  const estimatedAnnualPrice = annualEquivalent * (1 - typicalAnnualDiscount);
  const savings = annualEquivalent - estimatedAnnualPrice;

  if (savings > 0) {
    return { hasSavings: true, savings };
  }

  return null;
}
