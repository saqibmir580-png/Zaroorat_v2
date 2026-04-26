export const BOOKING_STATUSES = [
  'requested',
  'matched',
  'provider_assigned',
  'en_route',
  'arrived',
  'in_progress',
  'awaiting_payment',
  'completed',
  'cancelled',
  'disputed',
  'refunded',
] as const;

export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export interface BookingRecord {
  id: string;
  serviceName: string;
  category: string;
  customerName: string;
  providerName: string;
  status: BookingStatus;
  date: string;
  timeSlot: string;
  amount: number;
}

export const MOCK_BOOKINGS: BookingRecord[] = [
  {
    id: 'BK-1001',
    serviceName: 'AC Deep Clean',
    category: 'ac-service',
    customerName: 'Ayaan Khan',
    providerName: 'Irfan HVAC',
    status: 'provider_assigned',
    date: '2026-04-27',
    timeSlot: '10:00 AM - 11:30 AM',
    amount: 799,
  },
  {
    id: 'BK-1002',
    serviceName: 'Pipe Leakage Fix',
    category: 'plumber',
    customerName: 'Sara Ali',
    providerName: 'Faisal Plumbing',
    status: 'completed',
    date: '2026-04-24',
    timeSlot: '4:00 PM - 5:00 PM',
    amount: 399,
  },
  {
    id: 'BK-1003',
    serviceName: 'Switchboard Installation',
    category: 'electrician',
    customerName: 'Adil Bashir',
    providerName: 'Aamir Electric',
    status: 'disputed',
    date: '2026-04-23',
    timeSlot: '2:00 PM - 3:00 PM',
    amount: 199,
  },
];

export const STATUS_ORDER: BookingStatus[] = [
  'requested',
  'matched',
  'provider_assigned',
  'en_route',
  'arrived',
  'in_progress',
  'awaiting_payment',
  'completed',
];
