import React from 'react';
import { BUSINESS_LEAD_FORM_SCHEMA } from '../../../constants/formSchemas';
import { SchemaForm } from '../../components/mvp/SchemaForm';
import { SectionCard } from '../../components/mvp/SectionCard';

export const Business: React.FC = () => {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <section className="rounded-3xl border border-border bg-surface p-8">
        <h1 className="text-3xl font-bold text-primary">ServiceOS For Business</h1>
        <p className="mt-3 max-w-3xl text-muted-foreground">
          Standardize facility maintenance across locations with centralized SLAs, dashboards, and billing.
        </p>
      </section>

      <SectionCard title="Enterprise Enquiry" description="Tell us your requirements and we will contact you quickly.">
        <SchemaForm fields={BUSINESS_LEAD_FORM_SCHEMA} submitLabel="Request Demo" />
      </SectionCard>
    </div>
  );
};
