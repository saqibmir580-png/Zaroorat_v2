import React, { useState } from 'react';
import { Link } from 'react-router';
import { Search, Filter, Star } from 'lucide-react';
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
    <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-1 flex-col px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="mb-4 text-3xl font-bold text-primary">All Services</h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Browse our complete catalog of professional home services. Everything you need, available at your fingertips.
        </p>
      </div>

      <div className="mb-10 flex flex-col items-center gap-4 rounded-xl border border-border bg-surface p-4 md:flex-row">
        <div className="flex w-full flex-1 items-center rounded-lg bg-bg px-4 py-2.5">
          <Search className="mr-3 text-muted-foreground" size={20} />
          <input
            type="text"
            placeholder="Search categories or services..."
            className="w-full border-none bg-transparent text-text outline-none placeholder:text-muted-foreground"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />
        </div>

        <div className="flex w-full min-w-[200px] items-center rounded-lg bg-bg px-4 py-2.5 md:w-auto">
          <Filter className="mr-3 text-muted-foreground" size={20} />
          <select
            className="w-full cursor-pointer appearance-none border-none bg-transparent font-medium text-text outline-none"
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

      <ScreenDataBoundary
        isLoading={isLoading}
        errorMessage={errorMessage}
        onRetry={retry}
        isEmpty={!filteredCategories.length}
        emptyTitle={SCREEN_MESSAGES.services.emptyTitle}
        emptyDescription={SCREEN_MESSAGES.services.emptyDescription}
      >
        <div className="space-y-12">
          {filteredCategories.map((category) => (
            <section key={category.id} className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
              <div className="h-full md:flex">
                <div className="h-48 md:h-auto md:w-1/3 lg:w-1/4">
                  <img src={category.image} alt={category.name} className="h-full w-full object-cover" />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6 md:p-8">
                  <div>
                    <h2 className="mb-2 text-2xl font-bold text-primary">{category.name}</h2>
                    <p className="mb-6 text-muted-foreground">{category.description}</p>

                    <div className="space-y-3">
                      <h4 className="text-sm font-semibold uppercase tracking-wider text-primary">Popular Services</h4>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {category.services.slice(0, 2).map((service) => (
                          <div key={service.id} className="flex items-center justify-between rounded-lg bg-bg p-3">
                            <div>
                              <p className="font-medium text-text">{service.name}</p>
                              <div className="mt-1 flex items-center text-sm text-muted-foreground">
                                <span className="mr-2 font-semibold text-primary">Rs. {service.price}</span>
                                <span className="flex items-center">
                                  <Star size={12} className="mr-1 fill-warning text-warning" /> {service.rating}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex justify-end border-t border-border pt-4">
                    <Link
                      to={`/services/${category.slug}`}
                      className="inline-flex items-center font-semibold text-accent transition-colors hover:text-accent/80"
                    >
                      View all {category.name} services
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
      </ScreenDataBoundary>
    </div>
  );
};
