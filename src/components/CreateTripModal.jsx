import React, { useState } from 'react';
import { X, Plane } from 'lucide-react';

export default function CreateTripModal({ isOpen, onClose, onCreate }) {
  const [title, setTitle] = useState('');
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [startDate, setStartDate] = useState('2026-12-15');
  const [endDate, setEndDate] = useState('2026-12-20');
  const [currency, setCurrency] = useState('₹');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !origin || !destination) return;

    const code = `${title.slice(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const newTrip = {
      id: `trip-${Date.now()}`,
      title,
      inviteCode: code,
      status: 'Upcoming',
      origin,
      destination,
      startDate,
      endDate,
      currency,
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
      members: [
        { id: 'u1', name: 'John (You)', initials: 'JD', role: 'Admin', joinDay: 1, leaveDay: 10, active: true },
      ],
      stops: [
        { id: `s-${Date.now()}-1`, city: origin, arrival: 'Day 1, 08:00 AM', departure: 'Day 1, 09:00 AM', duration: 'Start', modeToNext: 'Car/Cab', notes: 'Departure point' },
        { id: `s-${Date.now()}-2`, city: destination, arrival: 'End Day, 06:00 PM', departure: '-', duration: 'Final Stop', modeToNext: 'End', notes: 'Destination' },
      ],
      expenses: [],
    };

    onCreate(newTrip);
    setTitle('');
    setOrigin('');
    setDestination('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-100">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-[#3B389C] flex items-center justify-center">
              <Plane className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-[#1E2448]">Create New Trip</h2>
          </div>
          <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Trip Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Manali Winter Expedition"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#3B389C]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Origin</label>
              <input
                type="text"
                required
                placeholder="Delhi"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#3B389C]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Destination</label>
              <input
                type="text"
                required
                placeholder="Manali"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#3B389C]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Start Date</label>
              <input
                type="date"
                required
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#3B389C]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">End Date</label>
              <input
                type="date"
                required
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#3B389C]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Base Currency</label>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-[#3B389C]"
            >
              <option value="₹">INR (₹)</option>
              <option value="$">USD ($)</option>
              <option value="€">EUR (€)</option>
              <option value="£">GBP (£)</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-[#3B389C] hover:bg-[#312E85] text-white font-semibold py-2.5 rounded-xl text-sm transition-colors mt-2"
          >
            Create Trip
          </button>
        </form>
      </div>
    </div>
  );
}