import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { Mail, Phone, ArrowRight } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const [method, setMethod] = useState<'phone' | 'email'>('phone');
  const [value, setValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value) return;
    
    setIsLoading(true);
    // Mock API call
    setTimeout(() => {
      setIsLoading(false);
      navigate(ROUTES.AUTH_VERIFY);
    }, 1000);
  };

  return (
    <div className="w-full max-w-md mx-auto bg-surface rounded-2xl shadow-xl border border-border p-8 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
      
      <div className="relative z-10">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-surface font-bold font-heading mx-auto mb-4">
            Z
          </div>
          <h1 className="text-2xl font-bold text-primary tracking-tight">Welcome back</h1>
          <p className="text-muted-foreground mt-2">Log in or sign up to continue</p>
        </div>

        {/* Method Toggle */}
        <div className="flex p-1 bg-bg rounded-lg mb-6">
          <button
            type="button"
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
              method === 'phone' ? 'bg-surface text-primary shadow-sm' : 'text-muted-foreground hover:text-text'
            }`}
            onClick={() => setMethod('phone')}
          >
            Phone Number
          </button>
          <button
            type="button"
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
              method === 'email' ? 'bg-surface text-primary shadow-sm' : 'text-muted-foreground hover:text-text'
            }`}
            onClick={() => setMethod('email')}
          >
            Email Address
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="login-input" className="block text-sm font-medium text-text mb-2">
              {method === 'phone' ? 'Phone Number' : 'Email Address'}
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                {method === 'phone' ? (
                  <Phone className="text-muted-foreground h-5 w-5" />
                ) : (
                  <Mail className="text-muted-foreground h-5 w-5" />
                )}
              </div>
              <input
                id="login-input"
                type={method === 'phone' ? 'tel' : 'email'}
                required
                className="block w-full pl-10 pr-3 py-3 border border-border rounded-lg text-text bg-surface focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent sm:text-sm transition-shadow"
                placeholder={method === 'phone' ? 'Enter 10-digit number' : 'you@example.com'}
                value={value}
                onChange={(e) => setValue(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading || !value}
            className="w-full flex items-center justify-center bg-primary text-surface py-3 px-4 rounded-lg font-medium hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-70 disabled:cursor-not-allowed transition-all"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-surface border-t-transparent rounded-full animate-spin"></div>
                Sending Code...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                Continue <ArrowRight size={18} />
              </span>
            )}
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-muted-foreground">
          By continuing, you agree to our <br />
          <Link to={ROUTES.TERMS} className="text-accent hover:underline">Terms of Service</Link> and{' '}
          <Link to={ROUTES.PRIVACY} className="text-accent hover:underline">Privacy Policy</Link>
        </div>
      </div>
    </div>
  );
};
