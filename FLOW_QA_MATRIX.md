# ServiceOS MVP Flow QA Matrix (No Backend)

Last updated: 2026-04-26 (Asia/Calcutta)

## Purpose

This file provides a manual QA matrix to validate the full no-backend MVP flow across Customer, Provider, and Admin roles using shared mock state.

## Test Environment

1. Start app: `npm run dev`
2. Open app in browser
3. Optional clean reset (recommended before each full run): clear `localStorage` keys:
   - `serviceos_mvp_state_v2`
   - `serviceos_role`

## 5-Minute Smoke Flow

1. Customer login -> create booking
   - Go to `/auth/login` -> `/auth/verify-otp` -> `/customer/home`
   - Open category -> service detail -> add to cart -> checkout -> booking success
   - Expected: New booking ID created and visible in `/customer/bookings`
2. Provider accepts booking
   - Login at `/provider/auth/login`
   - Open `/provider/jobs/:bookingId` for newly created booking
   - Accept job
   - Expected: Customer booking status changes to `Provider Assigned`
3. Provider progresses job
   - Open `/provider/active/:bookingId`
   - Move status forward using allowed transitions
   - Expected: Status updates reflected in customer booking detail and timeline
4. Customer payment and review
   - Open `/customer/payments/:bookingId`, submit payment when allowed
   - Open `/customer/review/:bookingId`, submit review
   - Expected: Booking reaches `Completed`, review persisted
5. Admin dispute/refund path
   - From customer booking detail, mark disputed
   - Login `/admin/login` and resolve in `/admin/disputes`
   - Expected: Status updates to `Completed` or `Refunded` based on selected resolution

## Full Role-Based QA Matrix

| ID | Role | Scenario | Steps | Expected |
|---|---|---|---|---|
| C-01 | Customer | Login Guard | Visit `/customer/home` without login | Redirect to `/auth/login` |
| C-02 | Customer | Create Booking End-to-End | Login -> service detail -> cart -> checkout -> success | Booking created with unique `BK-*` |
| C-03 | Customer | Cart Persistence | Add service to cart, go to cart, edit qty/notes/coupon | Summary updates correctly |
| C-04 | Customer | Checkout Address Source | Add address in `/customer/addresses`, then open checkout | New address appears in checkout options |
| C-05 | Customer | Booking List Sync | Create booking, open `/customer/bookings` | New booking visible in list |
| C-06 | Customer | Booking Detail Actions | Reschedule/cancel when status allows | Only valid actions enabled; invalid disabled |
| C-07 | Customer | Workspace Chat Sync | Send chat in `/customer/workspace/:id` | Message stored and visible in provider workspace |
| C-08 | Customer | Workspace Task Sync | Toggle checklist task in customer workspace | Task state reflected in provider workspace |
| C-09 | Customer | Payment Gating | Open payment on non-`awaiting_payment` booking | Payment CTA blocked with guidance text |
| C-10 | Customer | Review Gating | Open review before completion | Review CTA disabled in booking detail |
| C-11 | Customer | Dispute Gating | Attempt dispute in invalid status | Dispute action disabled |
| C-12 | Customer | Notifications | Perform actions (booking/payment/dispute) | Notifications list updates |
| P-01 | Provider | Login Guard | Visit `/provider/dashboard` without provider role | Redirect to `/provider/auth/login` |
| P-02 | Provider | Accept/Decline Gating | Open `/provider/jobs/:id` | Response form available only for valid statuses |
| P-03 | Provider | Accept Job | Accept valid job | Status becomes `Provider Assigned` |
| P-04 | Provider | Decline Job | Decline valid job | Status returns to `Matched` |
| P-05 | Provider | Active Job Transition Rules | Open `/provider/active/:id` and update status | Only allowed next statuses shown |
| P-06 | Provider | Cost Update | Add material cost with approval in active job | Booking amount increases |
| P-07 | Provider | Photo Upload | Upload photo in active job | File appears in workspace files |
| P-08 | Provider | Invoice Note | Save note in provider workspace | Note persists for booking workspace state |
| P-09 | Provider | Earnings Sync | Complete bookings then open earnings | Gross/fee/net values update |
| P-10 | Provider | Performance Sync | Complete/dispute bookings then open performance | Metrics reflect current state |
| A-01 | Admin | Login Guard | Visit `/admin/dashboard` without admin role | Redirect to `/admin/login` |
| A-02 | Admin | Dashboard Counters | Perform booking/payment/dispute actions | Dashboard counters update accordingly |
| A-03 | Admin | Bookings Filter | Use admin booking filters | List narrows by selected criteria |
| A-04 | Admin | Dispute Queue | Raise dispute from customer flow | Booking appears in admin disputes |
| A-05 | Admin | Resolve Dispute -> Resolve | Resolve disputed booking | Status moves to `Completed` |
| A-06 | Admin | Resolve Dispute -> Refund | Refund disputed booking | Status/payment become `Refunded` |
| A-07 | Admin | Payment Action Refund | Refund via admin payments | Payment and booking statuses update |
| A-08 | Admin | Pricing Rule Save | Save pricing form | Rule appears in pricing summary |
| A-09 | Admin | Settings Save | Save settings form | Dashboard/checkout calculations use new settings |
| X-01 | Cross-role | State Persistence | Refresh browser | Current state persists via localStorage |
| X-02 | Cross-role | Data Reset | Clear localStorage keys and reload | App returns to clean initial MVP state |
| X-03 | Cross-role | Support Tickets | Submit support from public/customer/provider pages | Ticket stored and notification created |

## QA Execution Run (2026-04-26)

Execution evidence:

1. `npm test` (Vitest): **Pass** (14/14)
2. `npm run build` (Vite production build): **Pass**
3. Automated suite file: `src/test/mvp-flow.test.tsx`
4. Additional code-level verification: booking/state gating and route guard logic

| ID | Status | Validation Method |
|---|---|---|
| C-01 | Pass | Automated test (`RequireRole` guard redirect) |
| C-02 | Pass | Automated test (service/cart/checkout -> booking creation) |
| C-03 | Pass | Automated test (cart edits propagate to booking and totals) |
| C-04 | Pass | Automated + code verification (address saved in state, checkout uses dynamic address options) |
| C-05 | Pass | Automated test (new booking appears in shared bookings state) |
| C-06 | Pass | Automated test (reschedule/cancel allowed only in valid stages) |
| C-07 | Pass | Automated test (workspace message sync across shared booking workspace) |
| C-08 | Pass | Automated test (workspace task toggle persisted in shared state) |
| C-09 | Pass | Automated test (payment blocked before `awaiting_payment`) |
| C-10 | Pass | Automated test (booking-detail CTA gating + review page gating fix) |
| C-11 | Pass | Automated test (dispute action obeys status rules) |
| C-12 | Pass | Automated test (notifications append on major actions) |
| P-01 | Pass | Automated test (`RequireRole` provider guard redirect) |
| P-02 | Pass | Automated test (provider response blocked outside allowed stages) |
| P-03 | Pass | Automated test (accept job -> `provider_assigned`) |
| P-04 | Pass | Automated test (decline valid request -> `matched`) |
| P-05 | Pass | Automated test (active job transitions enforce allowed next statuses) |
| P-06 | Pass | Automated test (approved material cost updates booking amount) |
| P-07 | Pass | Automated + code verification (photo upload path adds file to workspace state) |
| P-08 | Pass | Automated test (invoice note persisted in workspace) |
| P-09 | Pass | Automated component test (`ProviderEarnings` reflects live completed totals) |
| P-10 | Pass | Automated component test (`ProviderPerformance` updates from live state) |
| A-01 | Pass | Automated test (`RequireRole` admin guard redirect) |
| A-02 | Pass | Automated component test (`AdminDashboard` counters update from state) |
| A-03 | Pass | Automated component test (`AdminBookings` filter narrows list) |
| A-04 | Pass | Automated component test (`AdminDisputes` queue lists disputed bookings) |
| A-05 | Pass | Automated test (admin resolve dispute -> `completed`) |
| A-06 | Pass | Automated test (admin refund dispute -> `refunded`) |
| A-07 | Pass | Automated test (admin payment refund action updates payment + booking) |
| A-08 | Pass | Automated test (pricing rule save updates pricing state) |
| A-09 | Pass | Automated test (settings save updates platform settings used by flow) |
| X-01 | Pass | Automated test (state persists across unmount/remount via localStorage) |
| X-02 | Pass | Automated test (localStorage clear resets to initial MVP state) |
| X-03 | Pass | Automated test (support ticket creation for public/customer/provider) |

## Booking Status Transition Validation

Use this expected transition model during QA:

1. `requested` -> `matched` or `provider_assigned`
2. `matched` -> `provider_assigned`
3. `provider_assigned` -> `en_route`
4. `en_route` -> `arrived`
5. `arrived` -> `in_progress`
6. `in_progress` -> `awaiting_payment` (digital) or `completed` (cash)
7. `awaiting_payment` -> `completed` (after successful payment)
8. `completed` -> `disputed` (customer/admin pathway)
9. `disputed` -> `completed` or `refunded` (admin resolution)
10. Any open state may move to `cancelled` only where UI allows

## QA Result Template

Use this block per run:

```text
Run Date:
Tester:
Build:
Browser:
Passed Cases:
Failed Cases:
Blocked Cases:
Critical Bugs:
Notes:
```
