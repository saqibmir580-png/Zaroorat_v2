You are Google Stitch acting as a Principal Product Architect + Senior Full-Stack Engineer.

Build a production-ready MVP for a hyperlocal home-services platform inspired by Urban Company and HelpRush.
Brand style: trustworthy, premium, fast, human.
Logo already exists. Use existing logo asset and never redesign it.

PROJECT NAME
ServiceOS MVP

PRIMARY GOAL
Create one unified platform with 3 role-based experiences:
1. Customer (book, track, pay, rate, collaborate in booking workspace)
2. Service Partner/Provider (onboarding, accept jobs, update status, earnings)
3. Admin (verification, pricing, disputes, operations)

MVP SCOPE (STRICT)
1. Launch in one city only (config-driven city value, default: Srinagar).
2. Launch with 3 categories only: Electrician, Plumber, AC Service/Repair.
3. Must include instant booking + scheduled booking.
4. Must include booking workspace (chat, files, invoice summary, job timeline).
5. Must include ratings/reviews.
6. Must include provider onboarding with KYC fields.
7. Must include admin verification + pricing + dispute management.
8. Architecture must be expansion-ready for multi-city and multi-category.

NON-NEGOTIABLE UI CONSISTENCY RULES
1. Use ONE shared global header component across all non-auth screens.
2. Do not create per-page custom headers.
3. Header height, logo position, nav order, CTA styling, spacing, and sticky behavior must remain identical on every screen.
4. If auth pages need minimal layout, use the same header component with a `variant="minimal"` prop, not a new component.
5. Use ONE shared footer component across all marketing/public pages.
6. Use ONE shared app shell for dashboard/app pages.
7. Use central design tokens only. No page-level hardcoded colors, spacing, radius, or shadows.
8. Use one typography system only. No screen-specific font changes.
9. Use one button system only (primary/secondary/ghost/danger).
10. Use one form field system only (input/select/textarea/date/time/file/uploader).
11. Use one icon set only.
12. Mobile + desktop behavior must be consistent and predictable across every screen.

DESIGN SYSTEM (LOCKED)
1. Create tokens file with semantic tokens:
   color-bg, color-surface, color-primary, color-accent, color-success, color-warning, color-danger, color-text, color-muted, color-border.
2. Typography:
   Heading font: Manrope
   Body font: Source Sans 3
3. Visual direction:
   light theme first, clean cards, soft depth, rounded medium corners, subtle gradient hero.
4. Avoid purple-first palettes.
5. Ensure WCAG AA contrast.
6. Reuse same spacing scale and breakpoints throughout.

CORE ROUTE MAP + INPUT CONTRACTS

PUBLIC/MARKETING ROUTES
1. / 
   Use case: Landing, trust, category discovery, app download lead.
   Inputs: city selector, service search, phone for app-link SMS.
2. /services
   Use case: Browse all service categories.
   Inputs: search, city filter, category filter.
3. /services/:category
   Use case: Category detail with service cards.
   Inputs: subcategory filter, price range, rating filter, availability (instant/scheduled).
4. /providers
   Use case: Join as provider.
   Inputs: full name, phone, city, primary skill category, years experience, consent checkbox.
5. /business
   Use case: B2B lead capture.
   Inputs: name, company name, work email, phone, city, number of locations, requirement textarea.
6. /support
   Use case: FAQ + support ticket.
   Inputs: issue type, booking ID (optional), email/phone, message.
7. /about
   Use case: story, mission, trust.
8. /careers
   Use case: jobs listing + apply CTA.
   Inputs (if apply form exists): name, email, role, resume upload.
9. /contact
   Use case: contact channels + enquiry form.
   Inputs: name, email, phone, message.
10. /privacy
11. /terms

CUSTOMER APP ROUTES
1. /auth/login
   Inputs: phone number or email.
2. /auth/verify-otp
   Inputs: OTP, resend action.
3. /customer/home
   Inputs: location picker, search, category quick filters.
4. /customer/services/:category
   Inputs: sort, filters, instant toggle, rating filter.
5. /customer/service/:serviceId
   Inputs: package selection, add-ons, quantity, problem notes, media upload (image/video optional).
6. /customer/ai-diagnose
   Inputs: image/video upload, issue category, short description.
   Output: probable issue + recommended package + confidence badge.
7. /customer/cart
   Inputs: edit quantity, add notes, apply coupon.
8. /customer/checkout
   Inputs: address select/add, date, time slot, contact person, coupon, payment method.
9. /customer/booking/success
   Output: booking ID, provider assignment ETA state.
10. /customer/bookings
    Inputs: filter by status (upcoming/completed/cancelled/disputed).
11. /customer/bookings/:id
    Use case: live timeline + reschedule/cancel + invoice + support.
12. /customer/workspace/:bookingId
    Inputs: chat message, file upload, task checklist interactions.
13. /customer/payments/:bookingId
    Inputs: payment method select, UPI/card/wallet, confirm pay.
14. /customer/review/:bookingId
    Inputs: star rating, tags, text review, media.
15. /customer/profile
    Inputs: name, email, phone, preferred language.
16. /customer/addresses
    Inputs: label (Home/Work/Other), full address, landmark, pincode, lat/lng.
17. /customer/notifications
18. /customer/support

PROVIDER APP ROUTES
1. /provider/auth/login
   Inputs: phone/email, OTP.
2. /provider/onboarding/kyc
   Inputs: legal name, DOB, govt ID number, ID upload, selfie upload, address proof upload.
3. /provider/onboarding/skills
   Inputs: primary category, subskills, years experience, service radius, tools available, skill-test status.
4. /provider/onboarding/bank
   Inputs: account holder, bank name, account number, IFSC/branch, UPI ID.
5. /provider/dashboard
   Use case: job feed, today schedule, earnings snapshot, trust score.
6. /provider/jobs/:jobId
   Inputs: accept/decline, ETA input, pre-visit note.
7. /provider/active/:jobId
   Inputs: status updates (en_route, arrived, started, completed), material cost add, customer approval.
8. /provider/workspace/:bookingId
   Inputs: chat, before/after photos, checklist completion, invoice note.
9. /provider/earnings
   Inputs: date filter, payout mode.
10. /provider/performance
    Inputs: period filter; show rating, completion rate, on-time rate, disputes.
11. /provider/profile
12. /provider/support

ADMIN ROUTES
1. /admin/login
2. /admin/dashboard
   Use case: KPIs, active bookings, failed payments, dispute count.
3. /admin/providers/verification
   Inputs: approve/reject KYC, rejection reason, re-upload requests.
4. /admin/bookings
   Inputs: status filter, city filter, category filter, assignment override.
5. /admin/services-pricing
   Inputs: base price, city multiplier, surge toggle, discount rules.
6. /admin/disputes
   Inputs: resolve/refund/partial-refund/escalate, notes.
7. /admin/payments
   Inputs: transaction filters, refund action.
8. /admin/analytics
   Inputs: date range, city, category.
9. /admin/settings
   Inputs: platform fee %, tax settings, cancellation rules, SLA targets.

BOOKING STATUS MODEL (USE EVERYWHERE)
requested, matched, provider_assigned, en_route, arrived, in_progress, awaiting_payment, completed, cancelled, disputed, refunded

CODE QUALITY + UPDATE SAFETY RULES (VERY IMPORTANT)
1. Centralize route constants in one file and consume everywhere.
2. Centralize navigation config in one file and consume in shared header/sidebar.
3. Centralize design tokens in one file.
4. Never duplicate Header/Navbar/Footer components.
5. Never hardcode API URLs inside page components; use one API client layer.
6. Use strict TypeScript types for all forms and API responses.
7. Use one validation schema system for all forms.
8. Keep forms schema-driven so new fields can be added without breaking UI.
9. Keep status chips, cards, tables, and modals reusable.
10. Add loading, empty, error states for each data screen.
11. Add role-based route guards.
12. Keep all user-facing strings in one constants/messages layer.
13. Maintain backward-compatible component props when making updates.
14. Do not break existing route names once generated.

COMPONENT LIBRARY (GENERATE REUSABLE)
AppHeader, AppFooter, AppShell, SidebarNav, MobileBottomNav, Breadcrumbs, LocationPicker, SearchBar, ServiceCard, PackageCard, RatingBadge, StatusTimeline, BookingCard, WorkspacePanel, ChatPanel, FileUploader, InvoiceCard, PaymentMethodSelector, CouponBox, ReviewForm, KYCForm, DataTable, FilterBar, StatCard, EmptyState, ErrorState, SkeletonLoader, ConfirmationModal.

MOTION + MICRO-INTERACTIONS
1. Keep motion subtle and consistent.
2. Use same hover/focus/pressed behavior on all interactive controls.
3. Animate status transitions in booking timeline.
4. Do not use inconsistent animation styles per page.

DELIVERABLES REQUIRED FROM STITCH
1. Complete clickable UI for all routes above.
2. Production-ready code scaffold with reusable components and strict shared layout.
3. Sample mock data for city, categories, services, providers, bookings.
4. Form validations wired.
5. Role-based navigation flows wired.
6. README with setup + route map + component map.
7. Zero duplicated headers across screens (mandatory acceptance criterion).

FINAL ACCEPTANCE CHECK
Reject your own output if:
1. Any screen has a different custom header structure than the shared standard.
2. Typography/spacing/colors drift between screens.
3. Form styles and validation patterns differ between modules.
4. Route naming is inconsistent.
5. Shared components are copied instead of reused.
