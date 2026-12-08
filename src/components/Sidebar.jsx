import React from 'react';
import { Home, Briefcase, UserPlus, User, Settings, LogOut, Mountain, Plane } from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'my-trips', label: 'My Trips', icon: Briefcase },
  { id: 'join-trip', label: 'Join Trip', icon: UserPlus },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ activeTab, setActiveTab, onLogout }) {
  return (
    <aside className="w-60 bg-[#181F44] text-white flex flex-col justify-between min-h-screen relative overflow-hidden shrink-0 select-none">
      <div className="p-5 z-10">
        <div className="flex flex-col items-center justify-center py-4 mb-6">
          <div className="w-12 h-10 bg-indigo-500/20 rounded-xl flex items-center justify-center mb-1.5 border border-indigo-400/20">
            <Mountain className="w-7 h-7 text-indigo-300" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">TripSplit</span>
        </div>

        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#3A3D98] text-white shadow-md shadow-indigo-950/40'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="absolute bottom-28 -left-4 opacity-10 pointer-events-none transform -rotate-12">
        <Plane className="w-36 h-36 text-indigo-200" />
      </div>

      <div className="p-5 border-t border-white/10 z-10">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3.5 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}