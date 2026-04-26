import React from 'react';
import { ADMIN_PRICING_SCHEMA } from '../../../constants/formSchemas';
import { FormValues } from '../../../types/forms';
import { SchemaForm } from '../../components/mvp/SchemaForm';
import { SectionCard } from '../../components/mvp/SectionCard';
import { useMockPlatform } from '../../state/MockPlatformContext';

export const AdminPricing: React.FC = () => {
  const { state, savePricingRule } = useMockPlatform();

  const handleSubmit = (values: FormValues) => {
    savePricingRule(values);
  };

  return (
    <div className="mx-auto w-full max-w-5xl">
      <SectionCard title="Service Pricing Management" description="Configure base pricing, multipliers, and discount logic.">
        <div className="mb-4 space-y-2 text-sm text-muted-foreground">
          {state.pricingRules.map((rule) => (
            <p key={rule.category}>
              {rule.category}: base Rs. {rule.basePrice}, multiplier {rule.cityMultiplier}, surge {rule.surgeEnabled ? 'on' : 'off'}
            </p>
          ))}
        </div>
        <SchemaForm fields={ADMIN_PRICING_SCHEMA} submitLabel="Save Pricing Rule" onSubmit={handleSubmit} />
      </SectionCard>
    </div>
  );
};
