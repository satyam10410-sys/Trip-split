export function calculateTripFinancials(trip) {
  const members = trip.members || [];
  const expenses = trip.expenses || [];

  const paidMap = {};
  const consumedMap = {};
  const categoryMap = {};
  const dayMap = {};

  members.forEach((m) => {
    paidMap[m.id] = 0;
    consumedMap[m.id] = 0;
  });

  let totalCents = 0;

  expenses.forEach((exp) => {
    const amountCents = Math.round(Number(exp.amount) * 100);
    totalCents += amountCents;

    if (paidMap[exp.paidBy] !== undefined) {
      paidMap[exp.paidBy] += amountCents;
    }

    categoryMap[exp.category] = (categoryMap[exp.category] || 0) + amountCents;
    dayMap[exp.day] = (dayMap[exp.day] || 0) + amountCents;

    if (exp.splitType === 'exact' && exp.exactSplits) {
      Object.entries(exp.exactSplits).forEach(([memberId, val]) => {
        if (consumedMap[memberId] !== undefined) {
          consumedMap[memberId] += Math.round(Number(val) * 100);
        }
      });
    } else {
      const participants = exp.splitAmong || [];
      if (participants.length > 0) {
        const baseShare = Math.floor(amountCents / participants.length);
        const remainder = amountCents % participants.length;
        participants.forEach((memberId, idx) => {
          if (consumedMap[memberId] !== undefined) {
            consumedMap[memberId] += baseShare + (idx < remainder ? 1 : 0);
          }
        });
      }
    }
  });

  const memberStats = members.map((m) => {
    const paid = paidMap[m.id] / 100;
    const consumed = consumedMap[m.id] / 100;
    const net = (paidMap[m.id] - consumedMap[m.id]) / 100;
    return { ...m, paid, consumed, net };
  });

  // Greedy Min-Cash-Flow Debt Simplification
  const debtors = [];
  const creditors = [];

  members.forEach((m) => {
    const diff = paidMap[m.id] - consumedMap[m.id];
    if (diff < -1) debtors.push({ id: m.id, name: m.name, amount: -diff });
    else if (diff > 1) creditors.push({ id: m.id, name: m.name, amount: diff });
  });

  debtors.sort((a, b) => b.amount - a.amount);
  creditors.sort((a, b) => b.amount - a.amount);

  const settlements = [];
  let i = 0;
  let j = 0;

  while (i < debtors.length && j < creditors.length) {
    const payCents = Math.min(debtors[i].amount, creditors[j].amount);
    if (payCents > 0) {
      settlements.push({
        from: debtors[i].name,
        to: creditors[j].name,
        amount: Number((payCents / 100).toFixed(2)),
      });
    }
    debtors[i].amount -= payCents;
    creditors[j].amount -= payCents;

    if (debtors[i].amount === 0) i++;
    if (creditors[j].amount === 0) j++;
  }

  return {
    totalSpend: totalCents / 100,
    memberStats,
    settlements,
    categoryBreakdown: Object.entries(categoryMap).map(([name, cents]) => ({
      name,
      amount: cents / 100,
    })),
    dayBreakdown: Object.entries(dayMap)
      .sort((a, b) => Number(a[0]) - Number(b[0]))
      .map(([day, cents]) => ({
        day: `Day ${day}`,
        amount: cents / 100,
      })),
  };
}