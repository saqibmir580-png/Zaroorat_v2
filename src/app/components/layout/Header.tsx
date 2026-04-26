import React from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X, User, Infinity, ChevronDown } from 'lucide-react';
import { NAVIGATION } from '../../../constants/navigation';
import { ROUTES } from '../../../constants/routes';
import { APP_COPY } from '../../../constants/messages';

interface HeaderProps {
  variant?: 'default' | 'minimal' | 'dashboard';
  role?: 'public' | 'customer' | 'provider' | 'admin';
}

export const AppHeader: React.FC<HeaderProps> = ({ variant = 'default', role = 'public' }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const location = useLocation();

  let links = NAVIGATION.PUBLIC_LINKS;
  if (role === 'customer') links = NAVIGATION.CUSTOMER_LINKS;
  if (role === 'provider') links = NAVIGATION.PROVIDER_LINKS;
  if (role === 'admin') links = NAVIGATION.ADMIN_LINKS;

  const isMinimal = variant === 'minimal';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full px-4 pt-6">
      <div className="max-w-[1600px] mx-auto h-20 bg-transparent flex items-center justify-between px-6">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center gap-2 group">
            <Infinity className="text-white group-hover:text-accent transition-colors" size={32} />
            <span className="font-heading font-bold text-2xl text-white tracking-tight">{APP_COPY.appName}</span>
          </Link>
        </div>

        {/* Desktop Nav */}
        {!isMinimal && (
          <nav className="hidden lg:flex items-center space-x-2">
            {links.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all flex items-center gap-1 ${location.pathname === link.href && link.label === 'Home'
                  ? 'bg-white/20 text-white shadow-sm'
                  : 'text-white/90 hover:text-white hover:bg-white/5'
                  }`}
              >
                {link.label}
                {link.label !== 'Home' && <ChevronDown size={14} className="opacity-60" />}
              </Link>
            ))}
          </nav>
        )}

        {/* Actions */}
        {!isMinimal && (
          <div className="hidden md:flex items-center space-x-8">
            {role === 'public' ? (
              <>
                <Link
                  to={ROUTES.AUTH_LOGIN}
                  className="text-sm font-bold text-white hover:text-accent transition-colors"
                >
                  Sign in
                </Link>
                <Link
                  to={ROUTES.PROVIDERS}
                  className="bg-accent text-accent-foreground px-8 py-3.5 rounded-full text-sm font-bold hover:scale-105 transition-all shadow-xl"
                >
                  Join Our Pro Network
                </Link>
              </>
            ) : (
              <Link to={role === 'customer' ? ROUTES.CUSTOMER_PROFILE : role === 'provider' ? ROUTES.PROVIDER_PROFILE : ROUTES.ADMIN_DASHBOARD} className="p-2.5 rounded-full hover:bg-white/10 transition-colors text-white">
                <User size={24} />
              </Link>
            )}
          </div>
        )}

        {/* Mobile menu button */}
        {!isMinimal && (
          <button
            className="lg:hidden p-2 rounded-full text-muted-foreground hover:bg-muted hover:text-primary transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        )}
      </div>

      {/* Mobile Nav */}
      {!isMinimal && isMobileMenuOpen && (
        <div className="lg:hidden mt-2 bg-surface rounded-2xl border border-border shadow-xl p-4 overflow-hidden animate-in fade-in slide-in-from-top-2">
          <div className="space-y-1">
            {links.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="block px-4 py-3 rounded-xl text-base font-medium text-text hover:text-primary hover:bg-muted"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {role === 'public' && (
              <div className="pt-4 flex flex-col gap-2">
                <Link
                  to={ROUTES.AUTH_LOGIN}
                  className="w-full text-center px-4 py-3 border border-border rounded-xl text-primary font-medium"
                >
                  Sign in
                </Link>
                <Link
                  to={ROUTES.PROVIDERS}
                  className="w-full text-center px-4 py-3 bg-accent text-accent-foreground rounded-xl font-bold shadow-sm"
                >
                  Join Our Pro Network
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
