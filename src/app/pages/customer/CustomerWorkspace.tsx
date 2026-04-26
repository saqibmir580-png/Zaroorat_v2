import React from 'react';
import { useParams } from 'react-router';
import { SectionCard } from '../../components/mvp/SectionCard';
import { StateView } from '../../components/mvp/StateView';
import { useMockPlatform } from '../../state/MockPlatformContext';

export const CustomerWorkspace: React.FC = () => {
  const { bookingId } = useParams();
  const { state, addWorkspaceMessage, addWorkspaceFile, toggleWorkspaceTask } = useMockPlatform();
  const workspace = bookingId ? state.workspaces[bookingId] : null;
  const [message, setMessage] = React.useState('');

  if (!bookingId || !workspace) {
    return <StateView title="Workspace Not Found" description="No collaborative workspace available for this booking." />;
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.8fr_1fr]">
      <SectionCard title={`Workspace ${bookingId}`} description="Collaborate directly with your assigned provider.">
        <div className="space-y-3 rounded-xl border border-border bg-bg p-4">
          {workspace.messages.map((item) => (
            <p key={item.id} className="rounded-lg bg-surface px-3 py-2 text-sm text-text">
              {item.sender}: {item.text}
            </p>
          ))}
        </div>
        <div className="mt-3 flex gap-2">
          <input
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            className="flex-1 rounded-lg border border-border bg-bg px-3 py-2 text-sm"
            placeholder="Write a message..."
          />
          <button
            type="button"
            onClick={() => {
              if (!message.trim()) return;
              addWorkspaceMessage(bookingId, 'customer', message.trim());
              setMessage('');
            }}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-surface"
          >
            Send
          </button>
        </div>
      </SectionCard>

      <div className="space-y-6">
        <SectionCard title="Files">
          <input
            type="file"
            onChange={(event) => addWorkspaceFile(bookingId, event.target.files?.[0]?.name ?? '')}
            className="block w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm"
          />
          {workspace.files.length ? (
            <div className="mt-2 space-y-1 text-sm text-muted-foreground">
              {workspace.files.map((file, index) => (
                <p key={`${file}-${index}`}>Uploaded: {file}</p>
              ))}
            </div>
          ) : null}
        </SectionCard>

        <SectionCard title="Task Checklist">
          <div className="space-y-2">
            {workspace.tasks.map((task) => (
              <label key={task.id} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={(event) => toggleWorkspaceTask(bookingId, task.id, event.target.checked)}
                />
                {task.label}
              </label>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
};
