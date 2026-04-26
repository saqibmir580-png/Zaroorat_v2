import React from 'react';
import { useNavigate } from 'react-router';
import { PROVIDER_LOGIN_SCHEMA } from '../../../constants/formSchemas';
import { ROUTES } from '../../../constants/routes';
import { FormValues } from '../../../types/forms';
import { SchemaForm } from '../../components/mvp/SchemaForm';
import { SectionCard } from '../../components/mvp/SectionCard';
import { useMockPlatform } from '../../state/MockPlatformContext';

export const ProviderLogin: React.FC = () => {
  const navigate = useNavigate();
  const { saveProviderProfile } = useMockPlatform();

  const handleSubmit = (values: FormValues) => {
    const identifier = String(values.identifier || '').trim();
    if (identifier) {
      saveProviderProfile({ displayName: identifier, phone: identifier, email: identifier });
    }
    window.localStorage.setItem('serviceos_role', 'provider');
    setTimeout(() => navigate(ROUTES.PROVIDER_DASHBOARD), 300);
  };

  return (
    <SectionCard
      title="Provider Login"
      description="Access jobs, earnings, and performance tools with your partner account."
      className="w-full max-w-md"
    >
      <SchemaForm fields={PROVIDER_LOGIN_SCHEMA} submitLabel="Continue To OTP" onSubmit={handleSubmit} />
    </SectionCard>
  );
};
