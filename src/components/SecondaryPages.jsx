import React, { useState } from 'react';
import { Calendar, MapPin, ArrowRight, RotateCcw, Shield, User } from 'lucide-react';

export function MyTripsPage({ trips, onSelectTrip, onOpenCreate, onOpenJoin }) {
  const [filter, setFilter] = useState('All');

  const filtered =
    filter === 'All' ? trips : trips.filter((t) => (t.status || 'Upcoming') === filter);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[#1E2448]">All Trips</h1>
          <p className="text-xs text-slate-500 mt-0.5">Manage active, upcoming, and closed group trips</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {['All', 'Upcoming', 'Ongoing', 'Closed'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
                filter === status
                  ? 'bg-[#3B389C] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {status}
            </button>
          ))}
          <button
            onClick={onOpenJoin}
            className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[#EAEAF9] text-[#1E2448]"
          >
            Join Trip
          </button>
          <button
            onClick={onOpenCreate}
            className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[#3B389C] text-white"
          >
            + Create Trip
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filtered.map((trip) => (
          <div
            key={trip.id}
            className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs flex flex-col justify-between"
          >
            <div>
              <img src={trip.image} alt={trip.title || trip.name} className="w-full h-32 object-cover" />
              <div className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-[#1E2448] text-base">{trip.title || trip.name}</h3>
                  <span className="text-[11px] bg-indigo-50 text-[#3B389C] px-2.5 py-0.5 rounded-full font-semibold">
                    {trip.status}
                  </span>
                </div>
                <div className="mt-2 space-y-1 text-xs text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{trip.dates || `${trip.startDate} – ${trip.endDate}`}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{trip.origin} → {trip.destination}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="px-4 py-3 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => onSelectTrip(trip.id)}
                className="text-xs font-bold text-[#3B389C] flex items-center gap-1 hover:underline"
              >
                Open Workspace <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProfilePage({ user, onSaveUser }) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveUser({ ...user, name: name.trim() || user.name, email: email.trim() || user.email });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 max-w-xl shadow-xs">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-11 h-11 rounded-xl bg-indigo-50 text-[#3B389C] flex items-center justify-center">
          <User className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-[#1E2448]">Profile</h1>
          <p className="text-xs text-slate-500">Your account details used across trips</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
          />
        </div>
        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="bg-[#3B389C] hover:bg-[#312E85] text-white text-xs font-semibold px-4 py-2.5 rounded-xl"
          >
            Save Profile
          </button>
          {saved && <span className="text-xs font-semibold text-emerald-600">Saved</span>}
        </div>
      </form>
    </div>
  );
}

export function SettingsPage({ defaultCurrency, onChangeCurrency, onResetDemo }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 max-w-xl space-y-5 shadow-xs">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-xl bg-indigo-50 text-[#3B389C] flex items-center justify-center">
          <Shield className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-[#1E2448]">Settings</h1>
          <p className="text-xs text-slate-500">Currency defaults and local database management</p>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">Default Currency</label>
        <select
          value={defaultCurrency}
          onChange={(e) => onChangeCurrency(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
        >
          <option value="₹">INR (₹)</option>
          <option value="$">USD ($)</option>
          <option value="€">EUR (€)</option>
          <option value="£">GBP (£)</option>
        </select>
      </div>

      <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
        <div>
          <div className="text-xs font-bold text-[#1E2448]">Reset Demo Database</div>
          <div className="text-xs text-slate-500">Restore sample Rajasthan trip & expenses</div>
        </div>
        <button
          onClick={onResetDemo}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-rose-50 text-rose-600 hover:bg-rose-100"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset Data
        </button>
      </div>
    </div>
  );
}