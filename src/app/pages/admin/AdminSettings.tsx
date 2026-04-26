import React from 'react';
import { ADMIN_SETTINGS_SCHEMA } from '../../../constants/formSchemas';
import { FormValues } from '../../../types/forms';
import { SchemaForm } from '../../components/mvp/SchemaForm';
import { SectionCard } from '../../components/mvp/SectionCard';
import { useMockPlatform } from '../../state/MockPlatformContext';

export const AdminSettings: React.FC = () => {
  const { state, saveSettings } = useMockPlatform();

  const handleSubmit = (values: FormValues) => {
    saveSettings(values);
  };

  return (
    <div className="mx-auto w-full max-w-5xl">
      <SectionCard title="Platform Settings" description="Manage fees, taxes, cancellation policy, and SLA targets.">
        <p className="mb-3 text-sm text-muted-foreground">
          Current fee: {state.settings.platformFee}% | Tax: {state.settings.taxRate}% | SLA: {state.settings.slaTarget} min
        </p>
        <SchemaForm fields={ADMIN_SETTINGS_SCHEMA} submitLabel="Save Platform Settings" onSubmit={handleSubmit} />
      </SectionCard>
    </div>
  );
};
