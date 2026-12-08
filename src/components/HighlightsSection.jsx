import React from 'react';
import { MapPin, Calculator, BarChart3, Handshake, Star } from 'lucide-react';

const highlights = [
  {
    title: 'Multi-Stop Routes',
    subtitle: 'Plan complex trips',
    icon: MapPin,
    bg: 'bg-teal-50',
    color: 'text-teal-600',
  },
  {
    title: 'Smart Expense Split',
    subtitle: 'Fair & accurate',
    icon: Calculator,
    bg: 'bg-indigo-50',
    color: 'text-indigo-600',
  },
  {
    title: 'Detailed Analytics',
    subtitle: 'Track & visualize',
    icon: BarChart3,
    bg: 'bg-emerald-50',
    color: 'text-emerald-600',
  },
  {
    title: 'Minimal Settlement',
    subtitle: 'Pay less, settle easily',
    icon: Handshake,
    bg: 'bg-purple-50',
    color: 'text-purple-600',
  },
];

export default function HighlightsSection() {
  return (
    <section className="bg-white rounded-2xl border border-slate-200/70 p-5 shadow-xs">
      <div className="flex items-center gap-2 mb-4">
        <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
        <h2 className="text-base font-bold text-[#1E2448]">TripSplit Highlights</h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
        {highlights.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="flex flex-col items-center text-center px-3 py-3">
              <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center mb-2.5`}>
                <Icon className={`w-5 h-5 ${item.color}`} />
              </div>
              <div className="text-xs font-bold text-[#1E2448]">{item.title}</div>
              <div className="text-[11px] text-slate-500 mt-0.5">{item.subtitle}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}