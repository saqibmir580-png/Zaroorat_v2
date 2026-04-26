import React from 'react';
import { CUSTOMER_PROFILE_SCHEMA } from '../../../constants/formSchemas';
import { FormValues } from '../../../types/forms';
import { SchemaForm } from '../../components/mvp/SchemaForm';
import { SectionCard } from '../../components/mvp/SectionCard';
import { useMockPlatform } from '../../state/MockPlatformContext';

export const CustomerProfile: React.FC = () => {
  const { state, saveCustomerProfile } = useMockPlatform();
  const [saved, setSaved] = React.useState(false);

  const handleSubmit = (values: FormValues) => {
    saveCustomerProfile(values);
    setSaved(true);
  };

  return (
    <div className="mx-auto w-full max-w-4xl">
      <SectionCard title="My Profile" description="Manage contact and language preferences.">
        <p className="mb-3 text-sm text-muted-foreground">
          Current: {state.customerProfile.name} | {state.customerProfile.email} | {state.customerProfile.phone}
        </p>
        <SchemaForm fields={CUSTOMER_PROFILE_SCHEMA} submitLabel="Save Profile" onSubmit={handleSubmit} />
        {saved ? <p className="mt-3 text-sm text-success">Profile updated in MVP demo state.</p> : null}
      </SectionCard>
    </div>
  );
};
