import React from 'react';
import { Link } from 'react-router';
import { Search, MapPin, Shield, Star, Clock, Zap } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import { MOCK_CATEGORIES, MOCK_CITIES } from '../../../constants/mockData';
import { getStatusLabel, isUpcomingStatus } from '../../../constants/bookingFlow';
import { useMockPlatform } from '../../state/MockPlatformContext';

export const CustomerHome: React.FC = () => {
  const { state } = useMockPlatform();
  const upcoming = state.bookings.find((booking) => isUpcomingStatus(booking.status));

  return (
    <div className="flex-1 w-full flex flex-col space-y-12">
      {/* Header / Search Area */}
      <section className="bg-primary -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-10 relative overflow-hidden rounded-b-[2rem] shadow-md">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-accent/30 z-0" />
        <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
          <h1 className="text-3xl font-bold text-surface mb-6 font-heading">
            What do you need help with?
          </h1>
          
          <div className="w-full bg-surface p-1.5 rounded-xl flex items-center shadow-lg group focus-within:ring-2 focus-within:ring-accent/50 transition-all">
            <div className="flex items-center pl-3 pr-2 text-muted-foreground border-r border-border min-w-[120px]">
              <MapPin size={18} className="mr-1" />
              <select className="bg-transparent border-none outline-none text-text text-sm font-medium w-full truncate cursor-pointer py-2">
                {MOCK_CITIES.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>
            <div className="flex-1 flex items-center pl-4 relative">
              <Search size={18} className="text-muted-foreground mr-2" />
              <input 
                type="text"
                placeholder="Search for services, categories..."
                className="w-full bg-transparent border-none outline-none text-text placeholder:text-muted-foreground py-3"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Categories */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-primary font-heading">Top Categories</h2>
          <Link to={ROUTES.SERVICES} className="text-sm font-medium text-accent hover:underline">View All</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {MOCK_CATEGORIES.map(category => (
            <Link 
              key={category.id} 
              to={`/customer/services/${category.slug}`}
              className="bg-surface border border-border rounded-2xl p-4 flex items-center shadow-sm hover:shadow-md hover:border-accent/40 transition-all group"
            >
              <div className="w-12 h-12 rounded-full overflow-hidden mr-4 shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                <img src={category.image} alt={category.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="font-semibold text-primary group-hover:text-accent transition-colors">{category.name}</h3>
                <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* AI Diagnose Banner */}
      <section>
        <div className="bg-accent/10 border border-accent/20 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 md:gap-10 relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl" />
          
          <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center shrink-0 shadow-lg text-surface shadow-accent/30 relative z-10">
            <Zap size={32} />
          </div>
          
          <div className="flex-1 relative z-10 text-center md:text-left">
            <h2 className="text-xl font-bold text-primary mb-2 font-heading">Don't know what's wrong?</h2>
            <p className="text-muted-foreground text-sm md:text-base">Upload a photo or describe the issue, and our AI will diagnose the problem and suggest the right service package instantly.</p>
          </div>
          
          <Link 
            to={ROUTES.CUSTOMER_AI_DIAGNOSE}
            className="bg-accent text-surface px-6 py-3 rounded-lg font-medium shadow-md shadow-accent/20 hover:bg-accent/90 transition-colors whitespace-nowrap relative z-10 w-full md:w-auto text-center"
          >
            Try AI Diagnosis
          </Link>
        </div>
      </section>

      {/* Active Bookings (Placeholder for logged in state) */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-primary font-heading">Upcoming Bookings</h2>
          <Link to={ROUTES.CUSTOMER_BOOKINGS} className="text-sm font-medium text-accent hover:underline">View All</Link>
        </div>

        {upcoming ? (
          <div className="bg-surface border border-border rounded-2xl p-6 shadow-sm">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4 w-full md:w-auto">
                <div className="w-14 h-14 bg-bg rounded-xl flex items-center justify-center shrink-0 border border-border">
                  <span className="font-bold text-primary">{new Date(upcoming.date).getDate()}</span>
                  <span className="text-xs text-muted block -mt-1">
                    {new Date(upcoming.date).toLocaleString('en-IN', { month: 'short' })}
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="bg-warning/10 text-warning text-xs font-semibold px-2 py-0.5 rounded uppercase tracking-wider">
                      {getStatusLabel(upcoming.status)}
                    </span>
                    <span className="text-sm text-muted-foreground font-medium">{upcoming.timeSlot}</span>
                  </div>
                  <h3 className="font-bold text-primary">{upcoming.serviceName}</h3>
                  <p className="text-sm text-muted-foreground">Provider: {upcoming.providerName}</p>
                </div>
              </div>

              <Link
                to={`/customer/bookings/${upcoming.id}`}
                className="text-primary font-medium text-sm bg-bg px-4 py-2 rounded-lg hover:bg-border/50 transition-colors w-full md:w-auto text-center whitespace-nowrap border border-border"
              >
                View Details
              </Link>
            </div>
          </div>
        ) : (
          <div className="bg-surface border border-border rounded-2xl p-6 shadow-sm text-sm text-muted-foreground">
            No upcoming bookings yet. Start with any top category above.
          </div>
        )}
      </section>

      {/* Value Props */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-8">
        <div className="bg-surface p-6 rounded-2xl border border-border text-center flex flex-col items-center">
          <div className="w-12 h-12 bg-success/10 text-success rounded-full flex items-center justify-center mb-4">
            <Shield size={24} />
          </div>
          <h3 className="font-bold text-primary mb-2">Verified Experts</h3>
          <p className="text-sm text-muted-foreground">All our professionals are background checked and highly skilled.</p>
        </div>
        <div className="bg-surface p-6 rounded-2xl border border-border text-center flex flex-col items-center">
          <div className="w-12 h-12 bg-accent/10 text-accent rounded-full flex items-center justify-center mb-4">
            <Clock size={24} />
          </div>
          <h3 className="font-bold text-primary mb-2">On-Time Service</h3>
          <p className="text-sm text-muted-foreground">We respect your time. Expect punctual arrivals and fast resolutions.</p>
        </div>
        <div className="bg-surface p-6 rounded-2xl border border-border text-center flex flex-col items-center">
          <div className="w-12 h-12 bg-warning/10 text-warning rounded-full flex items-center justify-center mb-4">
            <Star size={24} />
          </div>
          <h3 className="font-bold text-primary mb-2">Quality Guarantee</h3>
          <p className="text-sm text-muted-foreground">Not satisfied? We'll make it right with our service guarantee.</p>
        </div>
      </section>
    </div>
  );
};
