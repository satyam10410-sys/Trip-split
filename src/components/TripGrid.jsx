import React from 'react';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';

const sampleTrips = [
  {
    id: 1,
    title: 'Rajasthan Adventure',
    status: 'Upcoming',
    dates: 'Dec 15 – Dec 20, 2025',
    route: 'Delhi → Udaipur',
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=600&q=80',
    avatars: ['AM', 'RK', 'KS'],
    extraCount: 1,
    cta: 'View Trip',
  },
  {
    id: 2,
    title: 'Goa Getaway',
    status: 'Ongoing',
    dates: 'Nov 10 – Nov 14, 2025',
    route: 'Mumbai → Goa',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=600&q=80',
    avatars: ['JD', 'SM', 'AL'],
    extraCount: 2,
    cta: 'View Trip',
  },
  {
    id: 3,
    title: 'Manali Trip',
    status: 'Closed',
    dates: 'Oct 5 – Oct 9, 2025',
    route: 'Delhi → Manali',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=600&q=80',
    avatars: ['JD', 'PR', 'NV'],
    extraCount: 0,
    cta: 'View Details',
  },
];

export default function TripGrid({ onSelectTrip }) {
  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-[#1E2448]">My Trips</h2>
        <button className="text-xs font-semibold text-[#3B389C] hover:underline flex items-center gap-1">
          See all <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {sampleTrips.map((trip) => (
          <div
            key={trip.id}
            className="bg-white rounded-2xl border border-slate-200/70 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
          >
            {/* Cover Photo + Status Pill */}
            <div className="relative h-32 w-full overflow-hidden">
              <img src={trip.image} alt={trip.title} className="w-full h-full object-cover" />
              <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs text-[#1E2448] text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-xs">
                {trip.status}
              </span>
            </div>

            {/* Card Body */}
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-[#1E2448] text-base">{trip.title}</h3>
                <div className="mt-2 space-y-1 text-xs text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{trip.dates}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{trip.route}</span>
                  </div>
                </div>

                {/* Member Avatars */}
                <div className="flex items-center mt-3.5 -space-x-2">
                  {trip.avatars.map((initials, idx) => (
                    <div
                      key={idx}
                      className="w-7 h-7 rounded-full bg-indigo-100 border-2 border-white text-[#2B2E7A] text-[10px] font-bold flex items-center justify-center"
                    >
                      {initials}
                    </div>
                  ))}
                  {trip.extraCount > 0 && (
                    <span className="pl-3 text-xs font-semibold text-slate-500">
                      +{trip.extraCount}
                    </span>
                  )}
                </div>
              </div>

              {/* Card Footer */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
                <button
                  onClick={() => onSelectTrip(trip)}
                  className="text-xs font-semibold text-[#1E2448] hover:text-[#3B389C] flex items-center gap-1 transition-colors"
                >
                  {trip.cta} <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}