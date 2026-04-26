import React from 'react';
import { Link } from 'react-router';
import { Search, MapPin, Star, Shield, Clock, ArrowRight } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import { MOCK_CATEGORIES, MOCK_CITIES } from '../../../constants/mockData';

export const Home: React.FC = () => {
  return (
    <div className="flex-1 w-full flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-primary pt-24 pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-accent/20 z-0" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-surface mb-6 tracking-tight">
            Home Services, <span className="text-accent">Simplified.</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground text-surface/80 mb-10 max-w-2xl mx-auto">
            Book trusted professionals for your electrical, plumbing, and AC needs in minutes. 
            Reliable service, guaranteed.
          </p>

          <div className="bg-surface p-2 rounded-xl shadow-lg flex flex-col md:flex-row gap-2 max-w-3xl mx-auto">
            <div className="flex-1 flex items-center bg-bg rounded-lg px-4 py-3">
              <MapPin className="text-muted-foreground mr-3" size={20} />
              <select className="bg-transparent border-none outline-none w-full text-text font-medium appearance-none cursor-pointer">
                {MOCK_CITIES.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>
            <div className="flex-[2] flex items-center bg-bg rounded-lg px-4 py-3">
              <Search className="text-muted-foreground mr-3" size={20} />
              <input 
                type="text" 
                placeholder="Search for 'AC Repair' or 'Electrician'" 
                className="bg-transparent border-none outline-none w-full text-text placeholder:text-muted-foreground"
              />
            </div>
            <Link 
              to={ROUTES.SERVICES}
              className="bg-accent text-surface px-8 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-colors flex items-center justify-center whitespace-nowrap"
            >
              Find Services
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-bold text-primary">Explore Categories</h2>
          <Link to={ROUTES.SERVICES} className="text-accent font-medium flex items-center hover:underline">
            View all <ArrowRight size={16} className="ml-1" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MOCK_CATEGORIES.map(category => (
            <Link 
              key={category.id} 
              to={`/services/${category.slug}`}
              className="group block bg-surface border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:border-accent/30"
            >
              <div className="h-48 overflow-hidden">
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-primary mb-2">{category.name}</h3>
                <p className="text-muted-foreground mb-4 line-clamp-2">{category.description}</p>
                <span className="text-accent font-medium group-hover:underline">Explore services</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-bg py-16 px-4 sm:px-6 lg:px-8 border-y border-border">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center p-6">
            <div className="w-16 h-16 bg-accent/10 text-accent rounded-full flex items-center justify-center mb-4">
              <Shield size={32} />
            </div>
            <h3 className="text-xl font-bold text-primary mb-2">Verified Professionals</h3>
            <p className="text-muted-foreground">Every partner undergoes strict background checks and skill verification.</p>
          </div>
          <div className="flex flex-col items-center text-center p-6">
            <div className="w-16 h-16 bg-accent/10 text-accent rounded-full flex items-center justify-center mb-4">
              <Clock size={32} />
            </div>
            <h3 className="text-xl font-bold text-primary mb-2">Instant Booking</h3>
            <p className="text-muted-foreground">Book right away or schedule for a time that works best for you.</p>
          </div>
          <div className="flex flex-col items-center text-center p-6">
            <div className="w-16 h-16 bg-accent/10 text-accent rounded-full flex items-center justify-center mb-4">
              <Star size={32} />
            </div>
            <h3 className="text-xl font-bold text-primary mb-2">Quality Guaranteed</h3>
            <p className="text-muted-foreground">Read real reviews from customers and expect top-notch service.</p>
          </div>
        </div>
      </section>
      
      {/* Join CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="bg-primary rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
          <div className="relative z-10 max-w-xl">
            <h2 className="text-3xl md:text-4xl font-bold text-surface mb-4">Are you a service professional?</h2>
            <p className="text-surface/80 text-lg mb-8">
              Join Zaroorat to grow your business, manage bookings, and get paid securely on time.
            </p>
            <Link 
              to={ROUTES.PROVIDERS}
              className="inline-flex bg-accent text-surface px-8 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-colors"
            >
              Join as a Partner
            </Link>
          </div>
          <div className="relative z-10 hidden md:block">
             <div className="w-48 h-48 bg-surface/10 border border-surface/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <span className="text-surface text-6xl font-bold font-heading">Z</span>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};