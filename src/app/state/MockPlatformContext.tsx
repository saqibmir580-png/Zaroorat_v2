import React from 'react';
import { MOCK_BOOKINGS } from '../../constants/booking';
import {
  canAdminResolveDispute,
  canCustomerCancel,
  canCustomerDispute,
  canCustomerPay,
  canCustomerReschedule,
  canCustomerReview,
  canProviderRespond,
  getProviderAllowedStatusUpdates,
} from '../../constants/bookingFlow';
import { MOCK_CATEGORIES, MVP_CITY } from '../../constants/mockData';
import { FormValues } from '../../types/forms';
import {
  CartAddon,
  CartItem,
  NotificationItem,
  PaymentTransaction,
  PlatformBooking,
  PlatformSettings,
  PlatformState,
  PricingRule,
  WorkspaceData,
  WorkspaceTask,
} from '../../types/platform';

interface CreateBookingInput {
  address: string;
  date: string;
  time: string;
  contactPerson: string;
  coupon: string;
  paymentMethod: string;
}

interface MockPlatformContextValue {
  state: PlatformState;
  setCartItem: (cart: CartItem) => void;
  updateCart: (patch: Partial<CartItem>) => void;
  clearCart: () => void;
  createBooking: (input: CreateBookingInput) => string | null;
  rescheduleBooking: (bookingId: string, date: string, timeSlot: string) => void;
  cancelBooking: (bookingId: string) => void;
  addWorkspaceMessage: (bookingId: string, sender: 'customer' | 'provider' | 'admin', text: string) => void;
  addWorkspaceFile: (bookingId: string, fileName: string) => void;
  toggleWorkspaceTask: (bookingId: string, taskId: string, done: boolean) => void;
  updateInvoiceNote: (bookingId: string, note: string) => void;
  providerRespondToJob: (bookingId: string, values: FormValues) => void;
  providerUpdateActiveJob: (bookingId: string, values: FormValues) => void;
  submitPayment: (bookingId: string, method: string) => void;
  submitReview: (bookingId: string, values: FormValues) => void;
  raiseDispute: (bookingId: string, reason: string) => void;
  adminResolveDispute: (values: FormValues) => void;
  adminPaymentAction: (values: FormValues) => void;
  savePricingRule: (values: FormValues) => void;
  saveSettings: (values: FormValues) => void;
  saveCustomerProfile: (values: FormValues) => void;
  saveCustomerAddress: (values: FormValues) => void;
  saveProviderProfile: (values: FormValues) => void;
  createSupportTicket: (role: 'customer' | 'provider' | 'public', values: FormValues) => void;
}

const STORAGE_KEY = 'serviceos_mvp_state_v2';

const defaultTasks = (): WorkspaceTask[] => [
  { id: 'task-1', label: 'Pre-service inspection shared', done: false },
  { id: 'task-2', label: 'Customer approved estimate', done: false },
  { id: 'task-3', label: 'Post-service cleanup completed', done: false },
];

const toNowLabel = (): string => {
  return new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
};

const ensureWorkspace = (bookingId: string, previous?: WorkspaceData): WorkspaceData => {
  if (previous) {
    return previous;
  }
  return {
    bookingId,
    messages: [
      {
        id: `msg-${bookingId}-1`,
        sender: 'system',
        text: `Workspace started for ${bookingId}.`,
        timestamp: new Date().toISOString(),
      },
    ],
    files: [],
    tasks: defaultTasks(),
    invoiceNote: '',
  };
};

const toInitialBookings = (): PlatformBooking[] => {
  return MOCK_BOOKINGS.map((booking) => ({
    ...booking,
    quantity: 1,
    addOns: [],
    notes: '',
    mediaName: '',
    paymentMethod: 'upi',
    paymentStatus: booking.status === 'completed' ? 'captured' : booking.status === 'refunded' ? 'refunded' : 'pending',
    contactPerson: booking.customerName,
    createdAt: new Date().toISOString(),
  }));
};

const toInitialPayments = (bookings: PlatformBooking[]): PaymentTransaction[] => {
  return bookings.map((booking, index) => ({
    id: `TXN-${77000 + index + 1}`,
    bookingId: booking.id,
    method: booking.paymentMethod,
    amount: booking.amount,
    status: booking.paymentStatus === 'captured' ? 'captured' : booking.paymentStatus === 'refunded' ? 'refunded' : 'pending',
    createdAt: booking.createdAt,
  }));
};

const defaultSettings: PlatformSettings = {
  platformFee: 15,
  taxRate: 18,
  cancellationPolicy: 'No fee till provider is assigned. Post-assignment cancellation may incur charges.',
  slaTarget: 30,
};

const defaultPricingRules: PricingRule[] = MOCK_CATEGORIES.map((category) => ({
  category: category.slug,
  basePrice: category.services[0]?.price ?? 199,
  cityMultiplier: 1,
  surgeEnabled: false,
  discountRule: '',
}));

const buildInitialState = (): PlatformState => {
  const bookings = toInitialBookings();
  const workspaces = bookings.reduce<Record<string, WorkspaceData>>((acc, booking) => {
    acc[booking.id] = ensureWorkspace(booking.id);
    return acc;
  }, {});

  return {
    cart: null,
    bookings,
    workspaces,
    payments: toInitialPayments(bookings),
    notifications: [
      {
        id: 'n-initial-1',
        title: 'Welcome to ServiceOS',
        message: 'Use demo flows to simulate full booking lifecycle without backend.',
        time: toNowLabel(),
      },
    ],
    supportTickets: [],
    pricingRules: defaultPricingRules,
    settings: defaultSettings,
    customerProfile: {
      name: 'Ayaan Khan',
      email: 'ayaan@example.com',
      phone: '+91 98765 43210',
      language: 'en',
    },
    customerAddresses: [
      {
        id: 'addr-home',
        label: 'home',
        fullAddress: 'Rajbagh, Srinagar',
        landmark: 'Near Main Road',
        pincode: '190008',
        latitude: '34.0837',
        longitude: '74.7973',
      },
      {
        id: 'addr-office',
        label: 'work',
        fullAddress: 'Lal Chowk, Srinagar',
        landmark: 'Clock Tower',
        pincode: '190001',
        latitude: '34.0743',
        longitude: '74.8071',
      },
    ],
    providerProfile: {
      displayName: 'Demo Provider',
      phone: '+91 90000 00000',
      email: 'provider@example.com',
      city: MVP_CITY,
    },
    lastBookingId: null,
  };
};

const parseStoredState = (): PlatformState | null => {
  if (typeof window === 'undefined') {
    return null;
  }
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return null;
  }
  try {
    const parsed = JSON.parse(raw) as Partial<PlatformState>;
    const fallback = buildInitialState();
    const bookings = parsed.bookings?.length ? parsed.bookings : fallback.bookings;
    const mergedWorkspaces = {
      ...fallback.workspaces,
      ...(parsed.workspaces ?? {}),
    };
    for (const booking of bookings) {
      mergedWorkspaces[booking.id] = ensureWorkspace(booking.id, mergedWorkspaces[booking.id]);
    }
    return {
      ...fallback,
      ...parsed,
      settings: {
        ...fallback.settings,
        ...(parsed.settings ?? {}),
      },
      customerProfile: {
        ...fallback.customerProfile,
        ...(parsed.customerProfile ?? {}),
      },
      providerProfile: {
        ...fallback.providerProfile,
        ...(parsed.providerProfile ?? {}),
      },
      customerAddresses: parsed.customerAddresses?.length ? parsed.customerAddresses : fallback.customerAddresses,
      pricingRules: parsed.pricingRules?.length ? parsed.pricingRules : fallback.pricingRules,
      bookings,
      payments: parsed.payments?.length ? parsed.payments : fallback.payments,
      notifications: parsed.notifications?.length ? parsed.notifications : fallback.notifications,
      supportTickets: parsed.supportTickets?.length ? parsed.supportTickets : fallback.supportTickets,
      workspaces: mergedWorkspaces,
    };
  } catch {
    return null;
  }
};

const generateBookingId = (bookings: PlatformBooking[]): string => {
  const max = bookings.reduce((acc, booking) => {
    const parsed = Number(booking.id.replace('BK-', ''));
    if (Number.isNaN(parsed)) {
      return acc;
    }
    return Math.max(acc, parsed);
  }, 1000);
  return `BK-${max + 1}`;
};

const getServiceById = (serviceId: string) => {
  for (const category of MOCK_CATEGORIES) {
    const service = category.services.find((item) => item.id === serviceId);
    if (service) {
      return { category, service };
    }
  }
  return null;
};

const makeNotification = (title: string, message: string): NotificationItem => ({
  id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  title,
  message,
  time: toNowLabel(),
});

const MockPlatformContext = React.createContext<MockPlatformContextValue | null>(null);

export const MockPlatformProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = React.useState<PlatformState>(() => parseStoredState() ?? buildInitialState());

  React.useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const setCartItem = React.useCallback((cart: CartItem) => {
    setState((prev) => ({ ...prev, cart }));
  }, []);

  const updateCart = React.useCallback((patch: Partial<CartItem>) => {
    setState((prev) => {
      if (!prev.cart) {
        return prev;
      }
      return {
        ...prev,
        cart: {
          ...prev.cart,
          ...patch,
        },
      };
    });
  }, []);

  const clearCart = React.useCallback(() => {
    setState((prev) => ({ ...prev, cart: null }));
  }, []);

  const createBooking = React.useCallback((input: CreateBookingInput) => {
    if (!state.cart) {
      return null;
    }
    const bookingId = generateBookingId(state.bookings);

    setState((prev) => {
      if (!prev.cart) {
        return prev;
      }

      const addOnTotal = prev.cart.addOns.reduce((sum, addon) => sum + addon.price, 0);
      const subtotal = prev.cart.unitPrice * prev.cart.quantity + addOnTotal;
      const discount = input.coupon.trim().toUpperCase() === 'WELCOME10' ? Math.round(subtotal * 0.1) : 0;
      const fee = Math.round(subtotal * (prev.settings.platformFee / 100));
      const taxedBase = subtotal + fee - discount;
      const tax = Math.round(taxedBase * (prev.settings.taxRate / 100));
      const totalAmount = taxedBase + tax;

      const booking: PlatformBooking = {
        id: bookingId,
        serviceName: prev.cart.serviceName,
        category: prev.cart.category,
        customerName: prev.customerProfile.name || 'Customer',
        providerName: 'Assignment pending',
        status: 'requested',
        date: input.date || new Date().toISOString().slice(0, 10),
        timeSlot: input.time || '10:00',
        amount: totalAmount,
        quantity: prev.cart.quantity,
        addOns: prev.cart.addOns,
        notes: prev.cart.notes,
        mediaName: prev.cart.mediaName,
        paymentMethod: input.paymentMethod || 'upi',
        paymentStatus: input.paymentMethod === 'cash' ? 'none' : 'pending',
        contactPerson: input.contactPerson || prev.customerProfile.name,
        createdAt: new Date().toISOString(),
      };

      const workspace: WorkspaceData = {
        bookingId,
        messages: [
          {
            id: `msg-${bookingId}-1`,
            sender: 'system',
            text: `Booking ${bookingId} created. Provider assignment in progress.`,
            timestamp: new Date().toISOString(),
          },
        ],
        files: prev.cart.mediaName ? [prev.cart.mediaName] : [],
        tasks: defaultTasks(),
        invoiceNote: '',
      };

      const transaction: PaymentTransaction = {
        id: `TXN-${77000 + prev.payments.length + 1}`,
        bookingId,
        method: booking.paymentMethod,
        amount: booking.amount,
        status: booking.paymentStatus === 'none' ? 'pending' : booking.paymentStatus,
        createdAt: booking.createdAt,
      };

      return {
        ...prev,
        cart: null,
        lastBookingId: bookingId,
        bookings: [booking, ...prev.bookings],
        workspaces: {
          ...prev.workspaces,
          [bookingId]: workspace,
        },
        payments: [transaction, ...prev.payments],
        notifications: [
          makeNotification('Booking Confirmed', `${bookingId} created successfully.`),
          ...prev.notifications,
        ],
      };
    });

    return bookingId;
  }, [state.bookings, state.cart]);

  const rescheduleBooking = React.useCallback((bookingId: string, date: string, timeSlot: string) => {
    setState((prev) => ({
      ...prev,
      bookings: prev.bookings.map((booking) =>
        booking.id === bookingId && canCustomerReschedule(booking.status)
          ? { ...booking, date, timeSlot }
          : booking,
      ),
      notifications: [makeNotification('Booking Rescheduled', `${bookingId} moved to ${date} ${timeSlot}`), ...prev.notifications],
    }));
  }, []);

  const cancelBooking = React.useCallback((bookingId: string) => {
    setState((prev) => ({
      ...prev,
      bookings: prev.bookings.map((booking) =>
        booking.id === bookingId && canCustomerCancel(booking.status) ? { ...booking, status: 'cancelled' } : booking,
      ),
      notifications: [makeNotification('Booking Cancelled', `${bookingId} has been cancelled.`), ...prev.notifications],
    }));
  }, []);

  const addWorkspaceMessage = React.useCallback((bookingId: string, sender: 'customer' | 'provider' | 'admin', text: string) => {
    if (!text.trim()) {
      return;
    }
    setState((prev) => {
      const existing = ensureWorkspace(bookingId, prev.workspaces[bookingId]);
      return {
        ...prev,
        workspaces: {
          ...prev.workspaces,
          [bookingId]: {
            ...existing,
            messages: [
              ...existing.messages,
              {
                id: `msg-${Date.now()}`,
                sender,
                text: text.trim(),
                timestamp: new Date().toISOString(),
              },
            ],
          },
        },
      };
    });
  }, []);

  const addWorkspaceFile = React.useCallback((bookingId: string, fileName: string) => {
    if (!fileName) {
      return;
    }
    setState((prev) => {
      const existing = ensureWorkspace(bookingId, prev.workspaces[bookingId]);
      return {
        ...prev,
        workspaces: {
          ...prev.workspaces,
          [bookingId]: {
            ...existing,
            files: [...existing.files, fileName],
          },
        },
      };
    });
  }, []);

  const toggleWorkspaceTask = React.useCallback((bookingId: string, taskId: string, done: boolean) => {
    setState((prev) => {
      const existing = ensureWorkspace(bookingId, prev.workspaces[bookingId]);
      return {
        ...prev,
        workspaces: {
          ...prev.workspaces,
          [bookingId]: {
            ...existing,
            tasks: existing.tasks.map((task) => (task.id === taskId ? { ...task, done } : task)),
          },
        },
      };
    });
  }, []);

  const updateInvoiceNote = React.useCallback((bookingId: string, note: string) => {
    setState((prev) => {
      const existing = ensureWorkspace(bookingId, prev.workspaces[bookingId]);
      return {
        ...prev,
        workspaces: {
          ...prev.workspaces,
          [bookingId]: {
            ...existing,
            invoiceNote: note,
          },
        },
      };
    });
  }, []);

  const providerRespondToJob = React.useCallback((bookingId: string, values: FormValues) => {
    const decision = String(values.decision || '');
    const eta = String(values.eta || '');
    const note = String(values.preVisitNote || '');
    if (!['accept', 'decline'].includes(decision)) {
      return;
    }

    setState((prev) => {
      const providerName = prev.providerProfile.displayName || 'Assigned Provider';
      const updatedBookings = prev.bookings.map((booking) => {
        if (booking.id !== bookingId) {
          return booking;
        }
        if (!canProviderRespond(booking.status)) {
          return booking;
        }
        if (decision === 'decline') {
          return {
            ...booking,
            status: 'matched',
            providerName: 'Re-assigning provider',
          };
        }
        return {
          ...booking,
          status: 'provider_assigned',
          providerName,
          timeSlot: eta ? `${eta} onward` : booking.timeSlot,
        };
      });

      const existingWorkspace = ensureWorkspace(bookingId, prev.workspaces[bookingId]);
      const updateMessage =
        decision === 'decline'
          ? `Provider declined booking ${bookingId}. Re-assignment started.`
          : `Provider accepted booking ${bookingId}. ${note ? `Note: ${note}` : ''}`;

      return {
        ...prev,
        bookings: updatedBookings,
        workspaces: {
          ...prev.workspaces,
          [bookingId]: {
            ...existingWorkspace,
            messages: [
              ...existingWorkspace.messages,
              {
                id: `msg-${Date.now()}`,
                sender: 'provider',
                text: updateMessage.trim(),
                timestamp: new Date().toISOString(),
              },
            ],
          },
        },
        notifications: [
          makeNotification('Provider Update', `${bookingId}: ${decision === 'decline' ? 'Declined' : 'Accepted'}`),
          ...prev.notifications,
        ],
      };
    });
  }, []);

  const providerUpdateActiveJob = React.useCallback((bookingId: string, values: FormValues) => {
    const status = String(values.status || 'in_progress');
    const materialCost = Number(values.materialCost || 0);
    const customerApproval = Boolean(values.customerApproval);

    setState((prev) => {
      const updatedBookings = prev.bookings.map((booking) => {
        if (booking.id !== bookingId) {
          return booking;
        }
        const allowed = getProviderAllowedStatusUpdates(booking.status, booking.paymentMethod, booking.paymentStatus);
        if (!allowed.includes(status as PlatformBooking['status'])) {
          return booking;
        }
        const nextAmount = customerApproval ? booking.amount + Math.max(0, materialCost) : booking.amount;
        const normalizedStatus = status as PlatformBooking['status'];
        const paymentStatus = normalizedStatus === 'completed' ? 'captured' : booking.paymentStatus;
        return {
          ...booking,
          status: normalizedStatus,
          amount: nextAmount,
          paymentStatus,
        };
      });

      const updatedPayments = prev.payments.map((payment) => {
        if (payment.bookingId !== bookingId) {
          return payment;
        }
        const booking = updatedBookings.find((item) => item.id === bookingId);
        if (!booking) {
          return payment;
        }
        return {
          ...payment,
          amount: booking.amount,
          status: booking.paymentStatus === 'captured' ? 'captured' : payment.status,
        };
      });

      return {
        ...prev,
        bookings: updatedBookings,
        payments: updatedPayments,
        notifications: [makeNotification('Job Status Updated', `${bookingId}: ${status}`), ...prev.notifications],
      };
    });
  }, []);

  const submitPayment = React.useCallback((bookingId: string, method: string) => {
    setState((prev) => {
      const current = prev.bookings.find((booking) => booking.id === bookingId);
      if (!current || !canCustomerPay(current.status, current.paymentMethod, current.paymentStatus)) {
        return prev;
      }
      const updatedBookings = prev.bookings.map((booking) =>
        booking.id === bookingId ? { ...booking, status: 'completed', paymentMethod: method, paymentStatus: 'captured' } : booking,
      );

      const hasTxn = prev.payments.some((payment) => payment.bookingId === bookingId);
      const updatedPayments = hasTxn
        ? prev.payments.map((payment) =>
            payment.bookingId === bookingId
              ? {
                  ...payment,
                  method,
                  status: 'captured',
                }
              : payment,
          )
        : [
            {
              id: `TXN-${77000 + prev.payments.length + 1}`,
              bookingId,
              method,
              amount: updatedBookings.find((booking) => booking.id === bookingId)?.amount ?? 0,
              status: 'captured',
              createdAt: new Date().toISOString(),
            },
            ...prev.payments,
          ];

      return {
        ...prev,
        bookings: updatedBookings,
        payments: updatedPayments,
        notifications: [makeNotification('Payment Successful', `${bookingId} paid via ${method.toUpperCase()}.`), ...prev.notifications],
      };
    });
  }, []);

  const submitReview = React.useCallback((bookingId: string, values: FormValues) => {
    const rating = Number(values.rating || 0);
    const reviewText = String(values.review || '');

    setState((prev) => {
      const current = prev.bookings.find((booking) => booking.id === bookingId);
      if (!current || !canCustomerReview(current.status)) {
        return prev;
      }
      return {
        ...prev,
        bookings: prev.bookings.map((booking) =>
          booking.id === bookingId
            ? {
                ...booking,
                rating,
                reviewText,
              }
            : booking,
        ),
        notifications: [makeNotification('Review Submitted', `${bookingId} received a ${rating}-star review.`), ...prev.notifications],
      };
    });
  }, []);

  const raiseDispute = React.useCallback((bookingId: string, reason: string) => {
    setState((prev) => {
      const current = prev.bookings.find((booking) => booking.id === bookingId);
      if (!current || !canCustomerDispute(current.status)) {
        return prev;
      }
      return {
        ...prev,
        bookings: prev.bookings.map((booking) => (booking.id === bookingId ? { ...booking, status: 'disputed', reviewText: reason } : booking)),
        notifications: [makeNotification('Dispute Raised', `${bookingId} marked as disputed.`), ...prev.notifications],
      };
    });
  }, []);

  const adminResolveDispute = React.useCallback((values: FormValues) => {
    const bookingId = String(values.bookingId || '');
    const resolution = String(values.resolution || 'resolve');

    setState((prev) => {
      const current = prev.bookings.find((booking) => booking.id === bookingId);
      if (!current || !canAdminResolveDispute(current.status)) {
        return prev;
      }
      const updatedBookings = prev.bookings.map((booking) => {
        if (booking.id !== bookingId) {
          return booking;
        }
        if (resolution === 'refund' || resolution === 'partial_refund') {
          return { ...booking, status: 'refunded', paymentStatus: 'refunded' };
        }
        if (resolution === 'resolve') {
          return { ...booking, status: 'completed' };
        }
        return { ...booking, status: 'disputed' };
      });

      const updatedPayments = prev.payments.map((payment) =>
        payment.bookingId === bookingId
          ? {
              ...payment,
              status: resolution === 'refund' || resolution === 'partial_refund' ? 'refunded' : payment.status,
            }
          : payment,
      );

      return {
        ...prev,
        bookings: updatedBookings,
        payments: updatedPayments,
        notifications: [makeNotification('Dispute Action', `${bookingId}: ${resolution}`), ...prev.notifications],
      };
    });
  }, []);

  const adminPaymentAction = React.useCallback((values: FormValues) => {
    const transactionId = String(values.transactionId || '');
    const action = String(values.action || 'view');

    if (!transactionId) {
      return;
    }

    setState((prev) => {
      const targetPayment = prev.payments.find((payment) => payment.id === transactionId);
      if (!targetPayment) {
        return prev;
      }

      const updatedPayments = prev.payments.map((payment) =>
        payment.id === transactionId
          ? {
              ...payment,
              status: action === 'refund' ? 'refunded' : payment.status,
            }
          : payment,
      );

      const updatedBookings = prev.bookings.map((booking) =>
        booking.id === targetPayment.bookingId && action === 'refund'
          ? {
              ...booking,
              status: 'refunded',
              paymentStatus: 'refunded',
            }
          : booking,
      );

      return {
        ...prev,
        payments: updatedPayments,
        bookings: updatedBookings,
        notifications: [makeNotification('Payment Action', `${transactionId}: ${action}`), ...prev.notifications],
      };
    });
  }, []);

  const savePricingRule = React.useCallback((values: FormValues) => {
    const category = String(values.category || '');
    const basePrice = Number(values.basePrice || 0);
    const cityMultiplier = Number(values.cityMultiplier || 1);
    const surgeEnabled = Boolean(values.surgeEnabled);
    const discountRule = String(values.discountRule || '');

    if (!category) {
      return;
    }

    setState((prev) => {
      const exists = prev.pricingRules.some((rule) => rule.category === category);
      const nextRules = exists
        ? prev.pricingRules.map((rule) =>
            rule.category === category ? { ...rule, basePrice, cityMultiplier, surgeEnabled, discountRule } : rule,
          )
        : [...prev.pricingRules, { category, basePrice, cityMultiplier, surgeEnabled, discountRule }];
      return {
        ...prev,
        pricingRules: nextRules,
        notifications: [makeNotification('Pricing Updated', `Rule saved for ${category}.`), ...prev.notifications],
      };
    });
  }, []);

  const saveSettings = React.useCallback((values: FormValues) => {
    setState((prev) => ({
      ...prev,
      settings: {
        platformFee: Number(values.platformFee || prev.settings.platformFee),
        taxRate: Number(values.taxRate || prev.settings.taxRate),
        cancellationPolicy: String(values.cancellationPolicy || prev.settings.cancellationPolicy),
        slaTarget: Number(values.slaTarget || prev.settings.slaTarget),
      },
      notifications: [makeNotification('Settings Saved', 'Platform settings updated for MVP simulation.'), ...prev.notifications],
    }));
  }, []);

  const saveCustomerProfile = React.useCallback((values: FormValues) => {
    setState((prev) => ({
      ...prev,
      customerProfile: {
        name: String(values.name || prev.customerProfile.name),
        email: String(values.email || prev.customerProfile.email),
        phone: String(values.phone || prev.customerProfile.phone),
        language: String(values.language || prev.customerProfile.language),
      },
    }));
  }, []);

  const saveCustomerAddress = React.useCallback((values: FormValues) => {
    const id = `addr-${Date.now()}`;
    setState((prev) => ({
      ...prev,
      customerAddresses: [
        {
          id,
          label: String(values.label || 'other'),
          fullAddress: String(values.fullAddress || ''),
          landmark: String(values.landmark || ''),
          pincode: String(values.pincode || ''),
          latitude: String(values.latitude || ''),
          longitude: String(values.longitude || ''),
        },
        ...prev.customerAddresses,
      ],
    }));
  }, []);

  const saveProviderProfile = React.useCallback((values: FormValues) => {
    setState((prev) => ({
      ...prev,
      providerProfile: {
        displayName: String(values.displayName || prev.providerProfile.displayName),
        phone: String(values.phone || prev.providerProfile.phone),
        email: String(values.email || prev.providerProfile.email),
        city: String(values.city || prev.providerProfile.city),
      },
    }));
  }, []);

  const createSupportTicket = React.useCallback((role: 'customer' | 'provider' | 'public', values: FormValues) => {
    const issueType = String(values.issueType || 'other');
    const bookingId = String(values.bookingId || '');
    const contactMethod = String(values.contactMethod || '');
    const message = String(values.message || '');
    setState((prev) => ({
      ...prev,
      supportTickets: [
        {
          id: `TKT-${Date.now()}`,
          role,
          issueType,
          bookingId,
          contactMethod,
          message,
          createdAt: new Date().toISOString(),
        },
        ...prev.supportTickets,
      ],
      notifications: [makeNotification('Support Ticket Created', `${role.toUpperCase()} ticket logged for ${bookingId || 'general query'}.`), ...prev.notifications],
    }));
  }, []);

  const value = React.useMemo<MockPlatformContextValue>(
    () => ({
      state,
      setCartItem,
      updateCart,
      clearCart,
      createBooking,
      rescheduleBooking,
      cancelBooking,
      addWorkspaceMessage,
      addWorkspaceFile,
      toggleWorkspaceTask,
      updateInvoiceNote,
      providerRespondToJob,
      providerUpdateActiveJob,
      submitPayment,
      submitReview,
      raiseDispute,
      adminResolveDispute,
      adminPaymentAction,
      savePricingRule,
      saveSettings,
      saveCustomerProfile,
      saveCustomerAddress,
      saveProviderProfile,
      createSupportTicket,
    }),
    [
      state,
      setCartItem,
      updateCart,
      clearCart,
      createBooking,
      rescheduleBooking,
      cancelBooking,
      addWorkspaceMessage,
      addWorkspaceFile,
      toggleWorkspaceTask,
      updateInvoiceNote,
      providerRespondToJob,
      providerUpdateActiveJob,
      submitPayment,
      submitReview,
      raiseDispute,
      adminResolveDispute,
      adminPaymentAction,
      savePricingRule,
      saveSettings,
      saveCustomerProfile,
      saveCustomerAddress,
      saveProviderProfile,
      createSupportTicket,
    ],
  );

  return <MockPlatformContext.Provider value={value}>{children}</MockPlatformContext.Provider>;
};

export const useMockPlatform = (): MockPlatformContextValue => {
  const context = React.useContext(MockPlatformContext);
  if (!context) {
    throw new Error('useMockPlatform must be used within MockPlatformProvider');
  }
  return context;
};

export const useServiceMeta = (serviceId: string) => {
  const details = getServiceById(serviceId);
  if (!details) {
    return null;
  }
  return {
    categorySlug: details.category.slug,
    categoryName: details.category.name,
    service: details.service,
  };
};

export const toCartAddons = (raw: Array<{ id: string; label: string; price: number }>): CartAddon[] => {
  return raw.map((item) => ({
    id: item.id,
    label: item.label,
    price: item.price,
  }));
};
