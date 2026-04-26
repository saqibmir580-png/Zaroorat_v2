import React from 'react';
import { PROVIDER_SUPPORT_SCHEMA } from '../../../constants/formSchemas';
import { FormValues } from '../../../types/forms';
import { SchemaForm } from '../../components/mvp/SchemaForm';
import { SectionCard } from '../../components/mvp/SectionCard';
import { useMockPlatform } from '../../state/MockPlatformContext';

export const ProviderSupport: React.FC = () => {
  const { createSupportTicket } = useMockPlatform();
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (values: FormValues) => {
    createSupportTicket('provider', values);
    setSubmitted(true);
  };

  return (
    <div className="mx-auto w-full max-w-4xl">
      <SectionCard title="Provider Support" description="Raise payout, customer, or booking support issues.">
        <SchemaForm fields={PROVIDER_SUPPORT_SCHEMA} submitLabel="Submit Support Request" onSubmit={handleSubmit} />
        {submitted ? <p className="mt-3 text-sm text-success">Support ticket created successfully.</p> : null}
      </SectionCard>
    </div>
  );
};
