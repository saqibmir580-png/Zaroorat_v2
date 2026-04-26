import React from 'react';

interface StateViewProps {
  title: string;
  description: string;
  action?: React.ReactNode;
}

export const StateView: React.FC<StateViewProps> = ({ title, description, action }) => {
  return (
    <div className="rounded-2xl border border-border bg-surface p-8 text-center">
      <h3 className="text-xl font-semibold text-primary">{title}</h3>
      <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">{description}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
};
