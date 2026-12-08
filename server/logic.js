export function toPaise(amount) {
  return Math.round(Number(amount) * 100);
}

export function fromPaise(paise) {
  return Number((paise / 100).toFixed(2));
}

export function splitEqualPaise(totalPaise, participantIds) {
  const count = participantIds.length;
  if (count === 0) return {};
  const base = Math.floor(totalPaise / count);
  const remainder = totalPaise % count;
  const shares = {};
  participantIds.forEach((id, idx) => {
    shares[id] = base + (idx < remainder ? 1 : 0);
  });
  return shares;
}

export function getEligibleMembers(members, expenseDay, { includeAllOverride = false } = {}) {
  if (includeAllOverride) return members.filter((m) => m.active !== false);
  return members.filter((m) => {
    const joined = Number(m.joinDay ?? 1);
    const left = Number(m.leaveDay ?? 9999);
    return m.active !== false && expenseDay >= joined && expenseDay <= left;
  });
}

export function computeTripSummary(trip, members, expenses) {
  const paidPaise = {};
  const consumedPaise = {};
  const byCategoryPaise = {};
  const byDayPaise = {};
  let totalPaise = 0;

  members.forEach((m) => {
    paidPaise[m.userId] = 0;
    consumedPaise[m.userId] = 0;
  });

  expenses.forEach((exp) => {
    const amtPaise = toPaise(exp.amount);
    totalPaise += amtPaise;

    paidPaise[exp.paidBy] = (paidPaise[exp.paidBy] || 0) + amtPaise;
    byCategoryPaise[exp.category] = (byCategoryPaise[exp.category] || 0) + amtPaise;
    const dayKey = `Day ${exp.day || 1}`;
    byDayPaise[dayKey] = (byDayPaise[dayKey] || 0) + amtPaise;

    if (exp.splitType === 'exact' && exp.exactSplits) {
      Object.entries(exp.exactSplits).forEach(([userId, val]) => {
        consumedPaise[userId] = (consumedPaise[userId] || 0) + toPaise(val);
      });
    } else {
      const participants = Array.isArray(exp.participants) ? exp.participants : [];
      const shares = splitEqualPaise(amtPaise, participants);
      Object.entries(shares).forEach(([userId, sharePaise]) => {
        consumedPaise[userId] = (consumedPaise[userId] || 0) + sharePaise;
      });
    }
  });

  const balances = members.map((m) => {
    const paid = paidPaise[m.userId] || 0;
    const consumed = consumedPaise[m.userId] || 0;
    const netPaise = paid - consumed;
    return {
      userId: m.userId,
      name: m.name,
      role: m.role,
      joinDay: m.joinDay ?? 1,
      leaveDay: m.leaveDay ?? null,
      amountPaid: fromPaise(paid),
      amountConsumed: fromPaise(consumed),
      netBalance: fromPaise(netPaise),
      _netPaise: netPaise,
    };
  });

  const debtors = balances
    .filter((b) => b._netPaise < 0)
    .map((b) => ({ userId: b.userId, name: b.name, amount: -b._netPaise }))
    .sort((a, b) => b.amount - a.amount);

  const creditors = balances
    .filter((b) => b._netPaise > 0)
    .map((b) => ({ userId: b.userId, name: b.name, amount: b._netPaise }))
    .sort((a, b) => b.amount - a.amount);

  const settlements = [];
  let i = 0;
  let j = 0;
  while (i < debtors.length && j < creditors.length) {
    const transferPaise = Math.min(debtors[i].amount, creditors[j].amount);
    if (transferPaise > 0) {
      settlements.push({
        fromUserId: debtors[i].userId,
        from: debtors[i].name,
        toUserId: creditors[j].userId,
        to: creditors[j].name,
        amount: fromPaise(transferPaise),
      });
    }
    debtors[i].amount -= transferPaise;
    creditors[j].amount -= transferPaise;
    if (debtors[i].amount === 0) i++;
    if (creditors[j].amount === 0) j++;
  }

  return {
    tripId: trip.id,
    status: trip.status,
    totalExpenditure: fromPaise(totalPaise),
    perPersonAverage: members.length ? fromPaise(Math.round(totalPaise / members.length)) : 0,
    balances: balances.map(({ _netPaise, ...rest }) => rest),
    settlements,
    categoryBreakdown: Object.entries(byCategoryPaise).map(([category, p]) => ({
      category,
      amount: fromPaise(p),
    })),
    dayBreakdown: Object.entries(byDayPaise).map(([day, p]) => ({
      day,
      amount: fromPaise(p),
    })),
  };
}