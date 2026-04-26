import React from 'react';
import { PROVIDER_PROFILE_SCHEMA } from '../../../constants/formSchemas';
import { FormValues } from '../../../types/forms';
import { SchemaForm } from '../../components/mvp/SchemaForm';
import { SectionCard } from '../../components/mvp/SectionCard';
import { useMockPlatform } from '../../state/MockPlatformContext';

export const ProviderProfile: React.FC = () => {
  const { state, saveProviderProfile } = useMockPlatform();
  const [saved, setSaved] = React.useState(false);

  const handleSubmit = (values: FormValues) => {
    saveProviderProfile(values);
    setSaved(true);
  };

  return (
    <div className="mx-auto w-full max-w-4xl">
      <SectionCard title="Provider Profile" description="Update profile, contact, and operational preferences.">
        <p className="mb-3 text-sm text-muted-foreground">
          Current: {state.providerProfile.displayName} | {state.providerProfile.phone} | {state.providerProfile.city}
        </p>
        <SchemaForm fields={PROVIDER_PROFILE_SCHEMA} submitLabel="Save Profile" onSubmit={handleSubmit} />
        {saved ? <p className="mt-3 text-sm text-success">Provider profile updated in MVP demo state.</p> : null}
      </SectionCard>
    </div>
  );
};
