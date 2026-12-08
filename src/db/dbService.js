import { COLLECTIONS } from './schema';

const STORAGE_KEY = 'tripsplit_db_v1';

const DEFAULT_DB = {
  [COLLECTIONS.USERS]: [
    {
      id: 'u1',
      name: 'John Doe',
      email: 'john@tripsplit.app',
      password: 'demo1234',
      createdAt: '2026-12-01T09:00:00.000Z',
    },
  ],
  [COLLECTIONS.TRIPS]: [],
  [COLLECTIONS.MEMBERS]: [],
  [COLLECTIONS.EXPENSES]: [],
};

export function loadDB() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const fresh = structuredClone(DEFAULT_DB);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
      return fresh;
    }
    const parsed = JSON.parse(raw);
    return {
      [COLLECTIONS.USERS]: Array.isArray(parsed[COLLECTIONS.USERS])
        ? parsed[COLLECTIONS.USERS]
        : structuredClone(DEFAULT_DB[COLLECTIONS.USERS]),
      [COLLECTIONS.TRIPS]: Array.isArray(parsed[COLLECTIONS.TRIPS])
        ? parsed[COLLECTIONS.TRIPS]
        : [],
      [COLLECTIONS.MEMBERS]: Array.isArray(parsed[COLLECTIONS.MEMBERS])
        ? parsed[COLLECTIONS.MEMBERS]
        : [],
      [COLLECTIONS.EXPENSES]: Array.isArray(parsed[COLLECTIONS.EXPENSES])
        ? parsed[COLLECTIONS.EXPENSES]
        : [],
    };
  } catch {
    return structuredClone(DEFAULT_DB);
  }
}

export function saveDB(db) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch (err) {
    console.error('Failed to save database to localStorage:', err);
  }
}

export function resetDB(seedTrips = []) {
  const fresh = {
    ...structuredClone(DEFAULT_DB),
    [COLLECTIONS.TRIPS]: seedTrips,
  };
  saveDB(fresh);
  return fresh;
}