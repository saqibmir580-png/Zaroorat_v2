import React from 'react';
import { JOIN_PROVIDER_FORM_SCHEMA } from '../../../constants/formSchemas';
import { SchemaForm } from '../../components/mvp/SchemaForm';
import { SectionCard } from '../../components/mvp/SectionCard';

export const Providers: React.FC = () => {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <section className="rounded-3xl bg-primary px-6 py-10 text-surface">
        <h1 className="text-3xl font-bold text-surface">Become A Service Partner</h1>
        <p className="mt-3 max-w-3xl text-surface/85">
          Grow your business with a reliable lead pipeline, predictable payouts, and operational support.
        </p>
      </section>

      <SectionCard title="Provider Interest Form" description="Share your details to start onboarding.">
        <SchemaForm fields={JOIN_PROVIDER_FORM_SCHEMA} submitLabel="Submit Application" />
      </SectionCard>
    </div>
  );
};
