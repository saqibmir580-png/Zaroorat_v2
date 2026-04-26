import React from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X, User } from 'lucide-react';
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
    <header className="sticky top-0 z-50 w-full bg-surface border-b border-border h-16 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-surface font-bold font-heading group-hover:bg-accent transition-colors">
              Z
            </div>
            <span className="font-heading font-bold text-xl text-primary tracking-tight">{APP_COPY.appName}</span>
          </Link>
        </div>

        {/* Desktop Nav */}
        {!isMinimal && (
          <nav className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-sm font-medium transition-colors hover:text-accent ${
                  location.pathname === link.href ? 'text-accent' : 'text-muted-foreground'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}

        {/* Actions */}
        {!isMinimal && (
          <div className="hidden md:flex items-center space-x-4">
            {role === 'public' ? (
              <>
                <Link
                  to={ROUTES.AUTH_LOGIN}
                  className="text-sm font-medium text-primary hover:text-accent transition-colors"
                >
                  Log in
                </Link>
                <Link
                  to={ROUTES.AUTH_LOGIN}
                  className="bg-primary text-surface px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"
                >
                  Sign up
                </Link>
              </>
            ) : (
              <Link to={role === 'customer' ? ROUTES.CUSTOMER_PROFILE : role === 'provider' ? ROUTES.PROVIDER_PROFILE : ROUTES.ADMIN_DASHBOARD} className="p-2 rounded-full hover:bg-bg transition-colors text-muted-foreground">
                <User size={20} />
              </Link>
            )}
          </div>
        )}

        {/* Mobile menu button */}
        {!isMinimal && (
          <button
            className="md:hidden p-2 rounded-md text-muted-foreground hover:bg-bg hover:text-primary transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        )}
      </div>

      {/* Mobile Nav */}
      {!isMinimal && isMobileMenuOpen && (
        <div className="md:hidden bg-surface border-b border-border">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {links.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="block px-3 py-2 rounded-md text-base font-medium text-text hover:text-accent hover:bg-bg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {role === 'public' && (
              <div className="pt-4 flex flex-col gap-2 px-3">
                <Link
                  to={ROUTES.AUTH_LOGIN}
                  className="w-full text-center px-4 py-2 border border-border rounded-md text-primary font-medium"
                >
                  Log in
                </Link>
                <Link
                  to={ROUTES.AUTH_LOGIN}
                  className="w-full text-center px-4 py-2 bg-primary text-surface rounded-md font-medium"
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
