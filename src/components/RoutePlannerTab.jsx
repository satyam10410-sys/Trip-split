import React, { useState } from 'react';
import { Plus, ArrowUp, ArrowDown, Trash2, Clock, FileText } from 'lucide-react';

const MODES = ['Car/Cab', 'Train', 'Bus', 'Flight', 'Bike/Two-Wheeler', 'Walking'];

export default function RoutePlannerTab({ trip, onUpdateTrip }) {
  const [newCity, setNewCity] = useState('');
  const [insertIndex, setInsertIndex] = useState(trip.stops.length - 1);
  const [arrival, setArrival] = useState('Day 3, 04:00 PM');
  const [departure, setDeparture] = useState('Day 4, 08:00 AM');
  const [duration, setDuration] = useState('16 hrs');
  const [notes, setNotes] = useState('');

  const handleAddStop = (e) => {
    e.preventDefault();
    if (!newCity.trim()) return;

    const newStop = {
      id: `s-${Date.now()}`,
      city: newCity.trim(),
      arrival,
      departure,
      duration,
      modeToNext: 'Car/Cab',
      notes: notes.trim() || 'Stopover',
    };

    const updatedStops = [...trip.stops];
    const safeIdx = Math.max(1, Math.min(Number(insertIndex), updatedStops.length));
    updatedStops.splice(safeIdx, 0, newStop);

    onUpdateTrip({ ...trip, stops: updatedStops });
    setNewCity('');
    setNotes('');
  };

  const moveStop = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= trip.stops.length) return;
    const copy = [...trip.stops];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    onUpdateTrip({ ...trip, stops: copy });
  };

  const removeStop = (id) => {
    if (trip.stops.length <= 2) return;
    onUpdateTrip({ ...trip, stops: trip.stops.filter((s) => s.id !== id) });
  };

  const updateMode = (index, mode) => {
    const copy = trip.stops.map((s, idx) => (idx === index ? { ...s, modeToNext: mode } : s));
    onUpdateTrip({ ...trip, stops: copy });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Timeline Column */}
      <div className="lg:col-span-2 space-y-3">
        {trip.stops.map((stop, idx) => {
          const isFirst = idx === 0;
          const isLast = idx === trip.stops.length - 1;

          return (
            <div key={stop.id}>
              <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-xs flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                      isFirst
                        ? 'bg-emerald-100 text-emerald-700'
                        : isLast
                        ? 'bg-rose-100 text-rose-700'
                        : 'bg-indigo-100 text-[#3B389C]'
                    }`}
                  >
                    {idx + 1}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-[#1E2448] text-base">{stop.city}</h4>
                      <span className="text-[11px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-medium">
                        {isFirst ? 'Origin' : isLast ? 'Destination' : 'Intermediate Stop'}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 mt-1.5">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> Arr: {stop.arrival} | Dep: {stop.departure}
                      </span>
                      <span className="font-semibold text-indigo-700">Stay: {stop.duration}</span>
                    </div>
                    {stop.notes && (
                      <p className="text-xs text-slate-600 mt-1.5 flex items-center gap-1">
                        <FileText className="w-3.5 h-3.5 text-slate-400" /> {stop.notes}
                      </p>
                    )}
                  </div>
                </div>

                {/* Reorder & Remove Controls */}
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => moveStop(idx, -1)}
                    disabled={isFirst}
                    className="p-1.5 text-slate-400 hover:text-[#3B389C] disabled:opacity-30"
                    title="Move Up"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => moveStop(idx, 1)}
                    disabled={isLast}
                    className="p-1.5 text-slate-400 hover:text-[#3B389C] disabled:opacity-30"
                    title="Move Down"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                  {trip.stops.length > 2 && (
                    <button
                      onClick={() => removeStop(stop.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-600"
                      title="Remove Stop"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Travel Mode Connector */}
              {!isLast && (
                <div className="ml-8 pl-6 py-2.5 border-l-2 border-dashed border-indigo-200 flex items-center gap-3">
                  <span className="text-xs font-medium text-slate-500">Travel mode to next stop:</span>
                  <select
                    value={stop.modeToNext}
                    onChange={(e) => updateMode(idx, e.target.value)}
                    className="text-xs font-semibold bg-indigo-50 text-[#3B389C] px-3 py-1.5 rounded-lg border border-indigo-100 focus:outline-none"
                  >
                    {MODES.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Add Intermediate Stop Form */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs h-fit">
        <h3 className="font-bold text-[#1E2448] text-base mb-4 flex items-center gap-2">
          <Plus className="w-4 h-4 text-[#3B389C]" /> Add Intermediate Stop
        </h3>
        <form onSubmit={handleAddStop} className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">City / Stop Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Ajmer"
              value={newCity}
              onChange={(e) => setNewCity(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Insert After</label>
            <select
              value={insertIndex}
              onChange={(e) => setInsertIndex(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
            >
              {trip.stops.slice(0, -1).map((s, idx) => (
                <option key={s.id} value={idx + 1}>
                  After {s.city}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Arrival</label>
              <input
                type="text"
                value={arrival}
                onChange={(e) => setArrival(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Departure</label>
              <input
                type="text"
                value={departure}
                onChange={(e) => setDeparture(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Duration of Stay</label>
            <input
              type="text"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Notes</label>
            <input
              type="text"
              placeholder="Sightseeing, hotel check-in..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#3B389C] hover:bg-[#312E85] text-white font-semibold py-2.5 rounded-xl text-sm transition-colors"
          >
            Insert Stop into Route
          </button>
        </form>
      </div>
    </div>
  );
}