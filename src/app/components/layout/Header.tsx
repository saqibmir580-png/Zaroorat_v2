import React from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X, User, Infinity, ChevronDown, MapPin } from 'lucide-react';
import { NAVIGATION } from '../../../constants/navigation';
import { ROUTES } from '../../../constants/routes';
import { APP_COPY } from '../../../constants/messages';

interface HeaderProps {
  variant?: 'default' | 'minimal' | 'dashboard';
  role?: 'public' | 'customer' | 'provider' | 'admin';
}

export const AppHeader: React.FC<HeaderProps> = ({ variant = 'default', role = 'public' }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const location = useLocation();

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHomePage = location.pathname === '/';
  const shouldBeLight = isHomePage && !isScrolled;

  let links = NAVIGATION.PUBLIC_LINKS;
  if (role === 'customer') links = NAVIGATION.CUSTOMER_LINKS;
  if (role === 'provider') links = NAVIGATION.PROVIDER_LINKS;
  if (role === 'admin') links = NAVIGATION.ADMIN_LINKS;

  const isMinimal = variant === 'minimal';

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${shouldBeLight ? 'bg-transparent' : 'bg-white/80 backdrop-blur-md border-b border-border shadow-sm'
      }`}>
      <div className="max-w-[1600px] mx-auto h-20 flex items-center justify-between px-6">
        {/* Logo */}
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2 group">
            <Infinity className={`transition-colors ${shouldBeLight ? 'text-white' : 'text-primary'}`} size={32} />
            <span className={`font-heading font-bold text-2xl tracking-tight transition-colors ${shouldBeLight ? 'text-white' : 'text-primary'}`}>{APP_COPY.appName}</span>
          </Link>
          <div className={`hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full border transition-all text-sm font-medium ${shouldBeLight ? 'bg-white/10 border-white/10 text-white/90' : 'bg-muted border-border text-muted-foreground'
            }`}>
            <MapPin size={14} className="text-accent" />
            Srinagar
          </div>
        </div>

        {/* Desktop Nav */}
        {!isMinimal && (
          <nav className="hidden lg:flex items-center space-x-1">
            {links.map((link) => (
              <div key={link.href} className="relative group">
                <Link
                  to={link.href}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all flex items-center gap-1 ${link.label === 'Book Now'
                    ? 'bg-accent text-accent-foreground hover:brightness-110 shadow-lg ml-2'
                    : location.pathname === link.href && link.label === 'Home'
                      ? (shouldBeLight ? 'bg-white/20 text-white' : 'bg-muted text-primary')
                      : (shouldBeLight ? 'text-white/90 hover:text-accent hover:bg-white/5' : 'text-muted-foreground hover:text-primary hover:bg-muted')
                    }`}
                >
                  {link.label}
                  {link.label === 'Services' && <ChevronDown size={14} className="opacity-60 group-hover:rotate-180 transition-transform" />}
                </Link>

                {link.label === 'Services' && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-surface rounded-2xl border border-border shadow-2xl p-2 hidden group-hover:block animate-in fade-in slide-in-from-top-2">
                    {['Cleaning', 'Plumbing', 'Electrical', 'Carpentry', 'Snow Removal', 'Appliance Repair'].map(service => (
                      <Link
                        key={service}
                        to={`/services?query=${service.toLowerCase()}`}
                        className="block px-4 py-2.5 rounded-xl text-sm font-medium text-text hover:bg-muted transition-colors"
                      >
                        {service}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        )}

        {/* Actions */}
        {!isMinimal && (
          <div className="hidden md:flex items-center space-x-6">
            {role === 'public' ? (
              <>
                <Link
                  to={ROUTES.AUTH_LOGIN}
                  className={`text-sm font-bold transition-colors flex items-center gap-2 ${shouldBeLight ? 'text-white hover:text-accent' : 'text-text hover:text-primary'
                    }`}
                >
                  <User size={18} className={shouldBeLight ? 'text-white/60' : 'text-muted-foreground'} />
                  Sign in
                </Link>
                <Link
                  to={ROUTES.PROVIDERS}
                  className={`px-5 py-2 rounded-full border transition-all text-sm font-bold ${shouldBeLight
                    ? 'bg-white text-black border-gray-300 hover:bg-gray-100'
                    : 'bg-primary text-primary-foreground border-primary hover:brightness-110'
                    }`}
                >
                  Become a Partner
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
