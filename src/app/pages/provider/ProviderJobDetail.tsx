import React from 'react';
import { useParams } from 'react-router';
import { canProviderRespond, getStatusLabel } from '../../../constants/bookingFlow';
import { PROVIDER_JOB_ACTION_SCHEMA } from '../../../constants/formSchemas';
import { FormValues } from '../../../types/forms';
import { SchemaForm } from '../../components/mvp/SchemaForm';
import { SectionCard } from '../../components/mvp/SectionCard';
import { StateView } from '../../components/mvp/StateView';
import { StatusBadge } from '../../components/mvp/StatusBadge';
import { useMockPlatform } from '../../state/MockPlatformContext';

export const ProviderJobDetail: React.FC = () => {
  const { jobId } = useParams();
  const { state, providerRespondToJob } = useMockPlatform();
  const job = state.bookings.find((booking) => booking.id === jobId);

  if (!job) {
    return <StateView title="Job Not Found" description="Requested job ID is unavailable." />;
  }

  const handleSubmit = (values: FormValues) => {
    providerRespondToJob(job.id, values);
  };

  const canRespond = canProviderRespond(job.status);
  const fields = PROVIDER_JOB_ACTION_SCHEMA.map((field) => {
    if (field.name !== 'decision') {
      return field;
    }
    return {
      ...field,
      options: canRespond ? field.options : [{ label: 'No action available', value: '' }],
      required: canRespond,
    };
  });

  return (
    <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
      <SectionCard
        title={`${job.serviceName} (${job.id})`}
        description={`${job.date} | ${job.timeSlot}`}
        actions={<StatusBadge status={job.status} />}
      >
        <p className="text-sm text-muted-foreground">
          Customer: {job.customerName} | Current amount: Rs. {job.amount}
        </p>
        <p className="mt-2 rounded-lg bg-bg px-3 py-2 text-xs text-muted-foreground">
          Current stage: {getStatusLabel(job.status)}. {canRespond ? 'You can accept or decline this request.' : 'Response is locked for this stage.'}
        </p>
      </SectionCard>

      <SectionCard title="Accept Or Decline">
        {canRespond ? (
          <SchemaForm fields={fields} submitLabel="Submit Response" onSubmit={handleSubmit} />
        ) : (
          <p className="text-sm text-muted-foreground">No provider response action available for this booking stage.</p>
        )}
      </SectionCard>
    </div>
  );
};
