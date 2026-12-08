import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import HeroBanner from './components/HeroBanner';
import QuickActions from './components/QuickActions';
import TripGrid from './components/TripGrid';
import HighlightsSection from './components/HighlightsSection';
import RightWidgets from './components/RightWidgets';
import CreateTripModal from './components/CreateTripModal';
import JoinTripModal from './components/JoinTripModal';
import TripWorkspace from './components/TripWorkspace';
import AuthScreen from './components/AuthScreen';
import { MyTripsPage, ProfilePage, SettingsPage } from './components/SecondaryPages';
import { INITIAL_TRIPS } from './data/initialTrips';
import { loadDB, saveDB, resetDB } from './db/dbService';
import { createMemberSchema } from './db/schema';

const SESSION_KEY = 'tripsplit_active_user';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [db, setDb] = useState(() => {
    const current = loadDB();
    if (!current.trips || current.trips.length === 0) {
      const seeded = { ...current, trips: structuredClone(INITIAL_TRIPS) };
      saveDB(seeded);
      return seeded;
    }
    return current;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem(SESSION_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [notifications, setNotifications] = useState([
    {
      id: 'n-welcome',
      title: 'Welcome to TripSplit',
      message: 'Rajasthan Adventure is active. Invite code: RAJ-2026',
      time: 'Just now',
      read: false,
    },
  ]);

  const [selectedTripId, setSelectedTripId] = useState(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isJoinOpen, setIsJoinOpen] = useState(false);
  const [defaultCurrency, setDefaultCurrency] = useState('₹');

  useEffect(() => {
    saveDB(db);
  }, [db]);

  const pushNotification = (title, message) => {
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        title,
        message,
        time: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        read: false,
      },
      ...prev,
    ]);
  };

  const handleAuthenticated = (user, isNewAccount) => {
    const sessionUser = {
      id: user.id,
      name: user.name,
      email: user.email,
    };
    setCurrentUser(sessionUser);
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));

    if (isNewAccount) {
      setDb((prev) => ({
        ...prev,
        users: [...prev.users, user],
      }));
      pushNotification('Account Created', `Welcome aboard, ${user.name}!`);
    } else {
      pushNotification('Signed In', `Logged in as ${user.email}`);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(SESSION_KEY);
    setCurrentUser(null);
    setSelectedTripId(null);
    setActiveTab('dashboard');
  };

  if (!currentUser) {
    return (
      <AuthScreen
        existingUsers={db.users}
        onAuthenticated={handleAuthenticated}
      />
    );
  }

  const firstName = currentUser.name.split(' ')[0] || 'Traveler';

  const handleCreateTrip = (newTrip) => {
    const tripWithAdmin = {
      ...newTrip,
      currency: newTrip.currency || defaultCurrency,
      name: newTrip.title,
      adminId: currentUser.id,
      members: [
        {
          id: 'u1',
          name: `${currentUser.name} (You)`,
          initials: currentUser.name.slice(0, 2).toUpperCase(),
          role: 'Admin',
          joinDay: 1,
          leaveDay: 30,
          active: true,
        },
      ],
    };
    setDb((prev) => ({
      ...prev,
      trips: [tripWithAdmin, ...prev.trips],
    }));
    setSelectedTripId(tripWithAdmin.id);
    pushNotification(
      'Trip Created',
      `"${tripWithAdmin.title}" (${tripWithAdmin.inviteCode}) is ready.`
    );
  };

  const handleJoinTrip = (code, memberName, joinDay) => {
    const target = db.trips.find((t) => t.inviteCode === code);
    if (!target) return false;

    const newMember = createMemberSchema({
      tripId: target.id,
      userId: `u-${Date.now()}`,
      name: memberName,
      role: 'Member',
      joinDay,
      leaveDay: 30,
      active: true,
    });

    setDb((prev) => ({
      ...prev,
      trips: prev.trips.map((t) =>
        t.id === target.id ? { ...t, members: [...t.members, newMember] } : t
      ),
      members: [...prev.members, newMember],
    }));
    setSelectedTripId(target.id);
    pushNotification(
      'Member Joined',
      `${memberName} joined "${target.title}" from Day ${joinDay}.`
    );
    return true;
  };

  const handleUpdateTrip = (updatedTrip) => {
    const prevTrip = db.trips.find((t) => t.id === updatedTrip.id);
    setDb((prev) => ({
      ...prev,
      trips: prev.trips.map((t) => (t.id === updatedTrip.id ? updatedTrip : t)),
    }));

    if (prevTrip) {
      if (updatedTrip.expenses.length > prevTrip.expenses.length) {
        const latest = updatedTrip.expenses[0];
        pushNotification(
          'New Expense Added',
          `${latest.title} (${updatedTrip.currency}${latest.amount})`
        );
      } else if (updatedTrip.stops.length !== prevTrip.stops.length) {
        pushNotification(
          'Route Updated',
          `Stops updated for "${updatedTrip.title}".`
        );
      } else if (
        updatedTrip.status === 'Closed' &&
        prevTrip.status !== 'Closed'
      ) {
        pushNotification(
          'Trip Closed',
          `Final settlement generated for "${updatedTrip.title}".`
        );
      }
    }
  };

  const handleResetDemo = () => {
    const fresh = resetDB(structuredClone(INITIAL_TRIPS));
    setDb(fresh);
    setSelectedTripId(null);
    setActiveTab('dashboard');
    pushNotification('Demo Reset', 'Sample Rajasthan Adventure trip restored.');
  };

  const selectedTrip = db.trips.find((t) => t.id === selectedTripId);

  return (
    <div className="flex min-h-screen bg-[#F5F7FB] font-sans text-slate-800">
      <Sidebar
        activeTab={activeTab}
        onLogout={handleLogout}
        setActiveTab={(tab) => {
          setSelectedTripId(null);
          if (tab === 'join-trip') setIsJoinOpen(true);
          else setActiveTab(tab);
        }}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <TopBar
          user={currentUser}
          notifications={notifications}
          onMarkAllRead={() =>
            setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
          }
          onClearNotifications={() => setNotifications([])}
          onOpenProfile={() => {
            setSelectedTripId(null);
            setActiveTab('profile');
          }}
        />

        <main className="p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          {selectedTrip ? (
            <TripWorkspace
              trip={selectedTrip}
              onBack={() => setSelectedTripId(null)}
              onUpdateTrip={handleUpdateTrip}
            />
          ) : activeTab === 'my-trips' ? (
            <MyTripsPage
              trips={db.trips}
              onSelectTrip={(id) => setSelectedTripId(id)}
              onOpenCreate={() => setIsCreateOpen(true)}
              onOpenJoin={() => setIsJoinOpen(true)}
            />
          ) : activeTab === 'profile' ? (
            <ProfilePage
              user={currentUser}
              onSaveUser={(updatedUser) => {
                const cleanSession = {
                  id: updatedUser.id,
                  name: updatedUser.name,
                  email: updatedUser.email,
                };
                setCurrentUser(cleanSession);
                localStorage.setItem(SESSION_KEY, JSON.stringify(cleanSession));
                setDb((prev) => ({
                  ...prev,
                  users: prev.users.map((u) =>
                    u.id === updatedUser.id ? { ...u, ...updatedUser } : u
                  ),
                }));
                pushNotification(
                  'Profile Updated',
                  'Your display name and email were saved.'
                );
              }}
            />
          ) : activeTab === 'settings' ? (
            <SettingsPage
              defaultCurrency={defaultCurrency}
              onChangeCurrency={setDefaultCurrency}
              onResetDemo={handleResetDemo}
            />
          ) : (
            <>
              <HeroBanner userName={firstName} />

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                <div className="lg:col-span-2 space-y-6">
                  <QuickActions
                    onCreateTrip={() => setIsCreateOpen(true)}
                    onJoinTrip={() => setIsJoinOpen(true)}
                    onViewTrips={() => setActiveTab('my-trips')}
                  />
                  <TripGrid
                    trips={db.trips}
                    onSelectTrip={(trip) => setSelectedTripId(trip.id)}
                  />
                  <HighlightsSection />
                </div>

                <div className="lg:col-span-1">
                  <RightWidgets
                    upcomingTrip={db.trips[0]}
                    onOpenTrip={(id) => setSelectedTripId(id)}
                  />
                </div>
              </div>
            </>
          )}
        </main>
      </div>

      <CreateTripModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onCreate={handleCreateTrip}
      />

      <JoinTripModal
        isOpen={isJoinOpen}
        onClose={() => setIsJoinOpen(false)}
        onJoin={handleJoinTrip}
      />
    </div>
  );
}