import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';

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
    <div className="w-full max-w-md mx-auto bg-surface rounded-2xl shadow-xl border border-border p-8 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
      
      <div className="relative z-10">
        <button 
          onClick={() => navigate(-1)}
          className="mb-8 text-muted-foreground hover:text-primary transition-colors flex items-center text-sm font-medium"
        >
          <ArrowLeft size={16} className="mr-1" /> Back
        </button>

        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center text-success mx-auto mb-4">
            <CheckCircle size={32} />
          </div>
          <h1 className="text-2xl font-bold text-primary tracking-tight">Verify Code</h1>
          <p className="text-muted-foreground mt-2">
            We sent a verification code to <br />
            <span className="font-semibold text-text">+91 98765 43210</span>
          </p>
        </div>

        <form onSubmit={handleVerify} className="space-y-8">
          <div className="flex justify-center gap-4">
            {otp.map((data, index) => {
              return (
                <input
                  className="w-14 h-14 text-center text-2xl font-bold text-primary border border-border rounded-xl bg-bg focus:bg-surface focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                  type="text"
                  name="otp"
                  maxLength={1}
                  key={index}
                  value={data}
                  onChange={(e) => handleChange(e, index)}
                  onFocus={(e) => e.target.select()}
                />
              );
            })}
          </div>

          <button
            type="submit"
            disabled={isLoading || otp.join('').length < 4}
            className="w-full flex items-center justify-center bg-primary text-surface py-3 px-4 rounded-lg font-medium hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-70 disabled:cursor-not-allowed transition-all"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-surface border-t-transparent rounded-full animate-spin"></div>
                Verifying...
              </span>
            ) : (
              'Verify & Continue'
            )}
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-muted-foreground">
          Didn't receive the code?{' '}
          <button className="text-accent hover:underline font-medium">Resend Code</button>
        </div>
      </div>
    </div>
  );
};
