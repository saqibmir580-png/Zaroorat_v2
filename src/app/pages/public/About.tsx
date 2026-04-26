import React from 'react';
import { COMPANY_VALUES } from '../../../constants/content';
import { APP_COPY } from '../../../constants/messages';
import { ShieldCheck, Zap, LineChart, HeartHandshake, Target } from 'lucide-react';

const valueIcons = [
  <ShieldCheck className="text-[#b8f05a]" size={32} />,
  <Zap className="text-[#b8f05a]" size={32} />,
  <LineChart className="text-[#b8f05a]" size={32} />,
  <HeartHandshake className="text-[#b8f05a]" size={32} />,
];

export const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-bg">
      {/* Hero Section */}
      <section className="relative pt-32 pb-40 overflow-hidden bg-primary">
        <img 
          src="/hero.png" 
          alt="About Us" 
          className="absolute inset-0 w-full h-full object-cover opacity-30 scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent" />
        <div className="relative z-10 max-w-[1600px] mx-auto w-full px-6 md:px-16">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 leading-[1.1]">
              Redefining the <br />Home Services Experience
            </h1>
            <p className="text-white/70 text-xl leading-relaxed">
              We built {APP_COPY.appName} to bring trust, transparency, and top-tier quality back to home maintenance and improvement.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-16 -mt-24 relative z-20 pb-20">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          
          {/* Left Side: Mission & Story */}
          <div className="flex-1 space-y-12">
            <div className="bg-surface rounded-[40px] p-10 md:p-14 shadow-xl border border-border">
              <div className="w-16 h-16 bg-[#b8f05a]/20 rounded-3xl flex items-center justify-center mb-8">
                <Target className="text-[#1a2e05]" size={32} />
              </div>
              <h2 className="text-3xl font-extrabold text-primary mb-6">Our Mission</h2>
              <p className="text-lg leading-relaxed text-muted-foreground mb-6">
                Every booking should be transparent, trackable, and outcome-focused. Customers gain peace of mind, providers gain growth, and operations gain measurable quality.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                We observed that finding reliable professionals was as stressful as the repairs themselves. By combining marketplace reliability with intelligent matching and secure payouts, {APP_COPY.appName} ensures that the job is done right, every single time.
              </p>
            </div>
          </div>

          {/* Right Side: Core Values */}
          <div className="w-full lg:w-[450px] space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {COMPANY_VALUES.map((value, i) => (
                <div key={value} className="group p-8 rounded-[32px] bg-surface border border-border transition-all shadow-sm hover:shadow-xl hover:border-[#b8f05a]/50 flex items-start gap-6">
                  <div className="w-14 h-14 shrink-0 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/10 group-hover:scale-110 transition-transform">
                    {valueIcons[i % valueIcons.length]}
                  </div>
                  <h3 className="text-xl font-bold text-primary leading-tight mt-1">{value}</h3>
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};
