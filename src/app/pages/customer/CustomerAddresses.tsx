import React from 'react';
import { CUSTOMER_ADDRESS_SCHEMA } from '../../../constants/formSchemas';
import { FormValues } from '../../../types/forms';
import { SchemaForm } from '../../components/mvp/SchemaForm';
import { SectionCard } from '../../components/mvp/SectionCard';
import { useMockPlatform } from '../../state/MockPlatformContext';

export const CustomerAddresses: React.FC = () => {
  const { state, saveCustomerAddress } = useMockPlatform();
  const [saved, setSaved] = React.useState(false);

  const handleSubmit = (values: FormValues) => {
    saveCustomerAddress(values);
    setSaved(true);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <SectionCard title="Saved Addresses" description="Select or edit service locations.">
        <div className="space-y-3">
          {state.customerAddresses.map((address) => (
            <article key={address.id} className="rounded-xl border border-border bg-bg p-3 text-sm">
              <p className="font-semibold text-primary">{address.label.toUpperCase()}</p>
              <p className="text-muted-foreground">
                {address.fullAddress}, {address.pincode}
              </p>
              <p className="text-muted-foreground">{address.landmark}</p>
            </article>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Add Or Update Address">
        <SchemaForm fields={CUSTOMER_ADDRESS_SCHEMA} submitLabel="Save Address" onSubmit={handleSubmit} />
        {saved ? <p className="mt-3 text-sm text-success">Address saved in MVP demo state.</p> : null}
      </SectionCard>
    </div>
  );
};
