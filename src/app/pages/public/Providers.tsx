import { JOIN_PROVIDER_FORM_SCHEMA } from '../../../constants/formSchemas';
import { SchemaForm } from '../../components/mvp/SchemaForm';
import { APP_COPY } from '../../../constants/messages';
import { Shield, Zap, TrendingUp, CheckCircle2 } from 'lucide-react';

export const Providers: React.FC = () => {
  return (
    <div className="min-h-screen bg-bg">
      {/* Hero Section */}
      <section className="relative pt-32 pb-40 overflow-hidden bg-primary">
        <img 
          src="/hero.png" 
          alt="Partnership" 
          className="absolute inset-0 w-full h-full object-cover opacity-30 scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent" />
        <div className="relative z-10 max-w-[1600px] mx-auto w-full px-6 md:px-16">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 leading-[1.1]">
              Scale Your Home Service Business
            </h1>
            <p className="text-white/70 text-xl leading-relaxed">
              Join {APP_COPY.appName} as a service partner and get access to thousands of customers, reliable payouts, and professional tools.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-16 -mt-24 relative z-20 pb-20">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Left Side: Features & Social Proof */}
          <div className="flex-1 space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
              {[
                { icon: <TrendingUp className="text-[#b8f05a]" />, title: 'Grow Earnings', desc: 'Average partners increase their monthly revenue by 40% in the first 3 months.' },
                { icon: <Zap className="text-[#b8f05a]" />, title: 'Instant Leads', desc: 'Real-time job notifications based on your primary skills and service area.' },
                { icon: <Shield className="text-[#b8f05a]" />, title: 'Guaranteed Payouts', desc: 'Secure weekly payments directly to your bank account or UPI ID.' },
                { icon: <CheckCircle2 className="text-[#b8f05a]" />, title: 'Professional Tools', desc: 'Dedicated dashboard to manage bookings, teams, and customer reviews.' }
              ].map((feature, i) => (
                <div key={i} className="group p-6 rounded-[32px] bg-surface border border-border transition-all shadow-sm hover:shadow-xl hover:border-[#b8f05a]/50">
                  <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center mb-6 shadow-lg shadow-primary/10 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>

            <div className="bg-[#b8f05a] rounded-[40px] p-10 flex flex-col md:flex-row items-center gap-10 overflow-hidden relative">
              <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
              <div className="flex-1 relative z-10">
                <h3 className="text-3xl font-extrabold text-[#1a2e05] mb-4">Ready to start?</h3>
                <p className="text-[#1a2e05]/70 text-lg">
                  Fill out the interest form. Our team will review your application and get in touch within 24 hours.
                </p>
              </div>
              <img src="/pro_worker.png" alt="Pro Worker" className="h-48 md:h-64 object-contain relative z-10 drop-shadow-2xl" />
            </div>
          </div>

          {/* Right Side: Form Card */}
          <div className="w-full lg:w-[450px]">
            <div className="bg-surface rounded-[40px] p-8 md:p-10 shadow-xl border border-border">
              <div className="mb-8">
                <h2 className="text-[32px] font-extrabold text-primary mb-2 leading-tight">Partner Interest Form</h2>
                <p className="text-muted-foreground text-sm">Share your details to start onboarding.</p>
              </div>
              <SchemaForm 
                fields={JOIN_PROVIDER_FORM_SCHEMA} 
                submitLabel="Submit Application" 
                className="space-y-6"
                submitClassName="w-full flex items-center justify-center bg-[#b8f05a] text-[#1a2e05] py-4 px-6 rounded-2xl font-bold hover:bg-[#c9f57d] hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-[#b8f05a]/20"
              />
              <p className="mt-8 text-center text-xs text-muted-foreground leading-relaxed">
                By submitting, you agree to our <br />
                <span className="font-bold text-primary">Partner Terms</span> and <span className="font-bold text-primary">Verification Policy</span>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
