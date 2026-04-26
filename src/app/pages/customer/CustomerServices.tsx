import React from 'react';
import { Link, useParams } from 'react-router';
import { MOCK_CATEGORIES } from '../../../constants/mockData';
import { ROUTES } from '../../../constants/routes';
import { SCREEN_MESSAGES } from '../../../constants/messages';
import { ScreenDataBoundary } from '../../components/mvp/ScreenDataBoundary';
import { SectionCard } from '../../components/mvp/SectionCard';
import { StateView } from '../../components/mvp/StateView';
import { useScreenDataState } from '../../hooks/useScreenDataState';

export const CustomerServices: React.FC = () => {
  const { category } = useParams();
  const { isLoading, errorMessage, retry } = useScreenDataState({ screenKey: 'customer-services' });
  const categoryData = MOCK_CATEGORIES.find((item) => item.slug === category);
  const [sortBy, setSortBy] = React.useState('recommended');
  const [ratingFilter, setRatingFilter] = React.useState('all');
  const [instantOnly, setInstantOnly] = React.useState(false);

  if (!categoryData) {
    return (
      <StateView
        title="No Category Found"
        description="This category is not available for booking right now."
        action={
          <Link to={ROUTES.CUSTOMER_HOME} className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-surface">
            Back To Home
          </Link>
        }
      />
    );
  }

  const services = [...categoryData.services]
    .filter((service) => ratingFilter === 'all' || service.rating >= Number(ratingFilter))
    .filter((service) => (instantOnly ? service.id.endsWith('1') || service.id.endsWith('3') || service.id.endsWith('5') : true))
    .sort((a, b) => {
      if (sortBy === 'price_low') return a.price - b.price;
      if (sortBy === 'price_high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="flex flex-col gap-6">
      <section>
        <h1 className="text-3xl font-bold text-primary">{categoryData.name}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{categoryData.description}</p>
      </section>

      <SectionCard title="Filters">
        <div className="grid gap-3 md:grid-cols-4">
          <select
            className="rounded-lg border border-border bg-bg px-3 py-2 text-sm"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
          >
            <option value="recommended">Sort: Recommended</option>
            <option value="price_low">Price: Low to High</option>
            <option value="price_high">Price: High to Low</option>
            <option value="rating">Rating: High to Low</option>
          </select>
          <select
            className="rounded-lg border border-border bg-bg px-3 py-2 text-sm"
            value={ratingFilter}
            onChange={(event) => setRatingFilter(event.target.value)}
          >
            <option value="all">All Ratings</option>
            <option value="4.5">4.5+</option>
            <option value="4.8">4.8+</option>
          </select>
          <label className="col-span-2 flex items-center gap-2 rounded-lg border border-border bg-bg px-3 py-2 text-sm">
            <input type="checkbox" checked={instantOnly} onChange={(event) => setInstantOnly(event.target.checked)} />
            Show instant-available options only
          </label>
        </div>
      </SectionCard>

      <ScreenDataBoundary
        isLoading={isLoading}
        errorMessage={errorMessage}
        onRetry={retry}
        isEmpty={!services.length}
        emptyTitle={SCREEN_MESSAGES.serviceCategory.emptyTitle}
        emptyDescription={SCREEN_MESSAGES.serviceCategory.emptyDescription}
      >
        <section className="grid gap-4 md:grid-cols-2">
          {services.map((service) => (
            <SectionCard key={service.id} title={service.name} description={`${service.time} average duration`}>
              <p className="text-sm text-muted-foreground">
                Rating: {service.rating.toFixed(1)} | Instant: {instantOnly ? 'Yes' : 'Mixed'}
              </p>
              <div className="mt-4 flex items-center justify-between">
                <p className="text-lg font-bold text-primary">Rs. {service.price}</p>
                <Link
                  to={`/customer/service/${service.id}`}
                  className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-surface"
                >
                  View Package
                </Link>
              </div>
            </SectionCard>
          ))}
        </section>
      </ScreenDataBoundary>
    </div>
  );
};
