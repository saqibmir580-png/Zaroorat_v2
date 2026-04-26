import React from 'react';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';
import { RequireRole } from '../app/components/auth/RequireRole';
import { AdminBookings } from '../app/pages/admin/AdminBookings';
import { AdminDashboard } from '../app/pages/admin/AdminDashboard';
import { AdminDisputes } from '../app/pages/admin/AdminDisputes';
import { CustomerBookingDetail } from '../app/pages/customer/CustomerBookingDetail';
import { CustomerReview } from '../app/pages/customer/CustomerReview';
import { ProviderEarnings } from '../app/pages/provider/ProviderEarnings';
import { ProviderPerformance } from '../app/pages/provider/ProviderPerformance';
import { MockPlatformProvider, useMockPlatform } from '../app/state/MockPlatformContext';
import type { CartItem } from '../types/platform';

const STORAGE_KEY = 'serviceos_mvp_state_v2';
const ROLE_KEY = 'serviceos_role';

type PlatformApi = ReturnType<typeof useMockPlatform>;

const BASE_CART: CartItem = {
  serviceId: 's1',
  serviceName: 'Fan Repair',
  category: 'electrician',
  unitPrice: 299,
  duration: '45 mins',
  quantity: 1,
  addOns: [{ id: 'addon-1', label: 'Wire set', price: 50 }],
  notes: 'Please bring ladder',
  mediaName: 'fan.jpg',
  coupon: '',
};

const renderWithPlatform = async (ui?: React.ReactNode) => {
  let api: PlatformApi | null = null;

  const Probe: React.FC = () => {
    api = useMockPlatform();
    return null;
  };

  const renderResult = render(
    <MockPlatformProvider>
      <Probe />
      {ui ?? null}
    </MockPlatformProvider>,
  );

  await waitFor(() => {
    expect(api).not.toBeNull();
  });

  return {
    ...renderResult,
    getApi: (): PlatformApi => {
      if (!api) {
        throw new Error('Platform API unavailable');
      }
      return api;
    },
  };
};

const createRequestedBooking = async (
  getApi: () => PlatformApi,
  options?: {
    paymentMethod?: string;
    coupon?: string;
    cartPatch?: Partial<CartItem>;
  },
): Promise<string> => {
  const paymentMethod = options?.paymentMethod ?? 'upi';
  const coupon = options?.coupon ?? '';
  const patch = options?.cartPatch ?? {};
  const cart: CartItem = {
    ...BASE_CART,
    ...patch,
    addOns: patch.addOns ?? BASE_CART.addOns,
  };

  act(() => {
    getApi().setCartItem(cart);
  });

  await waitFor(() => {
    expect(getApi().state.cart).not.toBeNull();
  });

  let bookingId: string | null = null;
  act(() => {
    bookingId = getApi().createBooking({
      address: 'addr-home',
      date: '2026-05-03',
      time: '10:30',
      contactPerson: 'Ayaan Khan',
      coupon,
      paymentMethod,
    });
  });

  expect(bookingId).toMatch(/^BK-\d+$/);

  await waitFor(() => {
    const booking = getApi().state.bookings.find((item) => item.id === bookingId);
    expect(booking).toBeDefined();
  });

  return bookingId as string;
};

describe('MVP role guards', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it.each([
    { requiredRole: 'customer' as const, fallbackPath: '/auth/login' },
    { requiredRole: 'provider' as const, fallbackPath: '/provider/auth/login' },
    { requiredRole: 'admin' as const, fallbackPath: '/admin/login' },
  ])('redirects when role does not match: $requiredRole', ({ requiredRole, fallbackPath }) => {
    render(
      <MemoryRouter initialEntries={['/protected']}>
        <Routes>
          <Route
            path="/protected"
            element={
              <RequireRole role={requiredRole} fallbackPath={fallbackPath}>
                <div>Allowed Page</div>
              </RequireRole>
            }
          />
          <Route path="*" element={<div>Fallback Page</div>} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText('Fallback Page')).toBeInTheDocument();
  });

  it.each([
    { activeRole: 'customer' as const, fallbackPath: '/auth/login' },
    { activeRole: 'provider' as const, fallbackPath: '/provider/auth/login' },
    { activeRole: 'admin' as const, fallbackPath: '/admin/login' },
  ])('allows when role matches: $activeRole', ({ activeRole, fallbackPath }) => {
    window.localStorage.setItem(ROLE_KEY, activeRole);

    render(
      <MemoryRouter initialEntries={['/protected']}>
        <Routes>
          <Route
            path="/protected"
            element={
              <RequireRole role={activeRole} fallbackPath={fallbackPath}>
                <div>Allowed Page</div>
              </RequireRole>
            }
          />
          <Route path="*" element={<div>Fallback Page</div>} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText('Allowed Page')).toBeInTheDocument();
  });
});

describe('MVP shared state flows', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('creates booking from cart, applies coupon math, and syncs bookings/workspace/payments', async () => {
    const { getApi } = await renderWithPlatform();

    act(() => {
      getApi().saveCustomerAddress({
        label: 'other',
        fullAddress: 'Nishat, Srinagar',
        landmark: 'Near bridge',
        pincode: '190006',
        latitude: '34.123',
        longitude: '74.855',
      });
    });

    const bookingId = await createRequestedBooking(getApi, {
      coupon: 'WELCOME10',
      cartPatch: { quantity: 2, coupon: 'WELCOME10', notes: 'Need evening slot' },
    });
    const booking = getApi().state.bookings.find((item) => item.id === bookingId);

    expect(booking).toBeDefined();
    expect(booking?.status).toBe('requested');
    expect(booking?.quantity).toBe(2);
    expect(booking?.notes).toBe('Need evening slot');
    expect(booking?.amount).toBe(802);
    expect(booking?.paymentMethod).toBe('upi');
    expect(booking?.paymentStatus).toBe('pending');
    expect(getApi().state.lastBookingId).toBe(bookingId);
    expect(getApi().state.cart).toBeNull();
    expect(getApi().state.workspaces[bookingId]?.files).toContain('fan.jpg');
    expect(getApi().state.payments.some((txn) => txn.bookingId === bookingId)).toBe(true);
    expect(getApi().state.customerAddresses[0]?.fullAddress).toContain('Nishat');
    expect(getApi().state.notifications[0]?.title).toContain('Booking Confirmed');
  });

  it('runs provider lifecycle transitions, payment, review, and dispute resolution rules', async () => {
    const { getApi } = await renderWithPlatform();
    const bookingId = await createRequestedBooking(getApi, { paymentMethod: 'upi' });
    const declineId = await createRequestedBooking(getApi, {
      paymentMethod: 'upi',
      cartPatch: { serviceId: 's3', serviceName: 'Tap Repair', category: 'plumber', unitPrice: 149, addOns: [] },
    });

    act(() => {
      getApi().submitPayment(bookingId, 'upi');
    });
    expect(getApi().state.bookings.find((item) => item.id === bookingId)?.status).toBe('requested');

    act(() => {
      getApi().providerRespondToJob(declineId, { decision: 'decline', eta: '10:45', preVisitNote: 'Cannot take this slot' });
    });
    expect(getApi().state.bookings.find((item) => item.id === declineId)?.status).toBe('matched');

    const declineTxn = getApi().state.payments.find((item) => item.bookingId === declineId);
    expect(declineTxn).toBeDefined();
    act(() => {
      getApi().adminPaymentAction({ transactionId: declineTxn?.id, action: 'refund', notes: 'Manual admin refund' });
    });
    expect(getApi().state.bookings.find((item) => item.id === declineId)?.status).toBe('refunded');
    expect(getApi().state.payments.find((item) => item.bookingId === declineId)?.status).toBe('refunded');

    act(() => {
      getApi().providerRespondToJob(bookingId, { decision: 'accept', eta: '11:00', preVisitNote: 'On my way' });
    });
    expect(getApi().state.bookings.find((item) => item.id === bookingId)?.status).toBe('provider_assigned');

    act(() => {
      getApi().providerRespondToJob(bookingId, { decision: 'decline', eta: '11:15', preVisitNote: 'Cannot take now' });
    });
    expect(getApi().state.bookings.find((item) => item.id === bookingId)?.status).toBe('provider_assigned');

    act(() => {
      getApi().providerUpdateActiveJob(bookingId, { status: 'arrived', materialCost: 0, customerApproval: false });
    });
    expect(getApi().state.bookings.find((item) => item.id === bookingId)?.status).toBe('provider_assigned');

    act(() => {
      getApi().providerUpdateActiveJob(bookingId, { status: 'en_route', materialCost: 0, customerApproval: false });
      getApi().providerUpdateActiveJob(bookingId, { status: 'arrived', materialCost: 0, customerApproval: false });
      getApi().providerUpdateActiveJob(bookingId, { status: 'in_progress', materialCost: 0, customerApproval: false });
      getApi().providerUpdateActiveJob(bookingId, { status: 'awaiting_payment', materialCost: 120, customerApproval: true });
    });

    const awaiting = getApi().state.bookings.find((item) => item.id === bookingId);
    expect(awaiting?.status).toBe('awaiting_payment');
    expect(awaiting?.amount).toBe(593);

    act(() => {
      getApi().submitPayment(bookingId, 'card');
    });
    expect(getApi().state.bookings.find((item) => item.id === bookingId)?.status).toBe('completed');
    expect(getApi().state.bookings.find((item) => item.id === bookingId)?.paymentStatus).toBe('captured');

    act(() => {
      getApi().submitReview(bookingId, { rating: 5, review: 'Great work' });
    });
    expect(getApi().state.bookings.find((item) => item.id === bookingId)?.rating).toBe(5);

    act(() => {
      getApi().raiseDispute(bookingId, 'Issue with final fitment');
    });
    expect(getApi().state.bookings.find((item) => item.id === bookingId)?.status).toBe('disputed');

    act(() => {
      getApi().adminResolveDispute({ bookingId, resolution: 'resolve', notes: 'Discussed and closed' });
    });
    expect(getApi().state.bookings.find((item) => item.id === bookingId)?.status).toBe('completed');

    act(() => {
      getApi().raiseDispute(bookingId, 'Refund requested');
      getApi().adminResolveDispute({ bookingId, resolution: 'refund', notes: 'Approved refund' });
    });

    expect(getApi().state.bookings.find((item) => item.id === bookingId)?.status).toBe('refunded');
    expect(getApi().state.bookings.find((item) => item.id === bookingId)?.paymentStatus).toBe('refunded');
    expect(getApi().state.payments.find((item) => item.bookingId === bookingId)?.status).toBe('refunded');
  });

  it('syncs workspace actions, support tickets, pricing/settings, and survives reload/reset', async () => {
    const { getApi, unmount } = await renderWithPlatform();
    const bookingId = await createRequestedBooking(getApi, { paymentMethod: 'cash' });

    act(() => {
      getApi().addWorkspaceMessage(bookingId, 'customer', 'Please call before arrival');
      getApi().addWorkspaceMessage(bookingId, 'provider', 'Sure, noted');
      getApi().addWorkspaceFile(bookingId, 'before-photo.png');
      getApi().toggleWorkspaceTask(bookingId, 'task-1', true);
      getApi().updateInvoiceNote(bookingId, 'Customer approved extra material');
    });

    expect(getApi().state.workspaces[bookingId]?.messages.some((msg) => msg.text.includes('call before arrival'))).toBe(true);
    expect(getApi().state.workspaces[bookingId]?.files).toContain('before-photo.png');
    expect(getApi().state.workspaces[bookingId]?.tasks.find((task) => task.id === 'task-1')?.done).toBe(true);
    expect(getApi().state.workspaces[bookingId]?.invoiceNote).toContain('approved extra material');

    act(() => {
      getApi().createSupportTicket('public', { issueType: 'other', contactMethod: 'mail@example.com', message: 'General query' });
      getApi().createSupportTicket('customer', { issueType: 'booking', bookingId, contactMethod: '+91 99999 11111', message: 'Need schedule update' });
      getApi().createSupportTicket('provider', { issueType: 'payment', bookingId, contactMethod: '+91 88888 11111', message: 'Settlement query' });
    });
    expect(getApi().state.supportTickets.length).toBe(3);

    act(() => {
      getApi().savePricingRule({ category: 'electrician', basePrice: 450, cityMultiplier: 1.2, surgeEnabled: true, discountRule: 'VIP5' });
      getApi().saveSettings({
        platformFee: 20,
        taxRate: 10,
        cancellationPolicy: 'Updated policy',
        slaTarget: 45,
      });
    });

    const pricing = getApi().state.pricingRules.find((item) => item.category === 'electrician');
    expect(pricing?.basePrice).toBe(450);
    expect(getApi().state.settings.platformFee).toBe(20);
    expect(getApi().state.settings.taxRate).toBe(10);

    const rawState = window.localStorage.getItem(STORAGE_KEY);
    expect(rawState).not.toBeNull();
    expect(rawState).toContain(bookingId);

    unmount();

    const reloaded = await renderWithPlatform();
    expect(reloaded.getApi().state.bookings.some((item) => item.id === bookingId)).toBe(true);
    expect(reloaded.getApi().state.supportTickets.length).toBe(3);

    act(() => {
      window.localStorage.removeItem(STORAGE_KEY);
      window.localStorage.removeItem(ROLE_KEY);
    });

    reloaded.unmount();

    const reset = await renderWithPlatform();
    expect(reset.getApi().state.bookings.some((item) => item.id === bookingId)).toBe(false);
    expect(reset.getApi().state.supportTickets.length).toBe(0);
  });

  it('applies customer reschedule/cancel only when status allows', async () => {
    const { getApi } = await renderWithPlatform();
    const bookingId = await createRequestedBooking(getApi, { paymentMethod: 'upi' });

    act(() => {
      getApi().rescheduleBooking(bookingId, '2026-05-10', '16:00 onward');
    });
    expect(getApi().state.bookings.find((item) => item.id === bookingId)?.date).toBe('2026-05-10');

    act(() => {
      getApi().cancelBooking(bookingId);
    });
    expect(getApi().state.bookings.find((item) => item.id === bookingId)?.status).toBe('cancelled');

    act(() => {
      getApi().rescheduleBooking(bookingId, '2026-05-12', '11:30 onward');
    });
    expect(getApi().state.bookings.find((item) => item.id === bookingId)?.date).toBe('2026-05-10');
  });
});

describe('MVP dashboard and list render validations', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('updates provider/admin summaries and admin booking filters from live state', async () => {
    const { getApi } = await renderWithPlatform(
      <>
        <ProviderEarnings />
        <ProviderPerformance />
        <AdminDashboard />
        <AdminBookings />
      </>,
    );

    const bookingId = await createRequestedBooking(getApi, { paymentMethod: 'cash' });
    act(() => {
      getApi().providerRespondToJob(bookingId, { decision: 'accept', eta: '09:15', preVisitNote: 'Taking this job' });
      getApi().providerUpdateActiveJob(bookingId, { status: 'en_route', materialCost: 0, customerApproval: false });
      getApi().providerUpdateActiveJob(bookingId, { status: 'arrived', materialCost: 0, customerApproval: false });
      getApi().providerUpdateActiveJob(bookingId, { status: 'in_progress', materialCost: 0, customerApproval: false });
      getApi().providerUpdateActiveJob(bookingId, { status: 'completed', materialCost: 0, customerApproval: false });
      getApi().raiseDispute('BK-1002', 'Post-completion follow-up');
    });

    await waitFor(() => {
      expect(screen.getByText(/Net Payout/i)).toBeInTheDocument();
      expect(screen.getAllByText(/Disputes/i).length).toBeGreaterThan(0);
      expect(screen.getByText(/Bookings Operations/i)).toBeInTheDocument();
    });

    const statusSelect = screen.getByLabelText(/Status/i);
    const categorySelect = screen.getByLabelText(/Category/i);
    fireEvent.change(statusSelect, { target: { value: 'disputed' } });
    fireEvent.change(categorySelect, { target: { value: 'plumber' } });
    fireEvent.click(screen.getByRole('button', { name: /Apply Filters/i }));

    await waitFor(() => {
      expect(screen.getByText(/BK-1002 - Pipe Leakage Fix/i)).toBeInTheDocument();
    });
  });

  it('shows review form only for completed bookings', async () => {
    await renderWithPlatform(
      <MemoryRouter initialEntries={['/customer/review/BK-1001']}>
        <Routes>
          <Route path="/customer/review/:bookingId" element={<CustomerReview />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText(/Review is available only after the booking is completed/i)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Submit Review/i })).not.toBeInTheDocument();
  });

  it('lists disputed bookings in admin disputes queue', async () => {
    await renderWithPlatform(<AdminDisputes />);
    expect(screen.getByText(/BK-1003/i)).toBeInTheDocument();
  });

  it('shows booking-detail CTA gating for payment/review/dispute based on status', async () => {
    await renderWithPlatform(
      <MemoryRouter initialEntries={['/customer/bookings/BK-1001']}>
        <Routes>
          <Route path="/customer/bookings/:id" element={<CustomerBookingDetail />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText(/Payment Unavailable/i)).toBeInTheDocument();
    expect(screen.getByText(/Review After Completion/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Mark As Disputed/i })).toBeDisabled();
  });
});
