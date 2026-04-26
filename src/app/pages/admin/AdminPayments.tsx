import React from 'react';
import { ADMIN_PAYMENT_SCHEMA } from '../../../constants/formSchemas';
import { FormValues } from '../../../types/forms';
import { SchemaForm } from '../../components/mvp/SchemaForm';
import { SectionCard } from '../../components/mvp/SectionCard';
import { useMockPlatform } from '../../state/MockPlatformContext';

export const AdminPayments: React.FC = () => {
  const { state, adminPaymentAction } = useMockPlatform();

  const handleSubmit = (values: FormValues) => {
    adminPaymentAction(values);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
      <SectionCard title="Transactions">
        <div className="space-y-3">
          {state.payments.map((payment) => (
            <article key={payment.id} className="rounded-xl border border-border bg-bg p-3 text-sm">
              <p className="font-semibold text-primary">
                {payment.id} | {payment.bookingId}
              </p>
              <p className="text-muted-foreground">
                Status: {payment.status} | Amount: Rs. {payment.amount} | {payment.method.toUpperCase()}
              </p>
            </article>
          ))}
        </div>
      </SectionCard>
      <SectionCard title="Payment Action">
        <SchemaForm fields={ADMIN_PAYMENT_SCHEMA} submitLabel="Apply Action" onSubmit={handleSubmit} />
      </SectionCard>
    </div>
  );
};
