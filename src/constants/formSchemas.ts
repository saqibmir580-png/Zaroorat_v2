import { FormFieldSchema } from '../types/forms';
import { MVP_CITY, MVP_CITY_OPTIONS, MVP_CATEGORY_OPTIONS } from './mockData';

export const JOIN_PROVIDER_FORM_SCHEMA: FormFieldSchema[] = [
  { name: 'fullName', label: 'Full Name', type: 'text', placeholder: 'Enter full name', required: true },
  { name: 'phone', label: 'Phone Number', type: 'tel', placeholder: '10-digit mobile number', required: true },
  { name: 'email', label: 'Email Address', type: 'email', placeholder: 'you@company.com', required: true },
  {
    name: 'city',
    label: 'City',
    type: 'select',
    required: true,
    options: MVP_CITY_OPTIONS,
    defaultValue: MVP_CITY,
  },
  {
    name: 'primarySkill',
    label: 'Primary Skill Category',
    type: 'select',
    required: true,
    options: MVP_CATEGORY_OPTIONS,
  },
  {
    name: 'experienceYears',
    label: 'Years of Experience',
    type: 'number',
    min: 0,
    max: 40,
    placeholder: 'e.g. 3',
    required: true,
  },
  {
    name: 'consent',
    label: 'I consent to background verification and agree to partner terms.',
    type: 'checkbox',
    required: true,
  },
];

export const BUSINESS_LEAD_FORM_SCHEMA: FormFieldSchema[] = [
  { name: 'name', label: 'Contact Person', type: 'text', placeholder: 'Your name', required: true },
  { name: 'companyName', label: 'Company Name', type: 'text', placeholder: 'Company legal name', required: true },
  { name: 'workEmail', label: 'Work Email', type: 'email', placeholder: 'name@company.com', required: true },
  { name: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+91...', required: true },
  {
    name: 'city',
    label: 'City',
    type: 'select',
    required: true,
    options: MVP_CITY_OPTIONS,
    defaultValue: MVP_CITY,
  },
  {
    name: 'locations',
    label: 'Number Of Locations',
    type: 'number',
    min: 1,
    placeholder: 'e.g. 5',
    required: true,
  },
  {
    name: 'requirements',
    label: 'Requirement Details',
    type: 'textarea',
    placeholder: 'Share expected categories, frequency, and SLA needs.',
    required: true,
    rows: 5,
  },
];

export const SUPPORT_TICKET_FORM_SCHEMA: FormFieldSchema[] = [
  {
    name: 'issueType',
    label: 'Issue Type',
    type: 'select',
    required: true,
    options: [
      { label: 'Booking issue', value: 'booking' },
      { label: 'Payment issue', value: 'payment' },
      { label: 'Provider behavior', value: 'provider' },
      { label: 'Technical issue', value: 'technical' },
      { label: 'Other', value: 'other' },
    ],
  },
  { name: 'bookingId', label: 'Booking ID (Optional)', type: 'text', placeholder: 'e.g. BK-1024' },
  {
    name: 'contactMethod',
    label: 'Email Or Phone',
    type: 'text',
    placeholder: 'name@example.com or +91...',
    required: true,
  },
  {
    name: 'message',
    label: 'Issue Description',
    type: 'textarea',
    placeholder: 'Describe your issue in detail.',
    required: true,
    rows: 5,
  },
];

export const CONTACT_FORM_SCHEMA: FormFieldSchema[] = [
  { name: 'name', label: 'Name', type: 'text', required: true, placeholder: 'Your full name' },
  { name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'you@example.com' },
  { name: 'phone', label: 'Phone', type: 'tel', required: true, placeholder: '+91...' },
  { name: 'message', label: 'Message', type: 'textarea', required: true, placeholder: 'How can we help?', rows: 5 },
];

export const CAREER_APPLY_FORM_SCHEMA: FormFieldSchema[] = [
  { name: 'name', label: 'Full Name', type: 'text', required: true, placeholder: 'Your name' },
  { name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'you@example.com' },
  {
    name: 'role',
    label: 'Role',
    type: 'select',
    required: true,
    options: [
      { label: 'Operations Lead', value: 'operations-lead' },
      { label: 'City Manager', value: 'city-manager' },
      { label: 'Frontend Engineer', value: 'frontend-engineer' },
      { label: 'Provider Success Associate', value: 'provider-success' },
    ],
  },
  { name: 'resume', label: 'Resume', type: 'file', required: true, accept: '.pdf,.doc,.docx' },
];

export const PROVIDER_LOGIN_SCHEMA: FormFieldSchema[] = [
  {
    name: 'method',
    label: 'Login Method',
    type: 'select',
    required: true,
    options: [
      { label: 'Phone Number', value: 'phone' },
      { label: 'Email Address', value: 'email' },
    ],
    defaultValue: 'phone',
  },
  { name: 'identifier', label: 'Phone or Email', type: 'text', required: true, placeholder: '+91... or email' },
];

export const CUSTOMER_AI_DIAGNOSE_SCHEMA: FormFieldSchema[] = [
  {
    name: 'issueCategory',
    label: 'Issue Category',
    type: 'select',
    required: true,
    options: MVP_CATEGORY_OPTIONS,
  },
  {
    name: 'issueMedia',
    label: 'Upload Image Or Video',
    type: 'file',
    required: true,
    accept: 'image/*,video/*',
  },
  {
    name: 'description',
    label: 'Short Description',
    type: 'textarea',
    required: true,
    rows: 4,
    placeholder: 'Describe what happened, when issue started, and observed symptoms.',
  },
];

export const CUSTOMER_CHECKOUT_SCHEMA: FormFieldSchema[] = [
  {
    name: 'address',
    label: 'Service Address',
    type: 'select',
    required: true,
    options: [
      { label: 'Home - Rajbagh, Srinagar', value: 'home' },
      { label: 'Office - Lal Chowk, Srinagar', value: 'office' },
    ],
  },
  { name: 'date', label: 'Preferred Date', type: 'date', required: true },
  { name: 'time', label: 'Time Slot', type: 'time', required: true },
  { name: 'contactPerson', label: 'Contact Person', type: 'text', required: true, placeholder: 'Name at location' },
  { name: 'coupon', label: 'Coupon (Optional)', type: 'text', placeholder: 'e.g. WELCOME10' },
  {
    name: 'paymentMethod',
    label: 'Payment Method',
    type: 'select',
    required: true,
    options: [
      { label: 'UPI', value: 'upi' },
      { label: 'Card', value: 'card' },
      { label: 'Wallet', value: 'wallet' },
      { label: 'Cash After Service', value: 'cash' },
    ],
  },
];

export const CUSTOMER_PAYMENT_SCHEMA: FormFieldSchema[] = [
  {
    name: 'method',
    label: 'Payment Method',
    type: 'select',
    required: true,
    options: [
      { label: 'UPI', value: 'upi' },
      { label: 'Credit/Debit Card', value: 'card' },
      { label: 'Wallet', value: 'wallet' },
    ],
  },
  { name: 'confirm', label: 'I confirm this payment request.', type: 'checkbox', required: true },
];

export const CUSTOMER_REVIEW_SCHEMA: FormFieldSchema[] = [
  {
    name: 'rating',
    label: 'Rating',
    type: 'select',
    required: true,
    options: [
      { label: '5 - Excellent', value: '5' },
      { label: '4 - Good', value: '4' },
      { label: '3 - Average', value: '3' },
      { label: '2 - Poor', value: '2' },
      { label: '1 - Very Poor', value: '1' },
    ],
  },
  {
    name: 'tags',
    label: 'Quick Feedback Tags',
    type: 'text',
    placeholder: 'e.g. On-time, polite, clean work',
    required: true,
  },
  { name: 'review', label: 'Detailed Review', type: 'textarea', rows: 4, required: true },
  { name: 'media', label: 'Upload Optional Media', type: 'file', accept: 'image/*,video/*' },
];

export const CUSTOMER_PROFILE_SCHEMA: FormFieldSchema[] = [
  { name: 'name', label: 'Full Name', type: 'text', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'phone', label: 'Phone', type: 'tel', required: true },
  {
    name: 'language',
    label: 'Preferred Language',
    type: 'select',
    required: true,
    options: [
      { label: 'English', value: 'en' },
      { label: 'Hindi', value: 'hi' },
      { label: 'Urdu', value: 'ur' },
    ],
  },
];

export const CUSTOMER_ADDRESS_SCHEMA: FormFieldSchema[] = [
  {
    name: 'label',
    label: 'Address Label',
    type: 'select',
    required: true,
    options: [
      { label: 'Home', value: 'home' },
      { label: 'Work', value: 'work' },
      { label: 'Other', value: 'other' },
    ],
  },
  { name: 'fullAddress', label: 'Full Address', type: 'textarea', required: true, rows: 3 },
  { name: 'landmark', label: 'Landmark', type: 'text', required: true },
  { name: 'pincode', label: 'Pincode', type: 'text', required: true },
  { name: 'latitude', label: 'Latitude', type: 'number', required: true },
  { name: 'longitude', label: 'Longitude', type: 'number', required: true },
];

export const CUSTOMER_SUPPORT_SCHEMA = SUPPORT_TICKET_FORM_SCHEMA;

export const PROVIDER_KYC_SCHEMA: FormFieldSchema[] = [
  { name: 'legalName', label: 'Legal Name', type: 'text', required: true },
  { name: 'dob', label: 'Date Of Birth', type: 'date', required: true },
  { name: 'governmentId', label: 'Government ID Number', type: 'text', required: true },
  { name: 'idUpload', label: 'ID Document Upload', type: 'file', required: true, accept: 'image/*,.pdf' },
  { name: 'selfieUpload', label: 'Selfie Upload', type: 'file', required: true, accept: 'image/*' },
  { name: 'addressProof', label: 'Address Proof Upload', type: 'file', required: true, accept: 'image/*,.pdf' },
];

export const PROVIDER_SKILLS_SCHEMA: FormFieldSchema[] = [
  { name: 'primaryCategory', label: 'Primary Category', type: 'select', required: true, options: MVP_CATEGORY_OPTIONS },
  { name: 'subSkills', label: 'Subskills', type: 'text', required: true, placeholder: 'Comma separated skills' },
  { name: 'experienceYears', label: 'Experience (Years)', type: 'number', min: 0, max: 40, required: true },
  { name: 'serviceRadius', label: 'Service Radius (km)', type: 'number', min: 1, max: 50, required: true },
  { name: 'toolsAvailable', label: 'Tools Available', type: 'textarea', rows: 3, required: true },
  {
    name: 'skillTestStatus',
    label: 'Skill Test Status',
    type: 'select',
    required: true,
    options: [
      { label: 'Pending', value: 'pending' },
      { label: 'Completed', value: 'completed' },
    ],
  },
];

export const PROVIDER_BANK_SCHEMA: FormFieldSchema[] = [
  { name: 'accountHolder', label: 'Account Holder Name', type: 'text', required: true },
  { name: 'bankName', label: 'Bank Name', type: 'text', required: true },
  { name: 'accountNumber', label: 'Account Number', type: 'text', required: true },
  { name: 'ifsc', label: 'IFSC/Branch Code', type: 'text', required: true },
  { name: 'upiId', label: 'UPI ID', type: 'text', required: true },
];

export const PROVIDER_JOB_ACTION_SCHEMA: FormFieldSchema[] = [
  {
    name: 'decision',
    label: 'Decision',
    type: 'select',
    required: true,
    options: [
      { label: 'Accept', value: 'accept' },
      { label: 'Decline', value: 'decline' },
    ],
  },
  { name: 'eta', label: 'Estimated Arrival Time', type: 'time', required: true },
  { name: 'preVisitNote', label: 'Pre-visit Note', type: 'textarea', rows: 3, required: true },
];

export const PROVIDER_ACTIVE_JOB_SCHEMA: FormFieldSchema[] = [
  {
    name: 'status',
    label: 'Status Update',
    type: 'select',
    required: true,
    options: [
      { label: 'En Route', value: 'en_route' },
      { label: 'Arrived', value: 'arrived' },
      { label: 'Started', value: 'in_progress' },
      { label: 'Completed', value: 'completed' },
    ],
  },
  { name: 'materialCost', label: 'Material Cost', type: 'number', min: 0, required: true },
  { name: 'customerApproval', label: 'Customer approved cost changes.', type: 'checkbox', required: true },
];

export const PROVIDER_SUPPORT_SCHEMA = SUPPORT_TICKET_FORM_SCHEMA;

export const PROVIDER_PROFILE_SCHEMA: FormFieldSchema[] = [
  { name: 'displayName', label: 'Display Name', type: 'text', required: true },
  { name: 'phone', label: 'Phone', type: 'tel', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  {
    name: 'city',
    label: 'City',
    type: 'select',
    required: true,
    options: MVP_CITY_OPTIONS,
    defaultValue: MVP_CITY,
  },
];

export const ADMIN_LOGIN_SCHEMA: FormFieldSchema[] = [
  { name: 'email', label: 'Admin Email', type: 'email', required: true },
  { name: 'password', label: 'Password', type: 'text', required: true },
];

export const ADMIN_VERIFICATION_SCHEMA: FormFieldSchema[] = [
  { name: 'providerId', label: 'Provider ID', type: 'text', required: true },
  {
    name: 'decision',
    label: 'Decision',
    type: 'select',
    required: true,
    options: [
      { label: 'Approve', value: 'approve' },
      { label: 'Reject', value: 'reject' },
    ],
  },
  { name: 'reason', label: 'Rejection Reason / Notes', type: 'textarea', rows: 4, required: true },
];

export const ADMIN_BOOKING_FILTER_SCHEMA: FormFieldSchema[] = [
  {
    name: 'status',
    label: 'Status',
    type: 'select',
    required: true,
    options: [
      { label: 'All', value: 'all' },
      { label: 'Requested', value: 'requested' },
      { label: 'In Progress', value: 'in_progress' },
      { label: 'Completed', value: 'completed' },
      { label: 'Disputed', value: 'disputed' },
    ],
  },
  { name: 'city', label: 'City', type: 'select', required: true, options: MVP_CITY_OPTIONS, defaultValue: MVP_CITY },
  { name: 'category', label: 'Category', type: 'select', required: true, options: MVP_CATEGORY_OPTIONS },
  { name: 'assignmentOverride', label: 'Assignment Override Notes', type: 'textarea', rows: 3 },
];

export const ADMIN_PRICING_SCHEMA: FormFieldSchema[] = [
  { name: 'category', label: 'Category', type: 'select', required: true, options: MVP_CATEGORY_OPTIONS },
  { name: 'basePrice', label: 'Base Price', type: 'number', min: 0, required: true },
  { name: 'cityMultiplier', label: 'City Multiplier', type: 'number', min: 1, required: true, defaultValue: 1 },
  { name: 'surgeEnabled', label: 'Enable Surge Pricing', type: 'checkbox' },
  { name: 'discountRule', label: 'Discount Rule', type: 'text', placeholder: 'e.g. WELCOME10 = 10%' },
];

export const ADMIN_DISPUTE_SCHEMA: FormFieldSchema[] = [
  { name: 'bookingId', label: 'Booking ID', type: 'text', required: true },
  {
    name: 'resolution',
    label: 'Resolution',
    type: 'select',
    required: true,
    options: [
      { label: 'Resolve', value: 'resolve' },
      { label: 'Refund', value: 'refund' },
      { label: 'Partial Refund', value: 'partial_refund' },
      { label: 'Escalate', value: 'escalate' },
    ],
  },
  { name: 'notes', label: 'Notes', type: 'textarea', rows: 4, required: true },
];

export const ADMIN_PAYMENT_SCHEMA: FormFieldSchema[] = [
  { name: 'transactionId', label: 'Transaction ID', type: 'text', required: true },
  {
    name: 'action',
    label: 'Action',
    type: 'select',
    required: true,
    options: [
      { label: 'View', value: 'view' },
      { label: 'Refund', value: 'refund' },
    ],
  },
  { name: 'notes', label: 'Payment Notes', type: 'textarea', rows: 3 },
];

export const ADMIN_ANALYTICS_SCHEMA: FormFieldSchema[] = [
  { name: 'startDate', label: 'Start Date', type: 'date', required: true },
  { name: 'endDate', label: 'End Date', type: 'date', required: true },
  { name: 'city', label: 'City', type: 'select', required: true, options: MVP_CITY_OPTIONS, defaultValue: MVP_CITY },
  { name: 'category', label: 'Category', type: 'select', required: true, options: MVP_CATEGORY_OPTIONS },
];

export const ADMIN_SETTINGS_SCHEMA: FormFieldSchema[] = [
  { name: 'platformFee', label: 'Platform Fee (%)', type: 'number', min: 0, max: 100, required: true, defaultValue: 15 },
  { name: 'taxRate', label: 'Tax Rate (%)', type: 'number', min: 0, max: 100, required: true, defaultValue: 18 },
  {
    name: 'cancellationPolicy',
    label: 'Cancellation Policy',
    type: 'textarea',
    rows: 3,
    required: true,
    placeholder: 'Describe cancellation window and fee rules.',
  },
  { name: 'slaTarget', label: 'SLA Target (minutes)', type: 'number', min: 1, required: true, defaultValue: 30 },
];
