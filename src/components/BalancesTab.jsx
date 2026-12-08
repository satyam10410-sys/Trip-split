import React from 'react';
import { ArrowRight, UserMinus } from 'lucide-react';
import { calculateTripFinancials } from '../utils/tripMath';

export default function BalancesTab({ trip, onUpdateTrip }) {
  const { memberStats, settlements } = calculateTripFinancials(trip);

  const markLeftEarly = (memberId) => {
    const leaveDay = Number(prompt('Enter the last active day for this member (e.g., 3):', '3'));
    if (!leaveDay || leaveDay < 1) return;
    const updated = trip.members.map((m) =>
      m.id === memberId ? { ...m, leaveDay, active: false } : m
    );
    onUpdateTrip({ ...trip, members: updated });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Individual Net Balances */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
        <h3 className="font-bold text-[#1E2448] text-base mb-4">Individual Net Balances</h3>
        <div className="space-y-3">
          {memberStats.map((m) => (
            <div key={m.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-[#1E2448]">{m.name}</span>
                  <span className="text-[11px] bg-indigo-100 text-[#3B389C] px-2 py-0.5 rounded-full font-semibold">
                    Days {m.joinDay}–{m.leaveDay}
                  </span>
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  Paid: {trip.currency}{m.paid.toFixed(2)} • Share: {trip.currency}{m.consumed.toFixed(2)}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span
                  className={`font-bold text-sm ${
                    m.net > 0 ? 'text-emerald-600' : m.net < 0 ? 'text-rose-600' : 'text-slate-500'
                  }`}
                >
                  {m.net > 0 ? `Owed ${trip.currency}${m.net.toFixed(2)}` : m.net < 0 ? `Owes ${trip.currency}${Math.abs(m.net).toFixed(2)}` : 'Settled'}
                </span>

                {m.role !== 'Admin' && m.active && (
                  <button
                    onClick={() => markLeftEarly(m.id)}
                    title="Mark Left Early"
                    className="p-1.5 text-slate-400 hover:text-amber-600 rounded-lg"
                  >
                    <UserMinus className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Simplified Who Owes Whom */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
        <h3 className="font-bold text-[#1E2448] text-base mb-4">Live Simplified Transfers</h3>
        {settlements.length === 0 ? (
          <p className="text-sm text-slate-500">Everyone is squared up!</p>
        ) : (
          <div className="space-y-3">
            {settlements.map((s, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3.5 rounded-xl border border-indigo-100 bg-indigo-50/40"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-[#1E2448]">
                  <span className="text-rose-600">{s.from}</span>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                  <span className="text-emerald-700">{s.to}</span>
                </div>
                <span className="font-bold text-sm text-[#3B389C]">
                  {trip.currency}{s.amount.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}