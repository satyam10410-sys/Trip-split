import React, { useState } from 'react';
import { ArrowLeft, Copy, Map, Receipt, Scale, PieChart } from 'lucide-react';
import RoutePlannerTab from './RoutePlannerTab';
import ExpenseTrackerTab from './ExpenseTrackerTab';
import BalancesTab from './BalancesTab';
import SettlementTab from './SettlementTab';

export default function TripWorkspace({ trip, onBack, onUpdateTrip }) {
  const [tab, setTab] = useState('route');

  const copyCode = () => {
    navigator.clipboard.writeText(trip.inviteCode);
    alert(`Invite code ${trip.inviteCode} copied!`);
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-xl font-bold text-[#1E2448]">{trip.title}</h1>
              <span className="text-xs font-semibold bg-indigo-50 text-[#3B389C] px-2.5 py-0.5 rounded-full">
                {trip.status}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              {trip.origin} → {trip.destination} • {trip.members.length} Members
            </p>
          </div>
        </div>

        <button
          onClick={copyCode}
          className="flex items-center gap-2 bg-[#EEF2FF] hover:bg-indigo-100 text-[#3B389C] px-4 py-2 rounded-xl text-xs font-bold"
        >
          <span>Invite Code: {trip.inviteCode}</span>
          <Copy className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'route', label: '3. Route Planner', icon: Map },
          { id: 'expenses', label: '4. Expense Tracker', icon: Receipt },
          { id: 'balances', label: '5. Live Balances', icon: Scale },
          { id: 'settlement', label: '6. Final Settlement', icon: PieChart },
        ].map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                active
                  ? 'bg-[#3B389C] text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/70'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Workspace Screen */}
      {tab === 'route' && <RoutePlannerTab trip={trip} onUpdateTrip={onUpdateTrip} />}
      {tab === 'expenses' && <ExpenseTrackerTab trip={trip} onUpdateTrip={onUpdateTrip} />}
      {tab === 'balances' && <BalancesTab trip={trip} onUpdateTrip={onUpdateTrip} />}
      {tab === 'settlement' && (
        <SettlementTab
          trip={trip}
          onCloseTrip={() => onUpdateTrip({ ...trip, status: 'Closed' })}
        />
      )}
    </div>
  );
}