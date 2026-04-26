import React, { useState } from 'react';
import { Link } from 'react-router';
import { Search, Filter, Star, ArrowRight } from 'lucide-react';
import { MOCK_CATEGORIES, MOCK_CITIES } from '../../../constants/mockData';
import { SCREEN_MESSAGES } from '../../../constants/messages';
import { ScreenDataBoundary } from '../../components/mvp/ScreenDataBoundary';
import { useScreenDataState } from '../../hooks/useScreenDataState';

export const Services: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [cityFilter, setCityFilter] = useState(MOCK_CITIES[0]);
  const { isLoading, errorMessage, retry } = useScreenDataState({ screenKey: 'services' });

  const filteredCategories = MOCK_CATEGORIES.filter(
    (category) =>
      category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      category.services.some((service) => service.name.toLowerCase().includes(searchQuery.toLowerCase())),
  );

  return (
    <div className="min-h-screen bg-bg">
      {/* Hero Section */}
      <section className="relative pt-32 pb-40 overflow-hidden bg-primary">
        <img 
          src="/interior.png" 
          alt="Our Services" 
          className="absolute inset-0 w-full h-full object-cover opacity-30 scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent" />
        <div className="relative z-10 max-w-[1600px] mx-auto w-full px-6 md:px-16">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 leading-[1.1]">
              Professional Services <br />for Every Need
            </h1>
            <p className="text-white/70 text-xl leading-relaxed mb-10">
              Browse our complete catalog of professional home services. Everything you need to keep your home in perfect condition, available at your fingertips.
            </p>
          </div>
        </div>
      </section>

      {/* Floating Search & Filter Bar */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-16 -mt-10 relative z-20 mb-16">
        <div className="bg-surface rounded-3xl p-4 shadow-xl border border-border flex flex-col md:flex-row gap-4">
          <div className="flex w-full flex-1 items-center rounded-2xl bg-bg px-5 py-4 focus-within:ring-2 focus-within:ring-[#b8f05a] transition-all">
            <Search className="mr-3 text-primary" size={24} />
            <input
              type="text"
              placeholder="Search for any service..."
              className="w-full border-none bg-transparent text-lg text-primary outline-none placeholder:text-muted-foreground font-medium"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
          </div>

          <div className="flex w-full md:w-[250px] items-center rounded-2xl bg-bg px-5 py-4 focus-within:ring-2 focus-within:ring-[#b8f05a] transition-all">
            <Filter className="mr-3 text-primary" size={24} />
            <select
              className="w-full cursor-pointer appearance-none border-none bg-transparent text-lg font-bold text-primary outline-none"
              value={cityFilter}
              onChange={(event) => setCityFilter(event.target.value)}
            >
              {MOCK_CITIES.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <ScreenDataBoundary
        isLoading={isLoading}
        errorMessage={errorMessage}
        onRetry={retry}
        isEmpty={!filteredCategories.length}
        emptyTitle={SCREEN_MESSAGES.services.emptyTitle}
        emptyDescription={SCREEN_MESSAGES.services.emptyDescription}
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-16 space-y-12 pb-20">
          {filteredCategories.map((category) => (
            <section key={category.id} className="group overflow-hidden rounded-[40px] bg-surface shadow-md hover:shadow-2xl transition-all duration-500 flex flex-col lg:flex-row border border-border">
              <div className="h-[300px] lg:h-auto lg:w-2/5 overflow-hidden relative">
                <img src={category.image} alt={category.name} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent lg:hidden" />
              </div>
              
              <div className="flex flex-1 flex-col justify-between p-8 md:p-12 relative">
                <div>
                  <h2 className="mb-4 text-4xl font-extrabold text-primary">{category.name}</h2>
                  <p className="mb-10 text-lg text-muted-foreground leading-relaxed">{category.description}</p>

                  <div className="space-y-4">
                    <h4 className="text-sm font-bold uppercase tracking-widest text-primary/60">Top Rated Services</h4>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {category.services.slice(0, 2).map((service) => (
                        <div key={service.id} className="flex flex-col justify-between rounded-2xl bg-bg p-5 border border-border hover:border-[#b8f05a] transition-colors">
                          <p className="font-bold text-primary mb-3 text-lg leading-tight">{service.name}</p>
                          <div className="flex items-center justify-between">
                            <span className="font-extrabold text-primary text-xl">₹{service.price}</span>
                            <div className="flex items-center bg-surface px-2.5 py-1 rounded-full shadow-sm">
                              <Star size={14} className="mr-1.5 fill-yellow-400 text-yellow-400" /> 
                              <span className="font-bold text-sm text-primary">{service.rating}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-10 pt-8 border-t border-border flex justify-end">
                  <Link
                    to={`/services/${category.slug}`}
                    className="inline-flex items-center gap-2 bg-[#b8f05a] text-[#1a2e05] px-6 py-3 rounded-xl font-bold hover:bg-[#c9f57d] transition-all hover:scale-105 shadow-lg shadow-[#b8f05a]/20"
                  >
                    Explore all {category.name}
                    <ArrowRight size={20} />
                  </Link>
                </div>
              </div>
            </section>
          ))}
        </div>
      </ScreenDataBoundary>
    </div>
  );
};
