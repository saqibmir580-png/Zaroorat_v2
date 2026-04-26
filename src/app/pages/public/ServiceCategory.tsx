import React from 'react';
import { Link, useParams } from 'react-router';
import { Star, ArrowRight, ChevronRight, CheckCircle2 } from 'lucide-react';
import { MOCK_CATEGORIES } from '../../../constants/mockData';
import { ROUTES } from '../../../constants/routes';
import { COMMON_LABELS, SCREEN_MESSAGES } from '../../../constants/messages';
import { ScreenDataBoundary } from '../../components/mvp/ScreenDataBoundary';
import { useScreenDataState } from '../../hooks/useScreenDataState';

export const ServiceCategory: React.FC = () => {
  const { category } = useParams();
  const { isLoading, errorMessage, retry } = useScreenDataState({ screenKey: 'service-category' });
  const selectedCategory = MOCK_CATEGORIES.find((item) => item.slug === category);
  const [serviceFilter, setServiceFilter] = React.useState('all');
  const [priceFilter, setPriceFilter] = React.useState('all');
  const [ratingFilter, setRatingFilter] = React.useState('all');
  const [availability, setAvailability] = React.useState<'all' | 'instant' | 'scheduled'>('all');

  if (!selectedCategory) {
    return (
      <div className="mx-auto flex w-full max-w-[1600px] flex-1 items-center justify-center px-4 py-20">
        <SectionCard title="Category Not Found" description="The requested service category does not exist.">
          <Link
            to={ROUTES.SERVICES}
            className="inline-flex items-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-surface"
          >
            {COMMON_LABELS.backToServices}
          </Link>
        </SectionCard>
      </div>
    );
  }

  const filteredServices = selectedCategory.services.filter((service) => {
    const serviceMatch = serviceFilter === 'all' || service.id === serviceFilter;
    const priceMatch =
      priceFilter === 'all' ||
      (priceFilter === 'low' && service.price < 300) ||
      (priceFilter === 'mid' && service.price >= 300 && service.price <= 800) ||
      (priceFilter === 'high' && service.price > 800);
    const ratingMatch =
      ratingFilter === 'all' ||
      (ratingFilter === '4.5' && service.rating >= 4.5) ||
      (ratingFilter === '4.8' && service.rating >= 4.8);
    const availabilityMatch = availability === 'all' || availability === 'scheduled' || availability === 'instant';
    return serviceMatch && priceMatch && ratingMatch && availabilityMatch;
  });

  return (
    <div className="min-h-screen bg-bg">
      {/* Hero Section */}
      <section className="relative pt-32 pb-40 overflow-hidden bg-primary">
        <img 
          src={selectedCategory.image} 
          alt={selectedCategory.name} 
          className="absolute inset-0 w-full h-full object-cover opacity-40 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent" />
        <div className="relative z-10 max-w-[1600px] mx-auto w-full px-6 md:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-sm font-bold tracking-widest text-[#b8f05a] uppercase mb-4">
              <Link to={ROUTES.SERVICES} className="hover:text-white transition-colors">Services</Link>
              <ChevronRight size={16} />
              <span>{selectedCategory.name}</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 leading-[1.1]">
              {selectedCategory.name}
            </h1>
            <p className="text-white/70 text-xl leading-relaxed mb-10">
              {selectedCategory.description}
            </p>
          </div>
        </div>
      </section>

      {/* Floating Filter Bar */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-16 -mt-10 relative z-20 mb-16">
        <div className="bg-surface rounded-3xl p-4 shadow-xl border border-border flex flex-col md:flex-row gap-4">
          <select
            value={serviceFilter}
            onChange={(event) => setServiceFilter(event.target.value)}
            className="flex-1 cursor-pointer appearance-none border-none bg-bg rounded-2xl px-5 py-4 text-lg font-medium text-primary outline-none focus:ring-2 focus:ring-[#b8f05a] transition-all"
          >
            <option value="all">All {selectedCategory.name} Services</option>
            {selectedCategory.services.map((service) => (
              <option key={service.id} value={service.id}>
                {service.name}
              </option>
            ))}
          </select>

          <select
            value={priceFilter}
            onChange={(event) => setPriceFilter(event.target.value)}
            className="md:w-[200px] cursor-pointer appearance-none border-none bg-bg rounded-2xl px-5 py-4 text-lg font-medium text-primary outline-none focus:ring-2 focus:ring-[#b8f05a] transition-all"
          >
            <option value="all">All Prices</option>
            <option value="low">Under ₹300</option>
            <option value="mid">₹300 - ₹800</option>
            <option value="high">Above ₹800</option>
          </select>

          <select
            value={ratingFilter}
            onChange={(event) => setRatingFilter(event.target.value)}
            className="md:w-[200px] cursor-pointer appearance-none border-none bg-bg rounded-2xl px-5 py-4 text-lg font-medium text-primary outline-none focus:ring-2 focus:ring-[#b8f05a] transition-all"
          >
            <option value="all">All Ratings</option>
            <option value="4.5">4.5 & up</option>
            <option value="4.8">4.8 & up</option>
          </select>

          <div className="flex rounded-2xl bg-bg p-1.5 w-full md:w-auto">
            {(['all', 'instant', 'scheduled'] as const).map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setAvailability(value)}
                className={`flex-1 md:w-[120px] rounded-xl px-4 py-2.5 text-sm font-bold capitalize transition-colors ${
                  availability === value ? 'bg-primary text-surface shadow-md' : 'text-muted-foreground hover:text-primary'
                }`}
              >
                {value}
              </button>
            ))}
          </div>
        </div>
      </div>

      <ScreenDataBoundary
        isLoading={isLoading}
        errorMessage={errorMessage}
        onRetry={retry}
        isEmpty={!filteredServices.length}
        emptyTitle={SCREEN_MESSAGES.serviceCategory.emptyTitle}
        emptyDescription={SCREEN_MESSAGES.serviceCategory.emptyDescription}
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-16 pb-20">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="group flex flex-col justify-between rounded-[32px] bg-surface p-8 border border-border shadow-md hover:shadow-2xl transition-all duration-300 hover:border-[#b8f05a]/50 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#b8f05a]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-[#b8f05a]/10 transition-colors" />
                
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-2xl font-extrabold text-primary leading-tight pr-4">{service.name}</h3>
                    <div className="flex items-center bg-[#b8f05a]/20 px-3 py-1.5 rounded-full shrink-0">
                      <Star size={14} className="mr-1.5 fill-[#1a2e05] text-[#1a2e05]" />
                      <span className="font-bold text-sm text-[#1a2e05]">{service.rating}</span>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Transparent pricing and standardized checklist-driven execution by verified professionals.
                  </p>

                  <div className="flex items-center gap-3 text-sm font-bold text-primary/70 mb-8 bg-bg w-fit px-4 py-2 rounded-xl">
                    <CheckCircle2 size={16} className="text-[#b8f05a]" />
                    {service.time} service window
                  </div>
                </div>

                <div className="mt-auto border-t border-border pt-6 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Starting at</span>
                    <span className="text-3xl font-extrabold text-primary">₹{service.price}</span>
                  </div>
                  <Link
                    to={ROUTES.AUTH_LOGIN}
                    className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#b8f05a] text-[#1a2e05] hover:bg-[#c9f57d] transition-all hover:scale-105 shadow-lg shadow-[#b8f05a]/20 group-hover:rotate-[-10deg]"
                  >
                    <ArrowRight size={24} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </ScreenDataBoundary>

      {!isLoading && !errorMessage && !filteredServices.length ? (
        <div className="max-w-[1600px] mx-auto px-6 md:px-16 pb-20 flex justify-center">
          <button
            type="button"
            onClick={() => {
              setServiceFilter('all');
              setPriceFilter('all');
              setRatingFilter('all');
              setAvailability('all');
            }}
            className="rounded-xl border border-border px-8 py-4 text-sm font-bold text-primary hover:bg-surface shadow-sm transition-all"
          >
            {COMMON_LABELS.resetFilters}
          </button>
        </div>
      ) : null}
    </div>
  );
};
