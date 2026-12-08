import React, { useState, useRef, useEffect } from 'react';
import { Bell, CheckCheck, Trash2 } from 'lucide-react';

export default function TopBar({
  user,
  notifications = [],
  onMarkAllRead,
  onClearNotifications,
  onOpenProfile,
}) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const initials = (user?.name || 'JD')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="h-16 bg-white border-b border-slate-100 px-8 flex items-center justify-end gap-4 sticky top-0 z-20">
      {/* Notification Bell + Dropdown */}
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setOpen((prev) => !prev)}
          className="relative p-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
          title="Notifications"
        >
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 min-w-4 h-4 px-1 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center ring-2 ring-white">
              {unreadCount}
            </span>
          )}
        </button>

        {open && (
          <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-200/80 overflow-hidden z-50">
            <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
              <span className="text-xs font-bold text-[#1E2448]">
                Notifications ({unreadCount} unread)
              </span>
              <div className="flex items-center gap-2">
                {unreadCount > 0 && (
                  <button
                    onClick={onMarkAllRead}
                    className="text-[11px] font-semibold text-[#3B389C] hover:underline flex items-center gap-1"
                  >
                    <CheckCheck className="w-3.5 h-3.5" /> Read all
                  </button>
                )}
                {notifications.length > 0 && (
                  <button
                    onClick={onClearNotifications}
                    className="text-slate-400 hover:text-rose-500"
                    title="Clear all"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
              {notifications.length === 0 ? (
                <div className="p-6 text-center text-xs text-slate-400">
                  No notifications yet. Trip updates will appear here.
                </div>
              ) : (
                notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`px-4 py-3 text-xs ${n.read ? 'bg-white' : 'bg-indigo-50/40'}`}
                  >
                    <div className="font-semibold text-[#1E2448]">{n.title}</div>
                    <div className="text-slate-500 mt-0.5">{n.message}</div>
                    <div className="text-[10px] text-slate-400 mt-1">{n.time}</div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {/* User Avatar Button */}
      <button
        onClick={onOpenProfile}
        title={`${user?.name || 'User'} (${user?.email || ''})`}
        className="w-9 h-9 rounded-full bg-[#2B2E7A] hover:bg-[#3B389C] text-white font-semibold text-xs flex items-center justify-center shadow-sm transition-colors"
      >
        {initials}
      </button>
    </header>
  );
}