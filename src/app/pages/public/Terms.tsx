import React from 'react';
import { SectionCard } from '../../components/mvp/SectionCard';

export const Terms: React.FC = () => {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <section>
        <h1 className="text-3xl font-bold text-primary">Terms Of Service</h1>
        <p className="mt-2 text-sm text-muted-foreground">Effective date: April 26, 2026</p>
      </section>

      <SectionCard title="Service Use">
        <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
          <li>Users must provide accurate booking details and access at the agreed time.</li>
          <li>Professionals must perform services per quality checklist and safety protocols.</li>
          <li>Platform may suspend accounts involved in abuse, fraud, or repeated violations.</li>
        </ul>
      </SectionCard>

      <SectionCard title="Payments And Cancellations">
        <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
          <li>Payments are processed through approved payment methods shown at checkout.</li>
          <li>Cancellation fees may apply based on notice window and provider assignment state.</li>
          <li>Disputes are reviewed through the platform support and dispute workflow.</li>
        </ul>
      </SectionCard>
    </div>
  );
};
