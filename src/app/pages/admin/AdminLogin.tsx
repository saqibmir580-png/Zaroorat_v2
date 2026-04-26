import React from 'react';
import { useNavigate } from 'react-router';
import { ADMIN_LOGIN_SCHEMA } from '../../../constants/formSchemas';
import { ROUTES } from '../../../constants/routes';
import { FormValues } from '../../../types/forms';
import { SchemaForm } from '../../components/mvp/SchemaForm';
import { SectionCard } from '../../components/mvp/SectionCard';

export const AdminLogin: React.FC = () => {
  const navigate = useNavigate();

  const handleSubmit = (_values: FormValues) => {
    window.localStorage.setItem('serviceos_role', 'admin');
    setTimeout(() => navigate(ROUTES.ADMIN_DASHBOARD), 300);
  };

  return (
    <SectionCard title="Admin Login" description="Access operations, pricing, disputes, and analytics." className="mx-auto w-full max-w-md">
      <SchemaForm fields={ADMIN_LOGIN_SCHEMA} submitLabel="Login" onSubmit={handleSubmit} />
    </SectionCard>
  );
};
