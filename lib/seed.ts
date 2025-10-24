import { v4 as uuidv4 } from 'uuid';
import type { User, UserSettings, Subscription, LedgerEntry } from './types';
import { db } from './db';
import { addMonths, addDays, subMonths } from 'date-fns';

const DEMO_USER_ID = 'demo-user-id';
const DEMO_EMAIL = 'demo@subtrack.app';

export const DEMO_CREDENTIALS = {
  email: DEMO_EMAIL,
  password: 'subtrack123',
};

const categories = [
  'Streaming',
  'Software',
  'Cloud',
  'Productivity',
  'Security',
  'Storage',
  'Entertainment',
  'Development',
  'Domain',
  'Hosting',
];

const subscriptionTemplates: Array<{
  name: string;
  category: string;
  price: number;
  currency: string;
  cycle: 'monthly' | 'annual';
  paymentMethod: string;
  logo?: string;
}> = [
  { name: 'Spotify Premium', category: 'Streaming', price: 54.99, currency: 'TRY', cycle: 'monthly', paymentMethod: 'Credit Card' },
  { name: 'Netflix Standard', category: 'Streaming', price: 119.99, currency: 'TRY', cycle: 'monthly', paymentMethod: 'Credit Card' },
  { name: 'Adobe Creative Cloud', category: 'Software', price: 899.99, currency: 'TRY', cycle: 'monthly', paymentMethod: 'Credit Card' },
  { name: 'GitHub Pro', category: 'Development', price: 4.0, currency: 'USD', cycle: 'monthly', paymentMethod: 'Credit Card' },
  { name: 'Notion Plus', category: 'Productivity', price: 8.0, currency: 'USD', cycle: 'monthly', paymentMethod: 'Credit Card' },
  { name: 'AWS Cloud', category: 'Cloud', price: 125.50, currency: 'USD', cycle: 'monthly', paymentMethod: 'Credit Card' },
  { name: 'Google Workspace', category: 'Productivity', price: 6.0, currency: 'USD', cycle: 'monthly', paymentMethod: 'Credit Card' },
  { name: 'Vercel Pro', category: 'Hosting', price: 20.0, currency: 'USD', cycle: 'monthly', paymentMethod: 'Credit Card' },
  { name: 'Disney+', category: 'Streaming', price: 74.99, currency: 'TRY', cycle: 'monthly', paymentMethod: 'Credit Card' },
  { name: 'YouTube Premium', category: 'Streaming', price: 69.99, currency: 'TRY', cycle: 'monthly', paymentMethod: 'Credit Card' },
  { name: 'Figma Professional', category: 'Software', price: 12.0, currency: 'USD', cycle: 'monthly', paymentMethod: 'Credit Card' },
  { name: 'Dropbox Plus', category: 'Storage', price: 11.99, currency: 'USD', cycle: 'monthly', paymentMethod: 'Credit Card' },
  { name: 'NordVPN', category: 'Security', price: 11.99, currency: 'USD', cycle: 'monthly', paymentMethod: 'Credit Card' },
  { name: 'Grammarly Premium', category: 'Productivity', price: 12.0, currency: 'USD', cycle: 'monthly', paymentMethod: 'Credit Card' },
  { name: 'LinkedIn Premium', category: 'Productivity', price: 29.99, currency: 'USD', cycle: 'monthly', paymentMethod: 'Credit Card' },
  { name: 'Canva Pro', category: 'Software', price: 12.99, currency: 'USD', cycle: 'monthly', paymentMethod: 'Credit Card' },
  { name: 'Zoom Pro', category: 'Productivity', price: 14.99, currency: 'USD', cycle: 'monthly', paymentMethod: 'Credit Card' },
  { name: 'Slack Pro', category: 'Productivity', price: 8.0, currency: 'USD', cycle: 'monthly', paymentMethod: 'Credit Card' },
  { name: 'Domain (example.com)', category: 'Domain', price: 149.99, currency: 'TRY', cycle: 'annual', paymentMethod: 'Credit Card' },
  { name: 'Domain (mysite.io)', category: 'Domain', price: 299.99, currency: 'TRY', cycle: 'annual', paymentMethod: 'Credit Card' },
  { name: 'Cloudflare Pro', category: 'Cloud', price: 20.0, currency: 'USD', cycle: 'monthly', paymentMethod: 'Credit Card' },
  { name: 'ChatGPT Plus', category: 'Software', price: 20.0, currency: 'USD', cycle: 'monthly', paymentMethod: 'Credit Card' },
  { name: 'Apple iCloud+', category: 'Storage', price: 29.99, currency: 'TRY', cycle: 'monthly', paymentMethod: 'Credit Card' },
  { name: 'Microsoft 365', category: 'Productivity', price: 6.99, currency: 'USD', cycle: 'monthly', paymentMethod: 'Credit Card' },
  { name: 'Apple Music', category: 'Streaming', price: 54.99, currency: 'TRY', cycle: 'monthly', paymentMethod: 'Credit Card' },
  { name: 'Amazon Prime', category: 'Entertainment', price: 44.90, currency: 'TRY', cycle: 'monthly', paymentMethod: 'Credit Card' },
  { name: 'Audible', category: 'Entertainment', price: 14.95, currency: 'USD', cycle: 'monthly', paymentMethod: 'Credit Card' },
  { name: 'HBO Max', category: 'Streaming', price: 89.99, currency: 'TRY', cycle: 'monthly', paymentMethod: 'Credit Card' },
  { name: 'Evernote Premium', category: 'Productivity', price: 7.99, currency: 'USD', cycle: 'monthly', paymentMethod: 'Credit Card' },
  { name: 'LastPass Premium', category: 'Security', price: 3.0, currency: 'USD', cycle: 'monthly', paymentMethod: 'Credit Card' },
];

function generateRandomDate(daysFromNow: number): Date {
  return addDays(new Date(), daysFromNow);
}

export async function seedDemoData(): Promise<void> {
  const existingUser = await db.users.get(DEMO_USER_ID);
  if (existingUser) {
    return;
  }

  const demoUser: User = {
    id: DEMO_USER_ID,
    email: DEMO_EMAIL,
    createdAt: subMonths(new Date(), 6),
  };

  const demoSettings: UserSettings = {
    id: uuidv4(),
    userId: DEMO_USER_ID,
    currency: 'TRY',
    locale: 'tr-TR',
    theme: 'system',
    liteMode: false,
    createdAt: demoUser.createdAt,
    updatedAt: new Date(),
  };

  await db.users.create(demoUser);
  await db.userSettings.create(demoSettings);

  const subscriptions: Subscription[] = [];
  const ledgerEntries: LedgerEntry[] = [];
  const now = new Date();

  const selectedTemplates = subscriptionTemplates.slice(0, 32);

  selectedTemplates.forEach((template, index) => {
    const startAt = subMonths(now, Math.floor(Math.random() * 12) + 1);
    let nextRenewalAt: Date;

    if (template.cycle === 'monthly') {
      nextRenewalAt = addMonths(startAt, Math.ceil((now.getTime() - startAt.getTime()) / (30 * 24 * 60 * 60 * 1000)));
    } else {
      nextRenewalAt = addMonths(startAt, 12);
      while (nextRenewalAt < now) {
        nextRenewalAt = addMonths(nextRenewalAt, 12);
      }
    }

    let status: 'active' | 'paused' | 'canceled' = 'active';
    if (index === 28) status = 'paused';
    if (index === 29) status = 'canceled';
    if (index === 30) status = 'paused';

    if (index < 5) {
      nextRenewalAt = addDays(now, Math.floor(Math.random() * 7) + 1);
    }

    const subscription: Subscription = {
      id: uuidv4(),
      userId: DEMO_USER_ID,
      name: template.name,
      category: template.category,
      cycle: template.cycle,
      price: template.price,
      currency: template.currency,
      startAt,
      nextRenewalAt,
      paymentMethod: template.paymentMethod,
      status,
      logo: template.logo,
      notes: index % 5 === 0 ? `Important subscription for ${template.category.toLowerCase()}` : undefined,
      createdAt: startAt,
      updatedAt: new Date(),
    };

    subscriptions.push(subscription);

    let currentDate = new Date(startAt);
    while (currentDate < now) {
      ledgerEntries.push({
        id: uuidv4(),
        userId: DEMO_USER_ID,
        subscriptionId: subscription.id,
        date: new Date(currentDate),
        amount: subscription.price,
        currency: subscription.currency,
        createdAt: new Date(currentDate),
      });

      if (subscription.cycle === 'monthly') {
        currentDate = addMonths(currentDate, 1);
      } else {
        currentDate = addMonths(currentDate, 12);
      }
    }
  });

  for (const subscription of subscriptions) {
    await db.subscriptions.create(subscription);
  }

  await db.ledger.createBatch(ledgerEntries);
}
