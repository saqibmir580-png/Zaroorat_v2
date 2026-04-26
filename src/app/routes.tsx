import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { ROUTES } from '../constants/routes';

// Layouts
import { PublicShell, AuthShell, CustomerAppShell, ProviderAppShell, AdminAppShell } from './components/layout/AppShell';

// Pages
import { Home } from './pages/public/Home';
import { Services } from './pages/public/Services';
import { ServiceCategory } from './pages/public/ServiceCategory';
import { Providers } from './pages/public/Providers';
import { Business } from './pages/public/Business';
import { Support } from './pages/public/Support';
import { About } from './pages/public/About';
import { Careers } from './pages/public/Careers';
import { Contact } from './pages/public/Contact';
import { Privacy } from './pages/public/Privacy';
import { Terms } from './pages/public/Terms';
import { Login } from './pages/auth/Login';
import { VerifyOTP } from './pages/auth/VerifyOTP';
import { ProviderLogin } from './pages/auth/ProviderLogin';
import { CustomerHome } from './pages/customer/CustomerHome';
import { CustomerServices } from './pages/customer/CustomerServices';
import { CustomerServiceDetail } from './pages/customer/CustomerServiceDetail';
import { CustomerAIDiagnose } from './pages/customer/CustomerAIDiagnose';
import { CustomerCart } from './pages/customer/CustomerCart';
import { CustomerCheckout } from './pages/customer/CustomerCheckout';
import { CustomerBookingSuccess } from './pages/customer/CustomerBookingSuccess';
import { CustomerBookings } from './pages/customer/CustomerBookings';
import { CustomerBookingDetail } from './pages/customer/CustomerBookingDetail';
import { CustomerWorkspace } from './pages/customer/CustomerWorkspace';
import { CustomerPayments } from './pages/customer/CustomerPayments';
import { CustomerReview } from './pages/customer/CustomerReview';
import { CustomerProfile } from './pages/customer/CustomerProfile';
import { CustomerAddresses } from './pages/customer/CustomerAddresses';
import { CustomerNotifications } from './pages/customer/CustomerNotifications';
import { CustomerSupport } from './pages/customer/CustomerSupport';
import { ProviderOnboardingKyc } from './pages/provider/ProviderOnboardingKyc';
import { ProviderOnboardingSkills } from './pages/provider/ProviderOnboardingSkills';
import { ProviderOnboardingBank } from './pages/provider/ProviderOnboardingBank';
import { ProviderDashboard } from './pages/provider/ProviderDashboard';
import { ProviderJobDetail } from './pages/provider/ProviderJobDetail';
import { ProviderActiveJob } from './pages/provider/ProviderActiveJob';
import { ProviderWorkspace } from './pages/provider/ProviderWorkspace';
import { ProviderEarnings } from './pages/provider/ProviderEarnings';
import { ProviderPerformance } from './pages/provider/ProviderPerformance';
import { ProviderProfile } from './pages/provider/ProviderProfile';
import { ProviderSupport } from './pages/provider/ProviderSupport';
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminVerification } from './pages/admin/AdminVerification';
import { AdminBookings } from './pages/admin/AdminBookings';
import { AdminPricing } from './pages/admin/AdminPricing';
import { AdminDisputes } from './pages/admin/AdminDisputes';
import { AdminPayments } from './pages/admin/AdminPayments';
import { AdminAnalytics } from './pages/admin/AdminAnalytics';
import { AdminSettings } from './pages/admin/AdminSettings';
import { RequireRole } from './components/auth/RequireRole';

export const router = createBrowserRouter([
  // Public Routes
  {
    path: '/',
    element: <PublicShell />,
    children: [
      { index: true, element: <Home /> },
      { path: ROUTES.SERVICES, element: <Services /> },
      { path: ROUTES.SERVICE_CATEGORY, element: <ServiceCategory /> },
      { path: ROUTES.PROVIDERS, element: <Providers /> },
      { path: ROUTES.BUSINESS, element: <Business /> },
      { path: ROUTES.SUPPORT, element: <Support /> },
      { path: ROUTES.ABOUT, element: <About /> },
      { path: ROUTES.CAREERS, element: <Careers /> },
      { path: ROUTES.CONTACT, element: <Contact /> },
      { path: ROUTES.PRIVACY, element: <Privacy /> },
      { path: ROUTES.TERMS, element: <Terms /> },
    ],
  },
  
  // Auth Routes
  {
    path: '/auth',
    element: <AuthShell />,
    children: [
      { path: 'login', element: <Login /> },
      { path: 'verify-otp', element: <VerifyOTP /> },
    ],
  },
  
  // Provider Auth
  {
    path: '/provider/auth',
    element: <AuthShell />,
    children: [
      { path: 'login', element: <ProviderLogin /> },
    ],
  },
  
  // Customer App
  {
    path: '/customer',
    element: <CustomerAppShell />,
    children: [
      {
        path: 'home',
        element: (
          <RequireRole role="customer" fallbackPath={ROUTES.AUTH_LOGIN}>
            <CustomerHome />
          </RequireRole>
        ),
      },
      {
        path: 'services/:category',
        element: (
          <RequireRole role="customer" fallbackPath={ROUTES.AUTH_LOGIN}>
            <CustomerServices />
          </RequireRole>
        ),
      },
      {
        path: 'service/:serviceId',
        element: (
          <RequireRole role="customer" fallbackPath={ROUTES.AUTH_LOGIN}>
            <CustomerServiceDetail />
          </RequireRole>
        ),
      },
      {
        path: 'ai-diagnose',
        element: (
          <RequireRole role="customer" fallbackPath={ROUTES.AUTH_LOGIN}>
            <CustomerAIDiagnose />
          </RequireRole>
        ),
      },
      {
        path: 'cart',
        element: (
          <RequireRole role="customer" fallbackPath={ROUTES.AUTH_LOGIN}>
            <CustomerCart />
          </RequireRole>
        ),
      },
      {
        path: 'checkout',
        element: (
          <RequireRole role="customer" fallbackPath={ROUTES.AUTH_LOGIN}>
            <CustomerCheckout />
          </RequireRole>
        ),
      },
      {
        path: 'booking/success',
        element: (
          <RequireRole role="customer" fallbackPath={ROUTES.AUTH_LOGIN}>
            <CustomerBookingSuccess />
          </RequireRole>
        ),
      },
      {
        path: 'bookings',
        element: (
          <RequireRole role="customer" fallbackPath={ROUTES.AUTH_LOGIN}>
            <CustomerBookings />
          </RequireRole>
        ),
      },
      {
        path: 'bookings/:id',
        element: (
          <RequireRole role="customer" fallbackPath={ROUTES.AUTH_LOGIN}>
            <CustomerBookingDetail />
          </RequireRole>
        ),
      },
      {
        path: 'workspace/:bookingId',
        element: (
          <RequireRole role="customer" fallbackPath={ROUTES.AUTH_LOGIN}>
            <CustomerWorkspace />
          </RequireRole>
        ),
      },
      {
        path: 'payments/:bookingId',
        element: (
          <RequireRole role="customer" fallbackPath={ROUTES.AUTH_LOGIN}>
            <CustomerPayments />
          </RequireRole>
        ),
      },
      {
        path: 'review/:bookingId',
        element: (
          <RequireRole role="customer" fallbackPath={ROUTES.AUTH_LOGIN}>
            <CustomerReview />
          </RequireRole>
        ),
      },
      {
        path: 'profile',
        element: (
          <RequireRole role="customer" fallbackPath={ROUTES.AUTH_LOGIN}>
            <CustomerProfile />
          </RequireRole>
        ),
      },
      {
        path: 'addresses',
        element: (
          <RequireRole role="customer" fallbackPath={ROUTES.AUTH_LOGIN}>
            <CustomerAddresses />
          </RequireRole>
        ),
      },
      {
        path: 'notifications',
        element: (
          <RequireRole role="customer" fallbackPath={ROUTES.AUTH_LOGIN}>
            <CustomerNotifications />
          </RequireRole>
        ),
      },
      {
        path: 'support',
        element: (
          <RequireRole role="customer" fallbackPath={ROUTES.AUTH_LOGIN}>
            <CustomerSupport />
          </RequireRole>
        ),
      },
    ],
  },
  
  // Provider App
  {
    path: '/provider',
    element: <ProviderAppShell />,
    children: [
      {
        path: 'onboarding/kyc',
        element: (
          <RequireRole role="provider" fallbackPath={ROUTES.PROVIDER_LOGIN}>
            <ProviderOnboardingKyc />
          </RequireRole>
        ),
      },
      {
        path: 'onboarding/skills',
        element: (
          <RequireRole role="provider" fallbackPath={ROUTES.PROVIDER_LOGIN}>
            <ProviderOnboardingSkills />
          </RequireRole>
        ),
      },
      {
        path: 'onboarding/bank',
        element: (
          <RequireRole role="provider" fallbackPath={ROUTES.PROVIDER_LOGIN}>
            <ProviderOnboardingBank />
          </RequireRole>
        ),
      },
      {
        path: 'dashboard',
        element: (
          <RequireRole role="provider" fallbackPath={ROUTES.PROVIDER_LOGIN}>
            <ProviderDashboard />
          </RequireRole>
        ),
      },
      {
        path: 'jobs/:jobId',
        element: (
          <RequireRole role="provider" fallbackPath={ROUTES.PROVIDER_LOGIN}>
            <ProviderJobDetail />
          </RequireRole>
        ),
      },
      {
        path: 'active/:jobId',
        element: (
          <RequireRole role="provider" fallbackPath={ROUTES.PROVIDER_LOGIN}>
            <ProviderActiveJob />
          </RequireRole>
        ),
      },
      {
        path: 'workspace/:bookingId',
        element: (
          <RequireRole role="provider" fallbackPath={ROUTES.PROVIDER_LOGIN}>
            <ProviderWorkspace />
          </RequireRole>
        ),
      },
      {
        path: 'earnings',
        element: (
          <RequireRole role="provider" fallbackPath={ROUTES.PROVIDER_LOGIN}>
            <ProviderEarnings />
          </RequireRole>
        ),
      },
      {
        path: 'performance',
        element: (
          <RequireRole role="provider" fallbackPath={ROUTES.PROVIDER_LOGIN}>
            <ProviderPerformance />
          </RequireRole>
        ),
      },
      {
        path: 'profile',
        element: (
          <RequireRole role="provider" fallbackPath={ROUTES.PROVIDER_LOGIN}>
            <ProviderProfile />
          </RequireRole>
        ),
      },
      {
        path: 'support',
        element: (
          <RequireRole role="provider" fallbackPath={ROUTES.PROVIDER_LOGIN}>
            <ProviderSupport />
          </RequireRole>
        ),
      },
    ],
  },
  
  // Admin App
  {
    path: '/admin',
    element: <AdminAppShell />,
    children: [
      { path: 'login', element: <AdminLogin /> },
      {
        path: 'dashboard',
        element: (
          <RequireRole role="admin" fallbackPath={ROUTES.ADMIN_LOGIN}>
            <AdminDashboard />
          </RequireRole>
        ),
      },
      {
        path: 'providers/verification',
        element: (
          <RequireRole role="admin" fallbackPath={ROUTES.ADMIN_LOGIN}>
            <AdminVerification />
          </RequireRole>
        ),
      },
      {
        path: 'bookings',
        element: (
          <RequireRole role="admin" fallbackPath={ROUTES.ADMIN_LOGIN}>
            <AdminBookings />
          </RequireRole>
        ),
      },
      {
        path: 'services-pricing',
        element: (
          <RequireRole role="admin" fallbackPath={ROUTES.ADMIN_LOGIN}>
            <AdminPricing />
          </RequireRole>
        ),
      },
      {
        path: 'disputes',
        element: (
          <RequireRole role="admin" fallbackPath={ROUTES.ADMIN_LOGIN}>
            <AdminDisputes />
          </RequireRole>
        ),
      },
      {
        path: 'payments',
        element: (
          <RequireRole role="admin" fallbackPath={ROUTES.ADMIN_LOGIN}>
            <AdminPayments />
          </RequireRole>
        ),
      },
      {
        path: 'analytics',
        element: (
          <RequireRole role="admin" fallbackPath={ROUTES.ADMIN_LOGIN}>
            <AdminAnalytics />
          </RequireRole>
        ),
      },
      {
        path: 'settings',
        element: (
          <RequireRole role="admin" fallbackPath={ROUTES.ADMIN_LOGIN}>
            <AdminSettings />
          </RequireRole>
        ),
      },
    ],
  },
]);
