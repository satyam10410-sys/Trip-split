export const INITIAL_TRIPS = [
  {
    id: 'trip-raj',
    title: 'Rajasthan Adventure',
    inviteCode: 'RAJ-2026',
    status: 'Ongoing',
    origin: 'Delhi',
    destination: 'Udaipur',
    startDate: '2026-12-15',
    endDate: '2026-12-20',
    currency: '₹',
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=600&q=80',
    members: [
      { id: 'u1', name: 'John (You)', initials: 'JD', role: 'Admin', joinDay: 1, leaveDay: 6, active: true },
      { id: 'u2', name: 'Riya', initials: 'RK', role: 'Member', joinDay: 1, leaveDay: 6, active: true },
      { id: 'u3', name: 'Karan', initials: 'KS', role: 'Member', joinDay: 1, leaveDay: 6, active: true },
      { id: 'u4', name: 'Neha', initials: 'NV', role: 'Member', joinDay: 4, leaveDay: 6, active: true },
    ],
    stops: [
      { id: 's1', city: 'Delhi', arrival: 'Day 1, 06:00 AM', departure: 'Day 1, 07:00 AM', duration: '1 hr', modeToNext: 'Train', notes: 'Board Shatabdi Express' },
      { id: 's2', city: 'Jaipur', arrival: 'Day 1, 11:30 AM', departure: 'Day 3, 09:00 AM', duration: '2 Days', modeToNext: 'Car/Cab', notes: 'Amer Fort & Pink City' },
      { id: 's3', city: 'Pushkar', arrival: 'Day 3, 12:00 PM', departure: 'Day 4, 02:00 PM', duration: '1 Day', modeToNext: 'Bus', notes: 'Lake sunset & Brahma Temple' },
      { id: 's4', city: 'Udaipur', arrival: 'Day 4, 08:00 PM', departure: 'Day 6, 05:00 PM', duration: '2 Days', modeToNext: 'End', notes: 'Lake Pichola boat ride' },
    ],
    expenses: [
      { id: 'e1', title: 'Jaipur Heritage Hotel (Fixed)', amount: 9000, category: 'Stay', day: 1, paidBy: 'u1', splitType: 'equal', splitAmong: ['u1', 'u2', 'u3'], isFixed: true },
      { id: 'e2', title: 'Chokhi Dhani Dinner', amount: 2400, category: 'Food', day: 2, paidBy: 'u2', splitType: 'equal', splitAmong: ['u1', 'u2', 'u3'], isFixed: false },
      { id: 'e3', title: 'Pushkar Scooter Rental', amount: 1200, category: 'Transport', day: 4, paidBy: 'u3', splitType: 'equal', splitAmong: ['u1', 'u2', 'u3', 'u4'], isFixed: false },
    ],
  },
];