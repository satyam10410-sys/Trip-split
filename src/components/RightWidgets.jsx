import React from 'react';
import { Calendar, MapPin, Scale, ArrowRight, CheckCircle2, Signpost } from 'lucide-react';

export default function RightWidgets() {
  const balances = [
    { name: 'You', amount: '+1,250', positive: true, initials: 'JD' },
    { name: 'Sarah', amount: '-620', positive: false, initials: 'SR' },
    { name: 'Mike', amount: '-630', positive: false, initials: 'MK' },
  ];

  return (
    <div className="space-y-5">
      {/* Upcoming Trip Widget */}
      <div className="bg-white rounded-2xl border border-slate-200/70 p-5 shadow-xs">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 text-sm font-bold text-[#1E2448]">
            <Calendar className="w-4 h-4 text-[#3B389C]" />
            <span>Upcoming Trip</span>
          </div>
          <button className="text-xs font-semibold text-[#3B389C] hover:underline flex items-center gap-1">
            View Details <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <img
          src="https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=600&q=80"
          alt="Rajasthan Adventure"
          className="w-full h-24 object-cover rounded-xl mb-3"
        />

        <h3 className="font-bold text-[#1E2448] text-sm">Rajasthan Adventure</h3>
        <div className="mt-1.5 space-y-1 text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span>Dec 15 – Dec 20, 2025</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            <span>Delhi → Udaipur</span>
          </div>
        </div>

        <div className="mt-4 bg-[#EEF2FF] text-[#2B2E7A] py-2 rounded-xl text-center text-xs font-semibold">
          <span className="font-bold text-sm mr-1">5</span> days left
        </div>
      </div>

      {/* Your Balances Widget */}
      <div className="bg-white rounded-2xl border border-slate-200/70 p-5 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-sm font-bold text-[#1E2448]">
            <Scale className="w-4 h-4 text-[#3B389C]" />
            <span>Your Balances</span>
          </div>
          <button className="text-xs font-semibold text-[#3B389C] hover:underline flex items-center gap-1">
            View All <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="space-y-3">
          {balances.map((person, idx) => (
            <div key={idx} className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-slate-100 text-[#1E2448] font-bold flex items-center justify-center text-[10px]">
                  {person.initials}
                </div>
                <span className="font-medium text-slate-700">{person.name}</span>
              </div>
              <span
                className={`font-bold ${
                  person.positive ? 'text-emerald-600' : 'text-rose-500'
                }`}
              >
                ₹ {person.amount}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-center gap-1.5 text-xs font-medium text-slate-600">
          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          <span>You're all set! 🎉</span>
        </div>
      </div>

      {/* Decorative Signpost Card */}
      <div className="bg-gradient-to-br from-[#F3E8FF] via-[#EDE9FE] to-[#E0E7FF] rounded-2xl p-5 border border-indigo-100 flex items-center justify-between">
        <div className="w-12 h-12 rounded-2xl bg-white/80 flex items-center justify-center shadow-xs shrink-0">
          <Signpost className="w-6 h-6 text-amber-700" />
        </div>
        <div className="text-right">
          <div className="font-bold italic text-[#1E2448] text-base leading-tight">
            Good Trips.
            <br />
            Better Together!
          </div>
        </div>
      </div>
    </div>
  );
}