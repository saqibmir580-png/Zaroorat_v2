import React from 'react';
import { Link, useParams } from 'react-router';
import { Star } from 'lucide-react';
import { MOCK_CATEGORIES } from '../../../constants/mockData';
import { ROUTES } from '../../../constants/routes';
import { COMMON_LABELS, SCREEN_MESSAGES } from '../../../constants/messages';
import { SectionCard } from '../../components/mvp/SectionCard';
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
      <div className="mx-auto flex w-full max-w-7xl flex-1 items-center justify-center px-4 py-20">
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
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <div>
        <p className="text-sm font-medium text-accent">Services / {selectedCategory.name}</p>
        <h1 className="mt-2 text-3xl font-bold text-primary">{selectedCategory.name}</h1>
        <p className="mt-2 max-w-3xl text-muted-foreground">{selectedCategory.description}</p>
      </div>

      <SectionCard title="Filter Services" description="Refine options by package, price, rating, and availability.">
        <div className="grid gap-4 md:grid-cols-4">
          <select
            value={serviceFilter}
            onChange={(event) => setServiceFilter(event.target.value)}
            className="rounded-lg border border-border bg-bg px-3 py-2.5 text-sm text-text"
          >
            <option value="all">All Services</option>
            {selectedCategory.services.map((service) => (
              <option key={service.id} value={service.id}>
                {service.name}
              </option>
            ))}
          </select>

          <select
            value={priceFilter}
            onChange={(event) => setPriceFilter(event.target.value)}
            className="rounded-lg border border-border bg-bg px-3 py-2.5 text-sm text-text"
          >
            <option value="all">All Prices</option>
            <option value="low">Under Rs. 300</option>
            <option value="mid">Rs. 300 - Rs. 800</option>
            <option value="high">Above Rs. 800</option>
          </select>

          <select
            value={ratingFilter}
            onChange={(event) => setRatingFilter(event.target.value)}
            className="rounded-lg border border-border bg-bg px-3 py-2.5 text-sm text-text"
          >
            <option value="all">All Ratings</option>
            <option value="4.5">4.5 and above</option>
            <option value="4.8">4.8 and above</option>
          </select>

          <div className="flex rounded-lg border border-border bg-bg p-1">
            {(['all', 'instant', 'scheduled'] as const).map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setAvailability(value)}
                className={`flex-1 rounded-md px-3 py-2 text-sm font-medium capitalize transition-colors ${
                  availability === value ? 'bg-primary text-surface' : 'text-muted-foreground'
                }`}
              >
                {value}
              </button>
            ))}
          </div>
        </div>
      </SectionCard>

      <ScreenDataBoundary
        isLoading={isLoading}
        errorMessage={errorMessage}
        onRetry={retry}
        isEmpty={!filteredServices.length}
        emptyTitle={SCREEN_MESSAGES.serviceCategory.emptyTitle}
        emptyDescription={SCREEN_MESSAGES.serviceCategory.emptyDescription}
      >
        <section className="grid gap-4 md:grid-cols-2">
          {filteredServices.map((service) => (
            <SectionCard
              key={service.id}
              title={service.name}
              description={`${service.time} service window`}
              actions={
                <span className="inline-flex items-center rounded-full bg-warning/10 px-2.5 py-1 text-xs font-semibold text-warning">
                  <Star size={12} className="mr-1 fill-warning" />
                  {service.rating}
                </span>
              }
            >
              <p className="text-sm text-muted-foreground">
                Transparent pricing and standardized checklist driven execution by verified professionals.
              </p>
              <div className="mt-4 flex items-center justify-between">
                <p className="text-xl font-bold text-primary">Rs. {service.price}</p>
                <Link
                  to={ROUTES.AUTH_LOGIN}
                  className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-surface transition-colors hover:bg-accent/90"
                >
                  Book Service
                </Link>
              </div>
            </SectionCard>
          ))}
        </section>
      </ScreenDataBoundary>

      {!isLoading && !errorMessage && !filteredServices.length ? (
        <div className="-mt-4">
          <button
            type="button"
            onClick={() => {
              setServiceFilter('all');
              setPriceFilter('all');
              setRatingFilter('all');
              setAvailability('all');
            }}
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-primary"
          >
            {COMMON_LABELS.resetFilters}
          </button>
        </div>
      ) : null}
    </div>
  );
};
