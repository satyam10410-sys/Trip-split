import React, { useState } from 'react';
import { X, Users } from 'lucide-react';

export default function JoinTripModal({ isOpen, onClose, onJoin }) {
  const [code, setCode] = useState('');
  const [memberName, setMemberName] = useState('');
  const [joinDay, setJoinDay] = useState(1);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = onJoin(code.trim().toUpperCase(), memberName.trim() || 'Guest Traveler', Number(joinDay));
    if (!success) {
      setError('Invalid invite code. Try "RAJ-2026" or create a trip first.');
      return;
    }
    setError('');
    setCode('');
    setMemberName('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-100">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-[#3B389C] flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-[#1E2448]">Join Trip via Invite Code</h2>
          </div>
          <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Invite Code</label>
            <input
              type="text"
              required
              placeholder="e.g. RAJ-2026"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm uppercase font-mono focus:outline-none focus:border-[#3B389C]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Kabir"
                value={memberName}
                onChange={(e) => setMemberName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#3B389C]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Joining on Day</label>
              <input
                type="number"
                min={1}
                max={30}
                value={joinDay}
                onChange={(e) => setJoinDay(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#3B389C]"
              />
            </div>
          </div>

          {error && <p className="text-xs text-rose-600 font-medium">{error}</p>}

          <button
            type="submit"
            className="w-full bg-[#3B389C] hover:bg-[#312E85] text-white font-semibold py-2.5 rounded-xl text-sm transition-colors"
          >
            Join Trip
          </button>
        </form>
      </div>
    </div>
  );
}