import React, { useState } from 'react';
import { Plus, Receipt, Lock } from 'lucide-react';

const CATEGORIES = ['Stay', 'Food', 'Transport', 'Activities', 'Shopping', 'Other'];

export default function ExpenseTrackerTab({ trip, onUpdateTrip }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [day, setDay] = useState(4);
  const [paidBy, setPaidBy] = useState(trip.members[0]?.id || 'u1');
  const [splitType, setSplitType] = useState('equal');
  const [isFixed, setIsFixed] = useState(false);
  const [overrideLateJoiner, setOverrideLateJoiner] = useState(false);

  const currentMember = trip.members.find((m) => m.id === 'u1');
  const isAdmin = currentMember?.role === 'Admin';

  const getEligibleIds = (selectedDay) =>
    trip.members
      .filter((m) => m.active && selectedDay >= m.joinDay && selectedDay <= m.leaveDay)
      .map((m) => m.id);

  const [splitAmong, setSplitAmong] = useState(() => getEligibleIds(4));
  const [exactSplits, setExactSplits] = useState({});
  const [error, setError] = useState('');

  const handleDayChange = (newDay) => {
    const d = Number(newDay);
    setDay(d);
    if (!overrideLateJoiner) {
      setSplitAmong(getEligibleIds(d));
    }
  };

  const toggleMember = (id) => {
    setSplitAmong((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddExpense = (e) => {
    e.preventDefault();
    const numAmount = Number(amount);
    if (!title.trim() || numAmount <= 0) return;

    const canOverride = overrideLateJoiner && isAdmin;
    const effectiveSplitAmong = canOverride
      ? splitAmong
      : splitAmong.filter((id) => {
          const m = trip.members.find((mem) => mem.id === id);
          return m && m.active && Number(day) >= m.joinDay && Number(day) <= m.leaveDay;
        });

    if (splitType === 'equal' && effectiveSplitAmong.length === 0) {
      setError('Select at least one eligible person to split with.');
      return;
    }

    if (splitType === 'exact') {
      const sum = Object.values(exactSplits).reduce((acc, v) => acc + Number(v || 0), 0);
      if (Math.abs(sum - numAmount) > 0.01) {
        setError(`Exact splits (${trip.currency}${sum}) must equal total (${trip.currency}${numAmount}).`);
        return;
      }
    }

    const newExpense = {
      id: `exp-${Date.now()}`,
      title: title.trim(),
      amount: numAmount,
      category,
      day: Number(day),
      paidBy,
      splitType,
      splitAmong: splitType === 'equal' ? effectiveSplitAmong : Object.keys(exactSplits),
      exactSplits: splitType === 'exact' ? exactSplits : null,
      isFixed,
    };

    onUpdateTrip({ ...trip, expenses: [newExpense, ...trip.expenses] });
    setTitle('');
    setAmount('');
    setExactSplits({});
    setOverrideLateJoiner(false);
    setError('');
  };

  const getMemberName = (id) => trip.members.find((m) => m.id === id)?.name || 'Unknown';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Add Expense Form */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs h-fit">
        <h3 className="font-bold text-[#1E2448] text-base mb-4 flex items-center gap-2">
          <Plus className="w-4 h-4 text-[#3B389C]" /> Add Trip Expense
        </h3>

        <form onSubmit={handleAddExpense} className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Description</label>
            <input
              type="text"
              required
              placeholder="e.g. Udaipur Boat Ticket"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Amount ({trip.currency})
              </label>
              <input
                type="number"
                step="0.01"
                required
                placeholder="1500"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Trip Day</label>
              <input
                type="number"
                min={1}
                max={30}
                value={day}
                onChange={(e) => handleDayChange(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Who Paid?</label>
              <select
                value={paidBy}
                onChange={(e) => setPaidBy(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
              >
                {trip.members.map((m) => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Equal vs Exact Toggle */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Split Method</label>
            <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl">
              {['equal', 'exact'].map((mode) => (
                <button
                  type="button"
                  key={mode}
                  onClick={() => setSplitType(mode)}
                  className={`py-1.5 text-xs font-semibold rounded-lg capitalize transition-all ${
                    splitType === mode ? 'bg-white text-[#3B389C] shadow-xs' : 'text-slate-600'
                  }`}
                >
                  {mode} Split
                </button>
              ))}
            </div>
          </div>

          {/* Participant Selection */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Split Among (Auto-filtered for Day {day})
            </label>
            <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
              {trip.members.map((m) => {
                const isLateOrLeft = day < m.joinDay || day > m.leaveDay || !m.active;
                const disabled = isLateOrLeft && !(overrideLateJoiner && isAdmin);
                return (
                  <div key={m.id} className="flex items-center justify-between text-xs bg-slate-50 px-3 py-2 rounded-xl">
                    <label className="flex items-center gap-2 cursor-pointer">
                      {splitType === 'equal' && (
                        <input
                          type="checkbox"
                          disabled={disabled}
                          checked={splitAmong.includes(m.id)}
                          onChange={() => toggleMember(m.id)}
                          className="rounded text-[#3B389C] disabled:opacity-40"
                        />
                      )}
                      <span className={`font-medium ${disabled ? 'text-slate-400' : 'text-slate-700'}`}>
                        {m.name}
                      </span>
                      {isLateOrLeft && (
                        <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded">
                          Joined Day {m.joinDay}
                        </span>
                      )}
                    </label>

                    {splitType === 'exact' && (
                      <input
                        type="number"
                        step="0.01"
                        disabled={disabled}
                        placeholder="0"
                        value={exactSplits[m.id] || ''}
                        onChange={(e) => setExactSplits({ ...exactSplits, [m.id]: e.target.value })}
                        className="w-20 px-2 py-1 rounded-lg border border-slate-200 text-right bg-white disabled:opacity-40"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs font-medium text-slate-600 cursor-pointer">
            <input
              type="checkbox"
              checked={isFixed}
              onChange={(e) => setIsFixed(e.target.checked)}
              className="rounded text-[#3B389C]"
            />
            <span>Mark as Inherent / Fixed Pre-booked Cost</span>
          </label>

          {isAdmin && (
            <label className="flex items-center gap-2 text-xs font-medium text-amber-800 bg-amber-50 px-3 py-2 rounded-xl cursor-pointer">
              <input
                type="checkbox"
                checked={overrideLateJoiner}
                onChange={(e) => setOverrideLateJoiner(e.target.checked)}
                className="rounded text-[#3B389C]"
              />
              <span>Admin Override: Include late joiners from earlier days</span>
            </label>
          )}

          {error && <p className="text-xs text-rose-600 font-medium">{error}</p>}

          <button
            type="submit"
            className="w-full bg-[#3B389C] hover:bg-[#312E85] text-white font-semibold py-2.5 rounded-xl text-sm transition-colors"
          >
            Save Expense
          </button>
        </form>
      </div>

      {/* Expense Feed */}
      <div className="lg:col-span-2 space-y-3">
        {trip.expenses.map((exp) => (
          <div
            key={exp.id}
            className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-xs flex items-center justify-between"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-[#3B389C] flex items-center justify-center shrink-0">
                <Receipt className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-[#1E2448] text-sm">{exp.title}</h4>
                  <span className="text-[11px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-medium">
                    {exp.category}
                  </span>
                  {exp.isFixed && (
                    <span className="text-[11px] bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full font-medium flex items-center gap-1">
                      <Lock className="w-3 h-3" /> Fixed
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Day {exp.day} • Paid by <strong className="text-slate-700">{getMemberName(exp.paidBy)}</strong> • Split ({exp.splitType}) among {exp.splitAmong.length} people
                </p>
              </div>
            </div>
            <div className="text-right font-bold text-base text-[#1E2448]">
              {trip.currency}{exp.amount.toLocaleString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}