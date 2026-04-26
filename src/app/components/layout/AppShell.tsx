import React from 'react';
import { Outlet } from 'react-router';
import { AppHeader } from './Header';
import { AppFooter } from './Footer';

interface PublicShellProps {}

export const PublicShell: React.FC<PublicShellProps> = () => {
  return (
    <div className="min-h-screen flex flex-col font-body text-text bg-bg selection:bg-accent/20 selection:text-primary">
      <AppHeader role="public" />
      <main className="flex-1 flex flex-col w-full h-full">
        <Outlet />
      </main>
      <AppFooter />
    </div>
  );
};

export const AuthShell: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col font-body text-text bg-bg selection:bg-accent/20 selection:text-primary">
      <AppHeader role="public" variant="minimal" />
      <main className="flex-1 flex flex-col items-center justify-center w-full h-full p-4 sm:p-6 lg:p-8">
        <Outlet />
      </main>
    </div>
  );
};

export const CustomerAppShell: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col font-body text-text bg-bg selection:bg-accent/20 selection:text-primary">
      <AppHeader role="customer" />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 h-full flex flex-col">
        <Outlet />
      </main>
    </div>
  );
};

// You can add ProviderAppShell and AdminAppShell similarly
export const ProviderAppShell: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col font-body text-text bg-bg selection:bg-accent/20 selection:text-primary">
      <AppHeader role="provider" />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 h-full flex flex-col">
        <Outlet />
      </main>
    </div>
  );
};

export const AdminAppShell: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col font-body text-text bg-bg selection:bg-accent/20 selection:text-primary">
      <AppHeader role="admin" />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 h-full flex flex-col">
        <Outlet />
      </main>
    </div>
  );
};
