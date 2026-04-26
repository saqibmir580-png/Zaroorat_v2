import React from 'react';
import { ADMIN_ANALYTICS_SCHEMA } from '../../../constants/formSchemas';
import { SchemaForm } from '../../components/mvp/SchemaForm';
import { SectionCard } from '../../components/mvp/SectionCard';
import { useMockPlatform } from '../../state/MockPlatformContext';

export const AdminAnalytics: React.FC = () => {
  const { state } = useMockPlatform();
  const total = state.bookings.length || 1;
  const completed = state.bookings.filter((booking) => booking.status === 'completed').length;
  const repeatRate = state.bookings.filter((booking) => booking.customerName === state.customerProfile.name).length;
  const rated = state.bookings.filter((booking) => typeof booking.rating === 'number');
  const avgRating = rated.length ? (rated.reduce((sum, booking) => sum + (booking.rating || 0), 0) / rated.length).toFixed(1) : '0.0';

  return (
    <div className="flex flex-col gap-6">
      <section>
        <h1 className="text-3xl font-bold text-primary">Analytics</h1>
        <p className="mt-2 text-sm text-muted-foreground">Track conversion, retention, and service quality trends.</p>
      </section>

      <SectionCard title="Filters">
        <SchemaForm fields={ADMIN_ANALYTICS_SCHEMA} submitLabel="Load Analytics" />
      </SectionCard>

      <div className="grid gap-4 md:grid-cols-3">
        <SectionCard title="Booking Conversion">
          <p className="text-2xl font-bold text-primary">{Math.round((completed / total) * 100)}%</p>
        </SectionCard>
        <SectionCard title="Repeat Rate">
          <p className="text-2xl font-bold text-primary">{Math.round((repeatRate / total) * 100)}%</p>
        </SectionCard>
        <SectionCard title="Average Rating">
          <p className="text-2xl font-bold text-success">{avgRating}</p>
        </SectionCard>
      </div>
    </div>
  );
};
