import React from 'react';
import { ADMIN_VERIFICATION_SCHEMA } from '../../../constants/formSchemas';
import { SchemaForm } from '../../components/mvp/SchemaForm';
import { SectionCard } from '../../components/mvp/SectionCard';

export const AdminVerification: React.FC = () => {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <SectionCard title="Provider Verification Queue">
        <div className="space-y-3">
          <article className="rounded-xl border border-border bg-bg p-3 text-sm">
            <p className="font-semibold text-primary">PR-302 | Riya Plumbing</p>
            <p className="text-muted-foreground">Pending document review</p>
          </article>
          <article className="rounded-xl border border-border bg-bg p-3 text-sm">
            <p className="font-semibold text-primary">PR-303 | Imran Electric</p>
            <p className="text-muted-foreground">Skill test pending</p>
          </article>
        </div>
      </SectionCard>

      <SectionCard title="Decision Action">
        <SchemaForm fields={ADMIN_VERIFICATION_SCHEMA} submitLabel="Submit Verification Decision" />
      </SectionCard>
    </div>
  );
};
