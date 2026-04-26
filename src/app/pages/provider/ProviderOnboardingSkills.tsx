import React from 'react';
import { PROVIDER_SKILLS_SCHEMA } from '../../../constants/formSchemas';
import { SchemaForm } from '../../components/mvp/SchemaForm';
import { SectionCard } from '../../components/mvp/SectionCard';

export const ProviderOnboardingSkills: React.FC = () => {
  return (
    <div className="mx-auto w-full max-w-4xl">
      <SectionCard title="Provider Onboarding - Skills" description="Share skill coverage, tools, and service radius.">
        <SchemaForm fields={PROVIDER_SKILLS_SCHEMA} submitLabel="Save Skills" />
      </SectionCard>
    </div>
  );
};
