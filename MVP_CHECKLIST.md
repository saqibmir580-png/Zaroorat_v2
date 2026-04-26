# ServiceOS MVP Checklist

Last updated: 2026-04-26 (Asia/Calcutta)

## 1) Foundation And Standards

- [x] Single shared header component used across non-auth screens (`AppHeader`)
- [x] Minimal header variant used for auth screens (`variant="minimal"`)
- [x] Single shared footer for public pages (`AppFooter`)
- [x] Shared shells (`PublicShell`, `AuthShell`, `CustomerAppShell`, `ProviderAppShell`, `AdminAppShell`)
- [x] Central route constants in one file (`src/constants/routes.ts`)
- [x] Central navigation config in one file (`src/constants/navigation.ts`)
- [x] Central design tokens in one file (`src/styles/theme.css`)
- [x] Typography family targets (Manrope + Source Sans 3) configured
- [x] Role-based route guards
- [x] Unified schema-driven form system for all route forms
- [x] Central messages/labels file for user-facing strings
- [x] Shared reusable MVP component library (status timeline, booking card, workspace panel, etc.)

## 2) Public Routes

- [x] `/` Home page implemented
- [x] `/services` Services listing implemented
- [x] `/services/:category` Category detail with filters + service cards
- [x] `/providers` Join as provider form
- [x] `/business` B2B lead form
- [x] `/support` FAQ + support ticket form
- [x] `/about` About page
- [x] `/careers` Careers listing + apply CTA/form
- [x] `/contact` Contact form
- [x] `/privacy` Privacy policy page
- [x] `/terms` Terms page

## 3) Auth Routes

- [x] `/auth/login` basic login form
- [x] `/auth/verify-otp` basic OTP flow
- [x] `/provider/auth/login` provider login flow

## 4) Customer Routes

- [x] `/customer/home` implemented
- [x] `/customer/services/:category`
- [x] `/customer/service/:serviceId`
- [x] `/customer/ai-diagnose`
- [x] `/customer/cart`
- [x] `/customer/checkout`
- [x] `/customer/booking/success`
- [x] `/customer/bookings`
- [x] `/customer/bookings/:id`
- [x] `/customer/workspace/:bookingId`
- [x] `/customer/payments/:bookingId`
- [x] `/customer/review/:bookingId`
- [x] `/customer/profile`
- [x] `/customer/addresses`
- [x] `/customer/notifications`
- [x] `/customer/support`

## 5) Provider Routes

- [x] `/provider/onboarding/kyc`
- [x] `/provider/onboarding/skills`
- [x] `/provider/onboarding/bank`
- [x] `/provider/dashboard`
- [x] `/provider/jobs/:jobId`
- [x] `/provider/active/:jobId`
- [x] `/provider/workspace/:bookingId`
- [x] `/provider/earnings`
- [x] `/provider/performance`
- [x] `/provider/profile`
- [x] `/provider/support`

## 6) Admin Routes

- [x] `/admin/login`
- [x] `/admin/dashboard`
- [x] `/admin/providers/verification`
- [x] `/admin/bookings`
- [x] `/admin/services-pricing`
- [x] `/admin/disputes`
- [x] `/admin/payments`
- [x] `/admin/analytics`
- [x] `/admin/settings`

## 7) MVP Scope Requirements

- [x] Three categories present in data (Electrician, Plumber, AC Service/Repair)
- [x] Launch-city config strictly single-city default for MVP
- [x] Instant + scheduled booking fully represented in booking flow pages
- [x] Booking workspace with chat/files/timeline/invoice summary
- [x] Ratings & reviews end-to-end UI flow
- [x] Provider KYC onboarding complete
- [x] Admin verification + pricing + dispute workflows complete
- [x] Loading/empty/error states for each data screen

## 8) Testing Log (Run After Every Implementation Batch)

- [x] Baseline build test passed  
  Command: `node node_modules/vite/bin/vite.js build`  
  Result: Pass (2026-04-26)
- [x] Batch A (Public + Auth completion) build test  
  Command: `node node_modules/vite/bin/vite.js build`  
  Result: Pass (2026-04-26)
- [x] Batch B (Customer routes) build test  
  Command: `node node_modules/vite/bin/vite.js build`  
  Result: Pass (2026-04-26)
- [x] Batch C (Provider routes) build test  
  Command: `node node_modules/vite/bin/vite.js build`  
  Result: Pass (2026-04-26)
- [x] Batch D (Admin routes) build test  
  Command: `node node_modules/vite/bin/vite.js build`  
  Result: Pass (2026-04-26)
- [x] Final smoke build after role-guards + script reliability update  
  Command: `npm run build`  
  Result: Pass (2026-04-26)
- [x] Final build after centralized copy + standardized data states  
  Command: `npm run build`  
  Result: Pass (2026-04-26)

## 9) Current Implementation Order

1. Batch A: Public + Auth completion
2. Batch B: Customer route completion
3. Batch C: Provider route completion
4. Batch D: Admin route completion
5. Add route guards + shared schema-form system + final QA pass

## 10) No-Backend Working Flow Validation

- [x] Shared mock platform state added (`src/app/state/MockPlatformContext.tsx`) with localStorage persistence
- [x] Service detail -> cart -> checkout -> booking success flow persists data across pages
- [x] Bookings list/detail/workspace/payment/review all read/write same booking records
- [x] Provider job accept/decline and live status updates reflect in customer booking views
- [x] Admin dispute/payment/pricing/settings actions update shared mock state
- [x] Support tickets from public/customer/provider pages are stored in mock state
- [x] Strict UX flow rules applied (valid transition checks, guided CTAs, human-readable status labels)
- [x] Final no-backend build test passed  
  Command: `npm run build`  
  Result: Pass (2026-04-26)

## 11) QA Matrix Execution (Case-By-Case)

- [x] Added automated QA suite (`src/test/mvp-flow.test.tsx`) covering role guards, booking lifecycle, provider workflows, admin workflows, persistence/reset, and dashboard/list sync
- [x] Added test runtime config and scripts (`vitest.config.ts`, `npm test`, `npm run test:watch`)
- [x] Fixed critical booking flow reliability issue: `createBooking()` now always returns generated booking ID synchronously (prevents checkout navigation race)
- [x] Fixed review flow gating: review form is now blocked unless booking is `completed` (`src/app/pages/customer/CustomerReview.tsx`)
- [x] Executed full QA matrix IDs and logged per-case statuses in `FLOW_QA_MATRIX.md` (all current matrix IDs marked Pass with evidence)
- [x] QA test run passed  
  Command: `npm test`  
  Result: Pass (14/14, 2026-04-26)
- [x] Post-QA production build passed  
  Command: `npm run build`  
  Result: Pass (2026-04-26)
