import React from 'react';
import { SectionCard } from '../../components/mvp/SectionCard';

export const Privacy: React.FC = () => {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <section>
        <h1 className="text-3xl font-bold text-primary">Privacy Policy</h1>
        <p className="mt-2 text-sm text-muted-foreground">Effective date: April 26, 2026</p>
      </section>

      <SectionCard title="Information We Collect">
        <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
          <li>Account details such as name, phone, email, and role type.</li>
          <li>Booking data including service category, location, schedules, and payment records.</li>
          <li>Operational data like chat messages, media uploads, and quality feedback.</li>
        </ul>
      </SectionCard>

      <SectionCard title="How We Use Data">
        <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
          <li>To process bookings, match professionals, and support delivery workflows.</li>
          <li>To improve service quality, fraud prevention, and platform performance.</li>
          <li>To comply with legal obligations and maintain trusted operations.</li>
        </ul>
      </SectionCard>
    </div>
  );
};
