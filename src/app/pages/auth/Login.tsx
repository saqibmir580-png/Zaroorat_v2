import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { Mail, Phone, ArrowRight, Home as HomeIcon } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import { APP_COPY } from '../../../constants/messages';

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
    <div className="min-h-[80vh] flex items-center justify-center p-6">
      <div className="w-full max-w-[1000px] bg-surface rounded-[40px] shadow-2xl border border-border overflow-hidden flex flex-col md:flex-row">
        {/* Left Side - Visual */}
        <div className="hidden md:flex md:w-1/2 bg-primary relative overflow-hidden group">
          <img 
            src="/hero.png" 
            alt="Welcome" 
            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-[2000ms]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent" />
          <div className="relative z-10 p-12 flex flex-col justify-end h-full">
            <div className="w-12 h-12 bg-[#b8f05a] rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-[#b8f05a]/20">
              <HomeIcon className="text-[#1a2e05]" size={28} />
            </div>
            <h2 className="text-4xl font-bold text-white mb-4 leading-tight">
              Premium home services at your doorstep.
            </h2>
            <p className="text-white/70 text-lg">
              Join thousands of homeowners who trust {APP_COPY.appName} for their home needs.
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
              <h1 className="text-3xl font-extrabold text-primary tracking-tight mb-3">Welcome back</h1>
              <p className="text-muted-foreground">Enter your details to access your account</p>
            </div>

            {/* Method Toggle */}
            <div className="flex p-1.5 bg-muted rounded-2xl mb-8">
              <button
                type="button"
                className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${
                  method === 'phone' ? 'bg-surface text-primary shadow-md' : 'text-muted-foreground hover:text-primary'
                }`}
                onClick={() => setMethod('phone')}
              >
                Phone Number
              </button>
              <button
                type="button"
                className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${
                  method === 'email' ? 'bg-surface text-primary shadow-md' : 'text-muted-foreground hover:text-primary'
                }`}
                onClick={() => setMethod('email')}
              >
                Email Address
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-3">
                <label htmlFor="login-input" className="block text-sm font-bold text-primary ml-1">
                  {method === 'phone' ? 'Phone Number' : 'Email Address'}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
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
                    className="block w-full pl-12 pr-4 py-4 border-2 border-border rounded-2xl text-primary font-medium bg-surface focus:outline-none focus:ring-4 focus:ring-[#b8f05a]/20 focus:border-[#b8f05a] transition-all placeholder:text-muted-foreground/50"
                    placeholder={method === 'phone' ? 'Enter 10-digit number' : 'you@example.com'}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading || !value}
                className="w-full flex items-center justify-center bg-[#b8f05a] text-[#1a2e05] py-4 px-6 rounded-2xl font-bold hover:bg-[#c9f57d] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:scale-100 transition-all shadow-xl shadow-[#b8f05a]/20"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-[#1a2e05] border-t-transparent rounded-full animate-spin"></div>
                    Processing...
                  </span>
                ) : (
                  <span className="flex items-center gap-3">
                    Continue <ArrowRight size={20} />
                  </span>
                )}
              </button>
            </form>

            <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
              By continuing, you agree to our <br className="hidden sm:block" />
              <Link to={ROUTES.TERMS} className="text-primary font-bold hover:underline">Terms of Service</Link> and{' '}
              <Link to={ROUTES.PRIVACY} className="text-primary font-bold hover:underline">Privacy Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
