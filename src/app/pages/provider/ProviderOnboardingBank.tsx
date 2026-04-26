import React from 'react';
import { PROVIDER_BANK_SCHEMA } from '../../../constants/formSchemas';
import { SchemaForm } from '../../components/mvp/SchemaForm';
import { SectionCard } from '../../components/mvp/SectionCard';

export const ProviderOnboardingBank: React.FC = () => {
  return (
    <div className="mx-auto w-full max-w-4xl">
      <SectionCard title="Provider Onboarding - Bank Details" description="Configure payouts and settlement details.">
        <SchemaForm fields={PROVIDER_BANK_SCHEMA} submitLabel="Save Bank Details" />
      </SectionCard>
    </div>
  );
};
