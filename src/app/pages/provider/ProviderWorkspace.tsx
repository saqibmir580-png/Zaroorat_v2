import React from 'react';
import { useParams } from 'react-router';
import { SectionCard } from '../../components/mvp/SectionCard';
import { StateView } from '../../components/mvp/StateView';
import { useMockPlatform } from '../../state/MockPlatformContext';

export const ProviderWorkspace: React.FC = () => {
  const { bookingId } = useParams();
  const { state, addWorkspaceMessage, toggleWorkspaceTask, updateInvoiceNote } = useMockPlatform();
  const workspace = bookingId ? state.workspaces[bookingId] : null;
  const [note, setNote] = React.useState('');
  const [invoiceNote, setInvoiceNote] = React.useState('');

  React.useEffect(() => {
    setInvoiceNote(workspace?.invoiceNote ?? '');
  }, [workspace?.invoiceNote]);

  if (!bookingId || !workspace) {
    return <StateView title="Workspace Not Found" description="No workspace linked with this booking." />;
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.8fr_1fr]">
      <SectionCard title={`Workspace ${bookingId}`} description="Coordinate with customer and submit job evidence.">
        <div className="space-y-2 rounded-xl border border-border bg-bg p-4">
          {workspace.messages.map((message) => (
            <p key={message.id} className="rounded-lg bg-surface px-3 py-2 text-sm text-text">
              {message.sender}: {message.text}
            </p>
          ))}
        </div>
        <div className="mt-3 flex gap-2">
          <input
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Type a message"
            className="flex-1 rounded-lg border border-border bg-bg px-3 py-2 text-sm"
          />
          <button
            type="button"
            onClick={() => {
              if (!note.trim()) return;
              addWorkspaceMessage(bookingId, 'provider', note);
              setNote('');
            }}
            className="rounded-lg bg-primary px-4 py-2 text-sm text-surface"
          >
            Send
          </button>
        </div>
      </SectionCard>

      <div className="space-y-6">
        <SectionCard title="Checklist">
          {workspace.tasks.map((task) => (
            <label key={task.id} className="mt-2 flex items-center gap-2 text-sm first:mt-0">
              <input
                type="checkbox"
                checked={task.done}
                onChange={(event) => toggleWorkspaceTask(bookingId, task.id, event.target.checked)}
              />
              {task.label}
            </label>
          ))}
        </SectionCard>

        <SectionCard title="Invoice Note">
          <textarea
            rows={4}
            value={invoiceNote}
            onChange={(event) => setInvoiceNote(event.target.value)}
            className="w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm"
            placeholder="Any additional note for invoice or approval."
          />
          <button
            type="button"
            onClick={() => updateInvoiceNote(bookingId, invoiceNote)}
            className="mt-3 rounded-lg bg-primary px-4 py-2 text-sm text-surface"
          >
            Save Note
          </button>
        </SectionCard>
      </div>
    </div>
  );
};
