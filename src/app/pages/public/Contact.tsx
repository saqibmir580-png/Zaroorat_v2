import React from 'react';
import { CONTACT_FORM_SCHEMA } from '../../../constants/formSchemas';
import { SchemaForm } from '../../components/mvp/SchemaForm';
import { SectionCard } from '../../components/mvp/SectionCard';

export const Contact: React.FC = () => {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <section>
        <h1 className="text-3xl font-bold text-primary">Contact Us</h1>
        <p className="mt-2 max-w-3xl text-muted-foreground">
          Reach our support or partnerships team. For active booking issues, include your booking ID in the message.
        </p>
      </section>

      <div className="grid gap-6 md:grid-cols-3">
        <SectionCard title="Support">
          <p className="text-sm text-muted-foreground">support@serviceos.example</p>
          <p className="text-sm text-muted-foreground">+91 70000 00001</p>
        </SectionCard>
        <SectionCard title="Partnerships">
          <p className="text-sm text-muted-foreground">partners@serviceos.example</p>
          <p className="text-sm text-muted-foreground">+91 70000 00002</p>
        </SectionCard>
        <SectionCard title="City Operations">
          <p className="text-sm text-muted-foreground">Srinagar Operations Hub</p>
          <p className="text-sm text-muted-foreground">Mon-Sat, 9:00 AM - 7:00 PM</p>
        </SectionCard>
      </div>

      <SectionCard title="Send Enquiry">
        <SchemaForm fields={CONTACT_FORM_SCHEMA} submitLabel="Send Message" />
      </SectionCard>
    </div>
  );
};
