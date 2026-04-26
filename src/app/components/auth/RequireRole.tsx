import React from 'react';
import { Navigate, useLocation } from 'react-router';

export type AppRole = 'customer' | 'provider' | 'admin';

interface RequireRoleProps {
  role: AppRole;
  fallbackPath: string;
  children: React.ReactElement;
}

const readRole = (): string | null => {
  if (typeof window === 'undefined') {
    return null;
  }
  return window.localStorage.getItem('serviceos_role');
};

export const RequireRole: React.FC<RequireRoleProps> = ({ role, fallbackPath, children }) => {
  const location = useLocation();
  const activeRole = readRole();

  if (activeRole !== role) {
    return <Navigate to={fallbackPath} replace state={{ from: location.pathname }} />;
  }

  return children;
};
