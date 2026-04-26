import React from 'react';
import { Link, useNavigate } from 'react-router';
import { ROUTES } from '../../../constants/routes';
import { SectionCard } from '../../components/mvp/SectionCard';
import { StateView } from '../../components/mvp/StateView';
import { useMockPlatform } from '../../state/MockPlatformContext';

export const CustomerCart: React.FC = () => {
  const navigate = useNavigate();
  const { state, updateCart } = useMockPlatform();
  const cart = state.cart;

  if (!cart) {
    return (
      <StateView
        title="Cart Is Empty"
        description="Pick a service package to continue booking."
        action={
          <Link to={ROUTES.CUSTOMER_HOME} className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-surface">
            Browse Services
          </Link>
        }
      />
    );
  }

  const addOnTotal = cart.addOns.reduce((sum, addon) => sum + addon.price, 0);
  const subtotal = cart.unitPrice * cart.quantity + addOnTotal;
  const discount = cart.coupon.trim().toUpperCase() === 'WELCOME10' ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.8fr_1fr]">
      <SectionCard title="Cart" description="Review package details before checkout.">
        <div className="rounded-xl border border-border bg-bg p-4">
          <h3 className="text-base font-semibold text-primary">{cart.serviceName}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{cart.duration} service window with standard checklist.</p>
          <div className="mt-3 flex items-center gap-3">
            <label className="text-sm text-muted-foreground">Quantity</label>
            <input
              type="number"
              min={1}
              value={cart.quantity}
              onChange={(event) => updateCart({ quantity: Math.max(1, Number(event.target.value)) })}
              className="w-24 rounded-lg border border-border bg-surface px-3 py-2 text-sm"
            />
          </div>
          {cart.addOns.length ? (
            <div className="mt-3 space-y-1 text-xs text-muted-foreground">
              {cart.addOns.map((addon) => (
                <p key={addon.id}>
                  + {addon.label} (Rs. {addon.price})
                </p>
              ))}
            </div>
          ) : null}
        </div>

        <div className="mt-4">
          <label className="mb-1 block text-sm font-medium text-text">Special Notes</label>
          <textarea
            rows={4}
            value={cart.notes}
            onChange={(event) => updateCart({ notes: event.target.value })}
            placeholder="Any access or issue details for the provider."
            className="w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm"
          />
        </div>

        <div className="mt-4">
          <label className="mb-1 block text-sm font-medium text-text">Apply Coupon</label>
          <input
            value={cart.coupon}
            onChange={(event) => updateCart({ coupon: event.target.value })}
            placeholder="Try WELCOME10"
            className="w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm"
          />
        </div>
      </SectionCard>

      <SectionCard title="Order Summary">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>Rs. {subtotal}</span>
          </div>
          <div className="flex justify-between">
            <span>Discount</span>
            <span>- Rs. {discount}</span>
          </div>
          <div className="border-t border-border pt-2 text-base font-semibold text-primary">Total: Rs. {total}</div>
        </div>
        <button
          type="button"
          onClick={() => navigate(ROUTES.CUSTOMER_CHECKOUT)}
          className="mt-4 w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-surface"
        >
          Proceed To Checkout
        </button>
      </SectionCard>
    </div>
  );
};
