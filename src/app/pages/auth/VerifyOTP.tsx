import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { ArrowLeft, CheckCircle, Home as HomeIcon } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import { APP_COPY } from '../../../constants/messages';

export const VerifyOTP: React.FC = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(['', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (element: React.ChangeEvent<HTMLInputElement>, index: number) => {
    if (isNaN(Number(element.target.value))) return false;

    setOtp([...otp.map((d, idx) => (idx === index ? element.target.value : d))]);

    // Focus next input
    if (element.target.nextSibling) {
      (element.target.nextSibling as HTMLInputElement).focus();
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.join('').length < 4) return;
    
    setIsLoading(true);
    // Mock API call
    setTimeout(() => {
      setIsLoading(false);
      window.localStorage.setItem('serviceos_role', 'customer');
      navigate(ROUTES.CUSTOMER_HOME);
    }, 1000);
  };
  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6">
      <div className="w-full max-w-[1000px] bg-surface rounded-[40px] shadow-2xl border border-border overflow-hidden flex flex-col md:flex-row">
        {/* Left Side - Visual */}
        <div className="hidden md:flex md:w-1/2 bg-primary relative overflow-hidden group">
          <img 
            src="/hero.png" 
            alt="Security" 
            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-[2000ms]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent" />
          <div className="relative z-10 p-12 flex flex-col justify-end h-full">
            <div className="w-12 h-12 bg-[#b8f05a] rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-[#b8f05a]/20">
              <HomeIcon className="text-[#1a2e05]" size={28} />
            </div>
            <h2 className="text-4xl font-bold text-white mb-4 leading-tight">
              Your security is our priority.
            </h2>
            <p className="text-white/70 text-lg">
              We've sent a 4-digit verification code to your device.
            </p>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="flex-1 p-8 md:p-16 relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#b8f05a]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
          
          <div className="relative z-10">
            <button 
              onClick={() => navigate(-1)}
              className="mb-8 text-muted-foreground hover:text-primary transition-colors flex items-center text-sm font-bold"
            >
              <ArrowLeft size={18} className="mr-2" /> Back to Login
            </button>

            <div className="mb-10">
              <div className="w-16 h-16 bg-success/10 rounded-2xl flex items-center justify-center text-success mb-6">
                <CheckCircle size={32} />
              </div>
              <h1 className="text-3xl font-extrabold text-primary tracking-tight mb-3">Verify Code</h1>
              <p className="text-muted-foreground">
                We sent a verification code to <br className="hidden sm:block" />
                <span className="font-bold text-primary">+91 98765 43210</span>
              </p>
            </div>

            <form onSubmit={handleVerify} className="space-y-10">
              <div className="flex justify-between gap-4">
                {otp.map((data, index) => (
                  <input
                    className="w-16 h-16 text-center text-2xl font-bold text-primary border-2 border-border rounded-2xl bg-bg focus:bg-surface focus:outline-none focus:ring-4 focus:ring-[#b8f05a]/20 focus:border-[#b8f05a] transition-all"
                    type="text"
                    name="otp"
                    maxLength={1}
                    key={index}
                    value={data}
                    onChange={(e) => handleChange(e, index)}
                    onFocus={(e) => e.target.select()}
                  />
                ))}
              </div>

              <button
                type="submit"
                disabled={isLoading || otp.join('').length < 4}
                className="w-full flex items-center justify-center bg-[#b8f05a] text-[#1a2e05] py-4 px-6 rounded-2xl font-bold hover:bg-[#c9f57d] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:scale-100 transition-all shadow-xl shadow-[#b8f05a]/20"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-[#1a2e05] border-t-transparent rounded-full animate-spin"></div>
                    Verifying...
                  </span>
                ) : (
                  'Verify & Continue'
                )}
              </button>
            </form>

            <div className="mt-12 text-center text-sm text-muted-foreground">
              Didn't receive the code?{' '}
              <button className="text-primary hover:underline font-bold">Resend Code</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
