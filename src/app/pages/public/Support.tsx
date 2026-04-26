import React from 'react';
import { FAQ_ITEMS } from '../../../constants/content';
import { SUPPORT_TICKET_FORM_SCHEMA } from '../../../constants/formSchemas';
import { FormValues } from '../../../types/forms';
import { SchemaForm } from '../../components/mvp/SchemaForm';
import { SectionCard } from '../../components/mvp/SectionCard';
import { useMockPlatform } from '../../state/MockPlatformContext';

export const Support: React.FC = () => {
  const { createSupportTicket } = useMockPlatform();
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (values: FormValues) => {
    createSupportTicket('public', values);
    setSubmitted(true);
  };

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <section>
        <h1 className="text-3xl font-bold text-primary">Support And Help Center</h1>
        <p className="mt-2 max-w-3xl text-muted-foreground">
          Find quick answers below or raise a support ticket for booking, payment, or service issues.
        </p>
      </section>

      <SectionCard title="Frequently Asked Questions">
        <div className="space-y-4">
          {FAQ_ITEMS.map((item) => (
            <article key={item.question} className="rounded-xl border border-border bg-bg p-4">
              <h3 className="font-semibold text-primary">{item.question}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{item.answer}</p>
            </article>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Raise A Ticket" description="Our support team typically responds within 2 hours.">
        <SchemaForm fields={SUPPORT_TICKET_FORM_SCHEMA} submitLabel="Submit Ticket" onSubmit={handleSubmit} />
        {submitted ? <p className="mt-3 text-sm text-success">Support ticket submitted successfully.</p> : null}
      </SectionCard>
    </div>
  );
};
