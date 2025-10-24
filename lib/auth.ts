import { db } from './db';
import { DEMO_CREDENTIALS, seedDemoData } from './seed';
import type { User } from './types';

export async function login(email: string, password: string): Promise<User | null> {
  if (email === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password) {
    await seedDemoData();
    const user = await db.users.getByEmail(email);
    return user || null;
  }
  return null;
}

export async function logout(): Promise<void> {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('subtrack-user-id');
  }
}

export async function getCurrentUser(): Promise<User | null> {
  if (typeof window === 'undefined') return null;

  const userId = localStorage.getItem('subtrack-user-id');
  if (!userId) return null;

  const user = await db.users.get(userId);
  return user || null;
}

export async function setCurrentUser(user: User): Promise<void> {
  if (typeof window !== 'undefined') {
    localStorage.setItem('subtrack-user-id', user.id);
  }
}
