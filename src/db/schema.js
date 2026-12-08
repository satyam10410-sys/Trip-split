export const TRAVEL_MODES = ['car', 'bus', 'train', 'flight', 'bike', 'walking'];

export const TRIP_STATUSES = ['Upcoming', 'Ongoing', 'Closed'];

export const COLLECTIONS = {
  USERS: 'users',
  TRIPS: 'trips',
  MEMBERS: 'members',
  EXPENSES: 'expenses',
};

export function createStopSchema({
  name,
  order,
  arrivalTime = null,
  departureTime = null,
  duration = '',
  notes = '',
  modeToNext = 'car',
}) {
  return {
    id: `stop-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name,
    order,
    arrivalTime,
    departureTime,
    duration,
    notes,
    modeToNext,
  };
}

export function createUserSchema({ id, name, email, passwordHash = '' }) {
  return {
    id: id || `user-${Date.now()}`,
    name,
    email,
    password: passwordHash,
    createdAt: new Date().toISOString(),
  };
}

export function createTripSchema({
  name,
  origin,
  destination,
  dates,
  currency = '₹',
  adminId,
  status = 'Upcoming',
  inviteCode,
  stops = [],
}) {
  return {
    id: `trip-${Date.now()}`,
    name,
    origin,
    destination,
    dates,
    currency,
    adminId,
    status,
    inviteCode,
    stops,
    createdAt: new Date().toISOString(),
  };
}

export function createMemberSchema({
  tripId,
  userId,
  name,
  role = 'Member',
  joinedAt = new Date().toISOString(),
  leftAt = null,
  joinDay = 1,
  leaveDay = 30,
  active = true,
}) {
  return {
    id: `mem-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    tripId,
    userId,
    name,
    initials: name.slice(0, 2).toUpperCase(),
    role,
    joinedAt,
    leftAt,
    joinDay,
    leaveDay,
    active,
  };
}

export function createExpenseSchema({
  tripId,
  title,
  amount,
  category,
  paidBy,
  participants,
  date,
  splitType = 'equal',
  exactSplits = null,
  isFixed = false,
  day = 1,
}) {
  return {
    id: `exp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    tripId,
    title,
    amount: Number(amount),
    category,
    paidBy,
    participants,
    date: date || new Date().toISOString().slice(0, 10),
    splitType,
    exactSplits,
    isFixed,
    day: Number(day),
  };
}