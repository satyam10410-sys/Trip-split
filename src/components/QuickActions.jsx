import React from 'react';
import { Plane, Users, MapPin } from 'lucide-react';

export default function QuickActions({ onCreateTrip, onJoinTrip, onViewTrips }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {/* Create Trip */}
      <button
        onClick={onCreateTrip}
        className="bg-[#3B389C] hover:bg-[#312E85] text-white p-5 rounded-2xl flex items-center gap-4 text-left transition-all shadow-sm hover:shadow-md group"
      >
        <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
          <Plane className="w-5 h-5 text-white" />
        </div>
        <div>
          <div className="font-semibold text-base">Create Trip</div>
          <div className="text-xs text-indigo-200 mt-0.5 leading-snug">
            Start planning your next adventure
          </div>
        </div>
      </button>

      {/* Join Trip */}
      <button
        onClick={onJoinTrip}
        className="bg-[#EAEAF9] hover:bg-[#E0E0F7] text-[#1E2448] p-5 rounded-2xl flex items-center gap-4 text-left transition-all border border-indigo-200/50 group"
      >
        <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
          <Users className="w-5 h-5 text-[#3B389C]" />
        </div>
        <div>
          <div className="font-semibold text-base">Join Trip</div>
          <div className="text-xs text-slate-600 mt-0.5">Use an invite code</div>
        </div>
      </button>

      {/* View My Trips */}
      <button
        onClick={onViewTrips}
        className="bg-[#E1F5EE] hover:bg-[#D3EFE5] text-[#1E2448] p-5 rounded-2xl flex items-center gap-4 text-left transition-all border border-emerald-200/50 group"
      >
        <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
          <MapPin className="w-5 h-5 text-teal-700" />
        </div>
        <div>
          <div className="font-semibold text-base">View My Trips</div>
          <div className="text-xs text-slate-600 mt-0.5">See all your trips</div>
        </div>
      </button>
    </div>
  );
}