import React from 'react';
import { Link } from 'react-router';
import { ROUTES } from '../../../constants/routes';
import { Twitter, Instagram, Linkedin, Facebook, Infinity } from 'lucide-react';
import { APP_COPY } from '../../../constants/messages';

export const AppFooter: React.FC = () => {
  return (
    <footer className="bg-[#1a1a1a] text-surface pt-20 pb-10">
      <div className="max-w-[1600px] mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-20">
          {/* Homeowner Service */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-6 text-surface/90">Homeowner Service</h3>
            <ul className="space-y-4">
              {['Find Pros', 'Browse Pro Directory', 'Fixed Price Services', 'Key Membership', 'Financing'].map(item => (
                <li key={item}><Link to="#" className="text-sm text-surface/60 hover:text-accent transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>
          
          {/* Service Professionals */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-6 text-surface/90">Service Professionals</h3>
            <ul className="space-y-4">
              {['Service Professional Log In', 'Join Our Pro Network', 'Pro Resource Center', 'Contractor Leads', 'National Accounts'].map(item => (
                <li key={item}><Link to="#" className="text-sm text-surface/60 hover:text-accent transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-6 text-surface/90">Resources</h3>
            <ul className="space-y-4">
              {['My Account', 'True Cost Guide', 'Resource Center', 'Refer A Pro', 'Pros Near Me', 'A Note From Our Team', 'Licensing Requirements'].map(item => (
                <li key={item}><Link to="#" className="text-sm text-surface/60 hover:text-accent transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>

          {/* About Zaroorat */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-6 text-surface/90">About {APP_COPY.appName}</h3>
            <ul className="space-y-4">
              {['Code of Conduct', 'Contact Us', 'How It Works', 'Help and FAQs', 'Investor Relations', 'Careers', `${APP_COPY.appName} with Us`].map(item => (
                <li key={item}><Link to="#" className="text-sm text-surface/60 hover:text-accent transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>

          {/* Newsletter Form */}
          <div className="lg:col-span-1">
            <h3 className="text-sm font-bold mb-6 text-surface/90">Sign up for free project cost information</h3>
            <form className="space-y-3" onSubmit={e => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email" 
                className="w-full bg-[#2a2a2a] border-none rounded-lg px-4 py-3 text-sm text-surface placeholder:text-surface/30 focus:ring-1 focus:ring-accent"
              />
              <input 
                type="text" 
                placeholder="Zip Code" 
                className="w-full bg-[#2a2a2a] border-none rounded-lg px-4 py-3 text-sm text-surface placeholder:text-surface/30 focus:ring-1 focus:ring-accent"
              />
              <button type="submit" className="w-full bg-accent text-accent-foreground font-bold py-3 rounded-lg hover:brightness-110 transition-all text-sm">
                Sign up
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-surface/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Infinity className="text-accent" size={28} />
            <span className="font-heading font-bold text-xl tracking-tight text-surface">{APP_COPY.appName}</span>
          </div>
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-surface/60 hover:text-accent transition-colors"><Facebook size={18} /></a>
            <a href="#" className="text-surface/60 hover:text-accent transition-colors"><Instagram size={18} /></a>
            <a href="#" className="text-surface/60 hover:text-accent transition-colors"><Twitter size={18} /></a>
            <a href="#" className="text-surface/60 hover:text-accent transition-colors"><Linkedin size={18} /></a>
          </div>
          
          <p className="text-xs text-surface/40">
            &copy; {new Date().getFullYear()} {APP_COPY.appName} Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
