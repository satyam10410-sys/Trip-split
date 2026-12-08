import React, { useState } from 'react';
import { Mountain, Mail, Lock, User, ArrowRight } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export default function AuthScreen({ existingUsers = [], onAuthenticated }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password) {
      setError('Please enter both email and password.');
      return;
    }

    if (isRegister && password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setLoading(true);
    try {
      const endpoint = isRegister ? '/register' : '/login';
      const payload = isRegister
        ? { name: name.trim(), email: cleanEmail, password }
        : { email: cleanEmail, password };

      const res = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Authentication failed.');
        setLoading(false);
        return;
      }

      onAuthenticated(
        {
          ...data.user,
          name: isRegister ? name.trim() : data.user.name,
          password,
        },
        isRegister
      );
    } catch {
      if (isRegister) {
        if (!name.trim()) {
          setError('Please enter your full name.');
          setLoading(false);
          return;
        }
        const exists = existingUsers.find(
          (u) => u.email.toLowerCase() === cleanEmail
        );
        if (exists) {
          setError('An account with this email already exists. Please log in.');
          setLoading(false);
          return;
        }
        const newUser = {
          id: `user-${Date.now()}`,
          name: name.trim(),
          email: cleanEmail,
          password,
        };
        onAuthenticated(newUser, true);
      } else {
        const found = existingUsers.find(
          (u) =>
            u.email.toLowerCase() === cleanEmail &&
            (u.password || 'demo1234') === password
        );
        if (!found) {
          setError('Invalid email or password.');
          setLoading(false);
          return;
        }
        const { password: _pw, ...safeUser } = found;
        onAuthenticated(safeUser, false);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
        <div className="bg-[#181F44] text-white px-8 py-7 text-center">
          <div className="w-12 h-12 bg-indigo-500/20 rounded-2xl flex items-center justify-center mx-auto mb-3 border border-indigo-400/20">
            <Mountain className="w-7 h-7 text-indigo-300" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">TripSplit</h1>
          <p className="text-xs text-indigo-200 mt-1">
            Plan multi-stop routes & settle group expenses effortlessly
          </p>
        </div>

        <div className="px-8 pt-6">
          <div className="grid grid-cols-2 bg-slate-100 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => {
                setIsRegister(false);
                setError('');
              }}
              className={`py-2 text-xs font-bold rounded-lg transition-all ${
                !isRegister
                  ? 'bg-white text-[#3B389C] shadow-xs'
                  : 'text-slate-600'
              }`}
            >
              Existing User Login
            </button>
            <button
              type="button"
              onClick={() => {
                setIsRegister(true);
                setError('');
              }}
              className={`py-2 text-xs font-bold rounded-lg transition-all ${
                isRegister
                  ? 'bg-white text-[#3B389C] shadow-xs'
                  : 'text-slate-600'
              }`}
            >
              Create Account
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 pt-5 space-y-4">
          {isRegister && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#3B389C]"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="email"
                required
                placeholder="john@tripsplit.app"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#3B389C]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="password"
                required
                minLength={6}
                placeholder="Min 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#3B389C]"
              />
            </div>
          </div>

          {error && <p className="text-xs text-rose-600 font-medium">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#3B389C] hover:bg-[#312E85] text-white font-semibold py-2.5 rounded-xl text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <span>
              {loading
                ? 'Please wait...'
                : isRegister
                ? 'Create Account'
                : 'Login'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {!isRegister && (
            <p className="text-[11px] text-center text-slate-400 pt-1">
              Demo login:{' '}
              <strong className="text-slate-600">john@tripsplit.app</strong> /{' '}
              <strong className="text-slate-600">demo1234</strong>
            </p>
          )}
        </form>
      </div>
    </div>
  );
}