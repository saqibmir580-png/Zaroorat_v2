import React from 'react';
import { CUSTOMER_SUPPORT_SCHEMA } from '../../../constants/formSchemas';
import { FormValues } from '../../../types/forms';
import { SchemaForm } from '../../components/mvp/SchemaForm';
import { SectionCard } from '../../components/mvp/SectionCard';
import { useMockPlatform } from '../../state/MockPlatformContext';

export const CustomerSupport: React.FC = () => {
  const { createSupportTicket } = useMockPlatform();
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (values: FormValues) => {
    createSupportTicket('customer', values);
    setSubmitted(true);
  };

  return (
    <div className="mx-auto w-full max-w-4xl">
      <SectionCard title="Customer Support" description="Share your issue and booking details for faster resolution.">
        <SchemaForm fields={CUSTOMER_SUPPORT_SCHEMA} submitLabel="Submit Support Request" onSubmit={handleSubmit} />
        {submitted ? <p className="mt-3 text-sm text-success">Support ticket created successfully.</p> : null}
      </SectionCard>
    </div>
  );
};
