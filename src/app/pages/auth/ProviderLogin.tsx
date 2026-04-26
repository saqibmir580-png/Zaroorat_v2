import { PROVIDER_LOGIN_SCHEMA } from '../../../constants/formSchemas';
import { ROUTES } from '../../../constants/routes';
import { FormValues } from '../../../types/forms';
import { SchemaForm } from '../../components/mvp/SchemaForm';
import { useMockPlatform } from '../../state/MockPlatformContext';
import { APP_COPY } from '../../../constants/messages';
import { Home as HomeIcon, ShieldCheck } from 'lucide-react';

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
    <div className="min-h-[80vh] flex items-center justify-center p-6">
      <div className="w-full max-w-[1000px] bg-surface rounded-[40px] shadow-2xl border border-border overflow-hidden flex flex-col md:flex-row">
        {/* Left Side - Visual */}
        <div className="hidden md:flex md:w-1/2 bg-primary relative overflow-hidden group">
          <img 
            src="/hero.png" 
            alt="Provider Welcome" 
            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-[2000ms]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent" />
          <div className="relative z-10 p-12 flex flex-col justify-end h-full">
            <div className="w-12 h-12 bg-[#b8f05a] rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-[#b8f05a]/20">
              <ShieldCheck className="text-[#1a2e05]" size={28} />
            </div>
            <h2 className="text-4xl font-bold text-white mb-4 leading-tight">
              Grow your business with {APP_COPY.appName} Pro.
            </h2>
            <p className="text-white/70 text-lg">
              Manage your jobs, track earnings, and deliver excellence to your customers.
            </p>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="flex-1 p-8 md:p-16 relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#b8f05a]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
          
          <div className="relative z-10">
            <div className="mb-10">
              <div className="md:hidden w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-surface mb-6">
                <HomeIcon size={24} />
              </div>
              <h1 className="text-3xl font-extrabold text-primary tracking-tight mb-3">Partner Login</h1>
              <p className="text-muted-foreground">Access your professional dashboard</p>
            </div>

            <div className="bg-muted/50 rounded-2xl p-6 mb-8 border border-border">
              <SchemaForm 
                fields={PROVIDER_LOGIN_SCHEMA} 
                submitLabel="Continue to Dashboard" 
                onSubmit={handleSubmit}
                className="space-y-6"
              />
            </div>

            <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
              New to {APP_COPY.appName} Pro? <br className="hidden sm:block" />
              <button 
                onClick={() => navigate(ROUTES.PROVIDERS)}
                className="text-primary font-bold hover:underline"
              >
                Become a Service Partner
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
