import React from 'react';
import { useParams } from 'react-router';
import { getProviderAllowedStatusUpdates, getStatusLabel } from '../../../constants/bookingFlow';
import { PROVIDER_ACTIVE_JOB_SCHEMA } from '../../../constants/formSchemas';
import { FormValues } from '../../../types/forms';
import { SchemaForm } from '../../components/mvp/SchemaForm';
import { SectionCard } from '../../components/mvp/SectionCard';
import { StateView } from '../../components/mvp/StateView';
import { useMockPlatform } from '../../state/MockPlatformContext';

export const ProviderActiveJob: React.FC = () => {
  const { jobId } = useParams();
  const { state, providerUpdateActiveJob, addWorkspaceFile } = useMockPlatform();
  const job = state.bookings.find((booking) => booking.id === jobId);

  if (!jobId || !job) {
    return <StateView title="Job Not Found" description="Live updates require a valid job ID." />;
  }

  const nextStatuses = getProviderAllowedStatusUpdates(job.status, job.paymentMethod, job.paymentStatus);
  const canUpdate = nextStatuses.length > 0;
  const fields = PROVIDER_ACTIVE_JOB_SCHEMA.map((field) => {
    if (field.name !== 'status') {
      return field;
    }
    return {
      ...field,
      required: canUpdate,
      options: nextStatuses.map((status) => ({
        label: getStatusLabel(status),
        value: status,
      })),
    };
  });

  const handleSubmit = (values: FormValues) => {
    if (!canUpdate) return;
    providerUpdateActiveJob(jobId, values);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
      <SectionCard title={`Live Job Updates (${jobId})`} description="Update real-time job progression and costs.">
        <p className="mb-2 rounded-lg bg-bg px-3 py-2 text-xs text-muted-foreground">
          Current stage: {getStatusLabel(job.status)}
        </p>
        {canUpdate ? (
          <SchemaForm fields={fields} submitLabel="Update Job Status" onSubmit={handleSubmit} />
        ) : (
          <p className="text-sm text-muted-foreground">
            No status transition is available right now. If payment is pending, wait for customer payment.
          </p>
        )}
      </SectionCard>

      <SectionCard title="Before/After Photos">
        <input
          type="file"
          className="block w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm"
          accept="image/*"
          onChange={(event) => addWorkspaceFile(jobId, event.target.files?.[0]?.name ?? '')}
        />
        <p className="mt-2 text-xs text-muted-foreground">Upload proof photos for trust and dispute protection.</p>
      </SectionCard>
    </div>
  );
};
