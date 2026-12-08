import React from 'react';
import { CheckCircle2, ArrowRight, Copy } from 'lucide-react';
import { calculateTripFinancials } from '../utils/tripMath';

export default function SettlementTab({ trip, onCloseTrip }) {
  const { totalSpend, memberStats, settlements, categoryBreakdown, dayBreakdown } =
    calculateTripFinancials(trip);

  const maxCat = Math.max(...categoryBreakdown.map((c) => c.amount), 1);
  const maxDay = Math.max(...dayBreakdown.map((d) => d.amount), 1);

  const copyInstructions = () => {
    const text = settlements
      .map((s) => `${s.from} pays ${s.to} ${trip.currency}${s.amount}`)
      .join('\n');
    navigator.clipboard.writeText(`TripSplit Settlement (${trip.title}):\n${text}`);
    alert('Settlement instructions copied!');
  };

  return (
    <div className="space-y-6">
      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="text-xs font-semibold text-slate-500">Total Trip Expenditure</div>
          <div className="text-2xl font-bold text-[#1E2448] mt-1">
            {trip.currency}{totalSpend.toLocaleString()}
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="text-xs font-semibold text-slate-500">Avg Per-Person Spend</div>
          <div className="text-2xl font-bold text-[#3B389C] mt-1">
            {trip.currency}{(totalSpend / Math.max(memberStats.length, 1)).toFixed(0)}
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-slate-500">Trip Status</div>
            <div className="text-lg font-bold text-emerald-600 mt-1">{trip.status}</div>
          </div>
          {trip.status !== 'Closed' && (
            <button
              onClick={onCloseTrip}
              className="bg-[#3B389C] hover:bg-[#312E85] text-white text-xs font-semibold px-4 py-2.5 rounded-xl"
            >
              Close Trip
            </button>
          )}
        </div>
      </div>

      {/* Category-Wise & Day-Wise Visual Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <h3 className="font-bold text-[#1E2448] text-sm mb-4">Category-Wise Spend</h3>
          <div className="space-y-3">
            {categoryBreakdown.map((cat) => (
              <div key={cat.name}>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>{cat.name}</span>
                  <span>{trip.currency}{cat.amount.toLocaleString()}</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#3B389C] rounded-full"
                    style={{ width: `${(cat.amount / maxCat) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <h3 className="font-bold text-[#1E2448] text-sm mb-4">Day-Wise Spending Trend</h3>
          <div className="space-y-3">
            {dayBreakdown.map((d) => (
              <div key={d.day}>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>{d.day}</span>
                  <span>{trip.currency}{d.amount.toLocaleString()}</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-teal-500 rounded-full"
                    style={{ width: `${(d.amount / maxDay) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Per-Person Paid vs Consumed Table */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs overflow-x-auto">
        <h3 className="font-bold text-[#1E2448] text-sm mb-3">Paid vs. Consumed Audit</h3>
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 text-slate-500">
              <th className="py-2">Member</th>
              <th className="py-2">Active Window</th>
              <th className="py-2">Total Paid</th>
              <th className="py-2">Actual Share</th>
              <th className="py-2">Net Balance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {memberStats.map((m) => (
              <tr key={m.id}>
                <td className="py-2.5 font-bold text-[#1E2448]">{m.name}</td>
                <td className="py-2.5 text-slate-500">Day {m.joinDay} – {m.leaveDay}</td>
                <td className="py-2.5 font-semibold">{trip.currency}{m.paid.toFixed(2)}</td>
                <td className="py-2.5 font-semibold">{trip.currency}{m.consumed.toFixed(2)}</td>
                <td className={`py-2.5 font-bold ${m.net >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {m.net >= 0 ? `+${trip.currency}${m.net.toFixed(2)}` : `-${trip.currency}${Math.abs(m.net).toFixed(2)}`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Final Minimized Payment Instructions */}
      <div className="bg-gradient-to-r from-[#181F44] to-[#2B2E7A] text-white p-6 rounded-2xl shadow-md">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <h3 className="font-bold text-base">Final Payment Instructions ({settlements.length} Transfers)</h3>
          </div>
          <button
            onClick={copyInstructions}
            className="flex items-center gap-1.5 text-xs bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-lg font-semibold"
          >
            <Copy className="w-3.5 h-3.5" /> Copy Plan
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {settlements.map((s, idx) => (
            <div key={idx} className="bg-white/10 rounded-xl p-3.5 flex items-center justify-between text-sm">
              <div className="flex items-center gap-2 font-semibold">
                <span>{s.from}</span>
                <ArrowRight className="w-4 h-4 text-indigo-300" />
                <span>{s.to}</span>
              </div>
              <span className="font-bold text-emerald-300">
                {trip.currency}{s.amount.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}