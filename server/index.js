import express from 'express';
import cors from 'cors';
import {
  computeTripSummary,
  getEligibleMembers,
  splitEqualPaise,
  fromPaise,
  toPaise,
} from './logic.js';

const app = express();
app.use(cors());
app.use(express.json());

const db = {
  users: [
    {
      id: 'u1',
      name: 'John Doe',
      email: 'john@tripsplit.app',
      password: 'demo1234',
    },
  ],
  trips: [],
  members: [],
  expenses: [],
};

const getActor = (req) => req.header('x-user-id') || 'u1';

const getMembership = (tripId, userId) =>
  db.members.find((m) => m.tripId === tripId && m.userId === userId);

const requireMember = (req, res, next) => {
  const actorId = getActor(req);
  const trip = db.trips.find((t) => t.id === req.params.id);
  if (!trip) {
    return res.status(404).json({ error: 'Trip not found' });
  }
  const member = getMembership(trip.id, actorId);
  if (!member) {
    return res.status(403).json({ error: 'Not a trip member' });
  }
  req.trip = trip;
  req.actorId = actorId;
  req.member = member;
  next();
};

const requireAdmin = (req, res, next) => {
  if (req.member.role !== 'Admin') {
    return res.status(403).json({ error: 'Admin permission required' });
  }
  next();
};

// Health check
app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'TripSplit API' });
});

// Authentication
app.post('/register', (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required.' });
  }
  if (String(password).length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters.' });
  }
  const cleanEmail = String(email).trim().toLowerCase();
  const existing = db.users.find((u) => u.email.toLowerCase() === cleanEmail);
  if (existing) {
    return res.status(409).json({ error: 'An account with this email already exists.' });
  }
  const user = {
    id: `user-${Date.now()}`,
    name: String(name).trim(),
    email: cleanEmail,
    password: String(password),
  };
  db.users.push(user);
  res.status(201).json({
    user: { id: user.id, name: user.name, email: user.email },
  });
});

app.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }
  const cleanEmail = String(email).trim().toLowerCase();
  const user = db.users.find((u) => u.email.toLowerCase() === cleanEmail);
  if (!user || user.password !== String(password)) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }
  res.json({
    user: { id: user.id, name: user.name, email: user.email },
  });
});

// Trips
app.post('/trips', (req, res) => {
  const actorId = getActor(req);
  const actor = db.users.find((u) => u.id === actorId) || { id: actorId, name: 'Member' };
  const {
    name,
    origin,
    destination,
    dates,
    currency = '₹',
    status = 'Upcoming',
    stops = [],
  } = req.body;

  if (!name || !origin || !destination) {
    return res.status(400).json({ error: 'Trip name, origin, and destination are required.' });
  }

  const inviteCode = `TRIP-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
  const trip = {
    id: `trip-${Date.now()}`,
    name,
    origin,
    destination,
    dates: dates || '',
    currency,
    adminId: actorId,
    status,
    inviteCode,
    stops,
  };

  db.trips.push(trip);
  db.members.push({
    id: `mem-${Date.now()}`,
    tripId: trip.id,
    userId: actor.id,
    name: actor.name,
    role: 'Admin',
    joinedAt: new Date().toISOString(),
    leftAt: null,
    joinDay: 1,
    leaveDay: 9999,
    active: true,
  });

  res.status(201).json(trip);
});

app.get('/trips', (req, res) => {
  const actorId = getActor(req);
  const memberTripIds = new Set(
    db.members.filter((m) => m.userId === actorId).map((m) => m.tripId)
  );
  const userTrips = db.trips.filter(
    (t) => memberTripIds.has(t.id) || t.adminId === actorId
  );
  res.json(userTrips);
});

app.get('/trips/:id', requireMember, (req, res) => {
  const members = db.members.filter((m) => m.tripId === req.trip.id);
  const expenses = db.expenses.filter((e) => e.tripId === req.trip.id);
  res.json({ ...req.trip, members, expenses });
});

// Invitations & Joining
app.post('/trips/:id/invite', requireMember, requireAdmin, (req, res) => {
  if (!req.trip.inviteCode) {
    req.trip.inviteCode = `TRIP-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
  }
  res.json({ inviteCode: req.trip.inviteCode, tripId: req.trip.id });
});

app.post('/trips/join/:code', (req, res) => {
  const trip = db.trips.find((t) => t.inviteCode === req.params.code);
  if (!trip) {
    return res.status(404).json({ error: 'Invite code not found' });
  }
  const { userId, name, joinDay = 1 } = req.body;
  const uid = userId || `user-${Date.now()}`;
  let member = getMembership(trip.id, uid);

  if (!member) {
    member = {
      id: `mem-${Date.now()}`,
      tripId: trip.id,
      userId: uid,
      name: name || 'New Member',
      role: 'Member',
      joinedAt: new Date().toISOString(),
      leftAt: null,
      joinDay: Number(joinDay) || 1,
      leaveDay: 9999,
      active: true,
    };
    db.members.push(member);
  }

  res.status(201).json({ trip, member });
});

// Members & Leaving
app.get('/trips/:id/members', requireMember, (req, res) => {
  res.json(db.members.filter((m) => m.tripId === req.trip.id));
});

app.patch('/trips/:id/members/:userId', requireMember, (req, res) => {
  const target = getMembership(req.trip.id, req.params.userId);
  if (!target) {
    return res.status(404).json({ error: 'Member not found' });
  }
  const isSelf = req.actorId === req.params.userId;
  if (req.member.role !== 'Admin' && !isSelf) {
    return res.status(403).json({ error: 'Only Admin or self can update membership' });
  }
  if (req.body.role && req.member.role !== 'Admin') {
    return res.status(403).json({ error: 'Only Admin can change roles' });
  }

  Object.assign(target, {
    active: req.body.active !== undefined ? Boolean(req.body.active) : false,
    leftAt: req.body.leftAt || new Date().toISOString(),
    leaveDay:
      req.body.leaveDay !== undefined ? Number(req.body.leaveDay) : target.leaveDay,
    role: req.body.role || target.role,
  });

  res.json(target);
});

// Route
app.patch('/trips/:id/route', requireMember, (req, res) => {
  if (Array.isArray(req.body.stops)) {
    req.trip.stops = req.body.stops.map((stop, idx) => ({
      ...stop,
      order: idx + 1,
    }));
  }
  if (req.body.origin) req.trip.origin = req.body.origin;
  if (req.body.destination) req.trip.destination = req.body.destination;
  res.json(req.trip);
});

// Expenses
app.post('/trips/:id/expenses', requireMember, (req, res) => {
  const members = db.members.filter((m) => m.tripId === req.trip.id);
  const {
    title,
    amount,
    category = 'Other',
    paidBy,
    participants,
    date,
    day = 1,
    splitType = 'equal',
    exactSplits = null,
    isFixed = false,
    overrideLateJoiner = false,
  } = req.body;

  const canOverride = Boolean(overrideLateJoiner) && req.member.role === 'Admin';
  const eligibleIds = new Set(
    getEligibleMembers(members, Number(day), { includeAllOverride: canOverride }).map(
      (m) => m.userId
    )
  );

  const finalParticipants =
    Array.isArray(participants) && participants.length > 0
      ? participants.filter((id) => (canOverride ? true : eligibleIds.has(id)))
      : [...eligibleIds];

  if (finalParticipants.length === 0) {
    return res
      .status(400)
      .json({ error: 'No eligible participants for this expense day' });
  }

  const totalPaise = toPaise(amount);
  const equalSharesPaise = splitEqualPaise(totalPaise, finalParticipants);
  const computedSplits = Object.fromEntries(
    Object.entries(equalSharesPaise).map(([uid, p]) => [uid, fromPaise(p)])
  );

  const expense = {
    id: `exp-${Date.now()}`,
    tripId: req.trip.id,
    title,
    amount: fromPaise(totalPaise),
    category,
    paidBy: paidBy || req.actorId,
    participants: finalParticipants,
    date: date || new Date().toISOString().slice(0, 10),
    day: Number(day),
    splitType,
    exactSplits: splitType === 'exact' ? exactSplits : computedSplits,
    isFixed: Boolean(isFixed),
  };

  db.expenses.push(expense);
  res.status(201).json(expense);
});

app.get('/trips/:id/expenses', requireMember, (req, res) => {
  res.json(db.expenses.filter((e) => e.tripId === req.trip.id));
});

// Balances, Settlement & Closing
app.get('/trips/:id/balances', requireMember, (req, res) => {
  const members = db.members.filter((m) => m.tripId === req.trip.id);
  const expenses = db.expenses.filter((e) => e.tripId === req.trip.id);
  const summary = computeTripSummary(req.trip, members, expenses);
  res.json({ balances: summary.balances });
});

app.get('/trips/:id/settlement', requireMember, (req, res) => {
  const members = db.members.filter((m) => m.tripId === req.trip.id);
  const expenses = db.expenses.filter((e) => e.tripId === req.trip.id);
  res.json(computeTripSummary(req.trip, members, expenses));
});

app.patch('/trips/:id/close', requireMember, requireAdmin, (req, res) => {
  req.trip.status = 'Closed';
  const members = db.members.filter((m) => m.tripId === req.trip.id);
  const expenses = db.expenses.filter((e) => e.tripId === req.trip.id);
  res.json({
    trip: req.trip,
    summary: computeTripSummary(req.trip, members, expenses),
  });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`TripSplit API running on http://localhost:${PORT}`);
});