import React from 'react';
import { Caravan, Trees } from 'lucide-react';

export default function HeroBanner({ userName = 'John' }) {
  return (
    <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-[#EEF2FF] via-[#E0E7FF] to-[#DBEAFE] border border-indigo-100/80 px-8 py-7 flex items-center justify-between shadow-sm">
      <div className="z-10 max-w-lg">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#1E2448] tracking-tight flex items-center gap-2">
          Hello, {userName}! <span className="text-2xl">👋</span>
        </h1>
        <p className="text-slate-600 text-sm sm:text-base mt-1.5 font-medium">
          Plan. Collaborate. Split. Travel Better Together!
        </p>
      </div>

      <div className="hidden md:flex items-end gap-3 relative z-10 pr-4">
        <div className="flex items-end -space-x-2 text-emerald-700/80">
          <Trees className="w-12 h-12" />
          <Trees className="w-16 h-16 text-emerald-800/80" />
          <Trees className="w-10 h-10" />
        </div>
        <div className="bg-amber-100/90 border border-amber-300/60 px-3 py-2 rounded-xl flex items-center gap-2 shadow-sm">
          <Caravan className="w-8 h-8 text-orange-600" />
          <span className="text-xs font-semibold text-amber-900">Roadtrip Ready</span>
        </div>
      </div>

      <svg
        className="absolute right-0 bottom-0 h-full w-1/2 text-indigo-300/25 pointer-events-none"
        viewBox="0 0 400 120"
        preserveAspectRatio="none"
      >
        <polygon points="80,120 180,25 280,120" fill="currentColor" />
        <polygon points="190,120 290,15 400,120" fill="currentColor" />
      </svg>
    </div>
  );
}