import { loadDB, saveDB } from '../db/dbService';
import { computeTripSummary } from '../../server/logic';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

async function request(path, options = {}, userId = 'u1') {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'x-user-id': userId,
      ...(options.headers || {}),
    },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(err.error || 'Request failed');
  }
  return res.json();
}

export const apiClient = {
  async closeTrip(tripId, userId = 'u1') {
    try {
      return await request(`/trips/${tripId}/close`, { method: 'PATCH' }, userId);
    } catch {
      const db = loadDB();
      const trip = db.trips.find((t) => t.id === tripId);
      if (trip) trip.status = 'Closed';
      saveDB(db);
      const members = trip?.members || [];
      const expenses = trip?.expenses || [];
      return { trip, summary: computeTripSummary(trip, members, expenses) };
    }
  },

  async getSettlement(tripId, userId = 'u1') {
    try {
      return await request(`/trips/${tripId}/settlement`, {}, userId);
    } catch {
      const db = loadDB();
      const trip = db.trips.find((t) => t.id === tripId);
      return computeTripSummary(trip, trip?.members || [], trip?.expenses || []);
    }
  },
};