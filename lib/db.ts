import { openDB, DBSchema, IDBPDatabase } from 'idb';
import type { User, UserSettings, Subscription, LedgerEntry } from './types';

interface SubTrackDB extends DBSchema {
  users: {
    key: string;
    value: User;
  };
  userSettings: {
    key: string;
    value: UserSettings;
    indexes: { 'by-user': string };
  };
  subscriptions: {
    key: string;
    value: Subscription;
    indexes: { 'by-user': string; 'by-status': string; 'by-renewal': Date };
  };
  ledger: {
    key: string;
    value: LedgerEntry;
    indexes: { 'by-user': string; 'by-subscription': string; 'by-date': Date };
  };
}

let dbInstance: IDBPDatabase<SubTrackDB> | null = null;

export async function getDB(): Promise<IDBPDatabase<SubTrackDB>> {
  if (dbInstance) return dbInstance;

  dbInstance = await openDB<SubTrackDB>('subtrack-db', 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('users')) {
        db.createObjectStore('users', { keyPath: 'id' });
      }

      if (!db.objectStoreNames.contains('userSettings')) {
        const settingsStore = db.createObjectStore('userSettings', { keyPath: 'id' });
        settingsStore.createIndex('by-user', 'userId');
      }

      if (!db.objectStoreNames.contains('subscriptions')) {
        const subsStore = db.createObjectStore('subscriptions', { keyPath: 'id' });
        subsStore.createIndex('by-user', 'userId');
        subsStore.createIndex('by-status', 'status');
        subsStore.createIndex('by-renewal', 'nextRenewalAt');
      }

      if (!db.objectStoreNames.contains('ledger')) {
        const ledgerStore = db.createObjectStore('ledger', { keyPath: 'id' });
        ledgerStore.createIndex('by-user', 'userId');
        ledgerStore.createIndex('by-subscription', 'subscriptionId');
        ledgerStore.createIndex('by-date', 'date');
      }
    },
  });

  return dbInstance;
}

export async function clearDB(): Promise<void> {
  const db = await getDB();
  const tx = db.transaction(['users', 'userSettings', 'subscriptions', 'ledger'], 'readwrite');
  await Promise.all([
    tx.objectStore('users').clear(),
    tx.objectStore('userSettings').clear(),
    tx.objectStore('subscriptions').clear(),
    tx.objectStore('ledger').clear(),
    tx.done,
  ]);
}

export const db = {
  users: {
    async get(id: string): Promise<User | undefined> {
      const db = await getDB();
      return db.get('users', id);
    },
    async getByEmail(email: string): Promise<User | undefined> {
      const db = await getDB();
      const users = await db.getAll('users');
      return users.find(u => u.email === email);
    },
    async create(user: User): Promise<User> {
      const db = await getDB();
      await db.put('users', user);
      return user;
    },
  },
  userSettings: {
    async get(userId: string): Promise<UserSettings | undefined> {
      const db = await getDB();
      const all = await db.getAllFromIndex('userSettings', 'by-user', userId);
      return all[0];
    },
    async create(settings: UserSettings): Promise<UserSettings> {
      const db = await getDB();
      await db.put('userSettings', settings);
      return settings;
    },
    async update(settings: UserSettings): Promise<UserSettings> {
      const db = await getDB();
      const updated = { ...settings, updatedAt: new Date() };
      await db.put('userSettings', updated);
      return updated;
    },
  },
  subscriptions: {
    async getAll(userId: string): Promise<Subscription[]> {
      const db = await getDB();
      return db.getAllFromIndex('subscriptions', 'by-user', userId);
    },
    async get(id: string): Promise<Subscription | undefined> {
      const db = await getDB();
      return db.get('subscriptions', id);
    },
    async create(subscription: Subscription): Promise<Subscription> {
      const db = await getDB();
      await db.put('subscriptions', subscription);
      return subscription;
    },
    async update(subscription: Subscription): Promise<Subscription> {
      const db = await getDB();
      const updated = { ...subscription, updatedAt: new Date() };
      await db.put('subscriptions', updated);
      return updated;
    },
    async delete(id: string): Promise<void> {
      const db = await getDB();
      await db.delete('subscriptions', id);
    },
  },
  ledger: {
    async getAll(userId: string): Promise<LedgerEntry[]> {
      const db = await getDB();
      return db.getAllFromIndex('ledger', 'by-user', userId);
    },
    async getBySubscription(subscriptionId: string): Promise<LedgerEntry[]> {
      const db = await getDB();
      return db.getAllFromIndex('ledger', 'by-subscription', subscriptionId);
    },
    async create(entry: LedgerEntry): Promise<LedgerEntry> {
      const db = await getDB();
      await db.put('ledger', entry);
      return entry;
    },
    async createBatch(entries: LedgerEntry[]): Promise<void> {
      const db = await getDB();
      const tx = db.transaction('ledger', 'readwrite');
      await Promise.all([
        ...entries.map(entry => tx.store.put(entry)),
        tx.done,
      ]);
    },
  },
};
