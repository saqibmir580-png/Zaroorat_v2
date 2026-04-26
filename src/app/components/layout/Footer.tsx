import React from 'react';
import { Link } from 'react-router';
import { ROUTES } from '../../../constants/routes';
import { Twitter, Instagram, Linkedin, Facebook } from 'lucide-react';
import { APP_COPY } from '../../../constants/messages';

export const AppFooter: React.FC = () => {
  return (
    <footer className="bg-surface border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 group mb-4">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-surface font-bold font-heading">
                Z
              </div>
              <span className="font-heading font-bold text-xl text-primary tracking-tight">{APP_COPY.appName}</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              {APP_COPY.tagline}
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors"><Facebook size={20} /></a>
            </div>
          </div>
          
          <div>
            <h3 className="font-heading font-semibold text-primary mb-4">Customers</h3>
            <ul className="space-y-2">
              <li><Link to={ROUTES.SERVICES} className="text-sm text-muted-foreground hover:text-accent transition-colors">Book a Service</Link></li>
              <li><Link to={ROUTES.SUPPORT} className="text-sm text-muted-foreground hover:text-accent transition-colors">Help Center</Link></li>
              <li><Link to={ROUTES.PRIVACY} className="text-sm text-muted-foreground hover:text-accent transition-colors">Privacy Policy</Link></li>
              <li><Link to={ROUTES.TERMS} className="text-sm text-muted-foreground hover:text-accent transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-heading font-semibold text-primary mb-4">Professionals</h3>
            <ul className="space-y-2">
              <li><Link to={ROUTES.PROVIDERS} className="text-sm text-muted-foreground hover:text-accent transition-colors">Join as a Partner</Link></li>
              <li><Link to={ROUTES.BUSINESS} className="text-sm text-muted-foreground hover:text-accent transition-colors">For Business</Link></li>
              <li><Link to={ROUTES.PROVIDER_LOGIN} className="text-sm text-muted-foreground hover:text-accent transition-colors">Partner Login</Link></li>
              <li><Link to={ROUTES.SUPPORT} className="text-sm text-muted-foreground hover:text-accent transition-colors">Partner Support</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-heading font-semibold text-primary mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link to={ROUTES.ABOUT} className="text-sm text-muted-foreground hover:text-accent transition-colors">About Us</Link></li>
              <li><Link to={ROUTES.CAREERS} className="text-sm text-muted-foreground hover:text-accent transition-colors">Careers</Link></li>
              <li><Link to={ROUTES.CONTACT} className="text-sm text-muted-foreground hover:text-accent transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} {APP_COPY.appName} Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
