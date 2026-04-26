import React from 'react';
import { CAREER_ROLES } from '../../../constants/content';
import { CAREER_APPLY_FORM_SCHEMA } from '../../../constants/formSchemas';
import { SchemaForm } from '../../components/mvp/SchemaForm';
import { SectionCard } from '../../components/mvp/SectionCard';

export const Careers: React.FC = () => {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <section>
        <h1 className="text-3xl font-bold text-primary">Careers</h1>
        <p className="mt-2 max-w-3xl text-muted-foreground">
          Join a team focused on service quality, technology craftsmanship, and real impact in local economies.
        </p>
      </section>

      <SectionCard title="Open Roles">
        <div className="grid gap-4">
          {CAREER_ROLES.map((role) => (
            <article key={role.title} className="rounded-xl border border-border bg-bg p-4">
              <h3 className="text-lg font-semibold text-primary">{role.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {role.location} | {role.type}
              </p>
              <p className="mt-2 text-sm text-text">{role.summary}</p>
            </article>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Apply Now">
        <SchemaForm fields={CAREER_APPLY_FORM_SCHEMA} submitLabel="Submit Application" />
      </SectionCard>
    </div>
  );
};
