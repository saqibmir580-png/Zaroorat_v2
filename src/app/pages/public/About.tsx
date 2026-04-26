import React from 'react';
import { COMPANY_VALUES } from '../../../constants/content';
import { SectionCard } from '../../components/mvp/SectionCard';

export const About: React.FC = () => {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <section className="rounded-3xl bg-primary px-8 py-10 text-surface">
        <h1 className="text-3xl font-bold text-surface">About ServiceOS</h1>
        <p className="mt-3 max-w-3xl text-surface/85">
          We are building trusted infrastructure for real-world services by combining marketplace reliability with
          workspace collaboration and intelligent automation.
        </p>
      </section>

      <SectionCard title="Our Mission">
        <p className="text-sm leading-7 text-muted-foreground">
          Every booking should be transparent, trackable, and outcome-focused. Customers gain peace of mind, providers
          gain growth, and operations gain measurable quality.
        </p>
      </SectionCard>

      <SectionCard title="Our Values">
        <ul className="grid gap-3 md:grid-cols-2">
          {COMPANY_VALUES.map((value) => (
            <li key={value} className="rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text">
              {value}
            </li>
          ))}
        </ul>
      </SectionCard>
    </div>
  );
};
