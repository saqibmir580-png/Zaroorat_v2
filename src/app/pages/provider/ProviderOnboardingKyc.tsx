import React from 'react';
import { PROVIDER_KYC_SCHEMA } from '../../../constants/formSchemas';
import { SchemaForm } from '../../components/mvp/SchemaForm';
import { SectionCard } from '../../components/mvp/SectionCard';

export const ProviderOnboardingKyc: React.FC = () => {
  return (
    <div className="mx-auto w-full max-w-4xl">
      <SectionCard title="Provider Onboarding - KYC" description="Complete identity verification to unlock jobs.">
        <SchemaForm fields={PROVIDER_KYC_SCHEMA} submitLabel="Save KYC Details" />
      </SectionCard>
    </div>
  );
};
