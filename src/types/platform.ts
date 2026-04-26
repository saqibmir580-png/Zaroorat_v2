import { BookingStatus } from '../constants/booking';

export interface CartAddon {
  id: string;
  label: string;
  price: number;
}

export interface CartItem {
  serviceId: string;
  serviceName: string;
  category: string;
  unitPrice: number;
  duration: string;
  quantity: number;
  addOns: CartAddon[];
  notes: string;
  mediaName: string;
  coupon: string;
}

export interface PlatformBooking {
  id: string;
  serviceName: string;
  category: string;
  customerName: string;
  providerName: string;
  status: BookingStatus;
  date: string;
  timeSlot: string;
  amount: number;
  quantity: number;
  addOns: CartAddon[];
  notes: string;
  mediaName: string;
  paymentMethod: string;
  paymentStatus: 'pending' | 'captured' | 'refunded' | 'none';
  contactPerson: string;
  createdAt: string;
  rating?: number;
  reviewText?: string;
}

export interface WorkspaceMessage {
  id: string;
  sender: 'customer' | 'provider' | 'admin' | 'system';
  text: string;
  timestamp: string;
}

export interface WorkspaceTask {
  id: string;
  label: string;
  done: boolean;
}

export interface WorkspaceData {
  bookingId: string;
  messages: WorkspaceMessage[];
  files: string[];
  tasks: WorkspaceTask[];
  invoiceNote: string;
}

export interface PaymentTransaction {
  id: string;
  bookingId: string;
  method: string;
  amount: number;
  status: 'pending' | 'captured' | 'refunded';
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
}

export interface PricingRule {
  category: string;
  basePrice: number;
  cityMultiplier: number;
  surgeEnabled: boolean;
  discountRule: string;
}

export interface PlatformSettings {
  platformFee: number;
  taxRate: number;
  cancellationPolicy: string;
  slaTarget: number;
}

export interface PlatformState {
  cart: CartItem | null;
  bookings: PlatformBooking[];
  workspaces: Record<string, WorkspaceData>;
  payments: PaymentTransaction[];
  notifications: NotificationItem[];
  supportTickets: Array<{
    id: string;
    role: 'customer' | 'provider' | 'public';
    issueType: string;
    bookingId: string;
    contactMethod: string;
    message: string;
    createdAt: string;
  }>;
  pricingRules: PricingRule[];
  settings: PlatformSettings;
  customerProfile: {
    name: string;
    email: string;
    phone: string;
    language: string;
  };
  customerAddresses: Array<{
    id: string;
    label: string;
    fullAddress: string;
    landmark: string;
    pincode: string;
    latitude: string;
    longitude: string;
  }>;
  providerProfile: {
    displayName: string;
    phone: string;
    email: string;
    city: string;
  };
  lastBookingId: string | null;
}
