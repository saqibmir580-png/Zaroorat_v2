import React from 'react';
import { Link, useNavigate } from 'react-router';
import { CUSTOMER_CHECKOUT_SCHEMA } from '../../../constants/formSchemas';
import { ROUTES } from '../../../constants/routes';
import { FormValues } from '../../../types/forms';
import { SchemaForm } from '../../components/mvp/SchemaForm';
import { SectionCard } from '../../components/mvp/SectionCard';
import { StateView } from '../../components/mvp/StateView';
import { useMockPlatform } from '../../state/MockPlatformContext';

export const CustomerCheckout: React.FC = () => {
  const navigate = useNavigate();
  const { state, createBooking } = useMockPlatform();
  const cart = state.cart;

  if (!cart) {
    return (
      <StateView
        title="No Cart Found"
        description="Add a service to cart before checkout."
        action={
          <Link to={ROUTES.CUSTOMER_HOME} className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-surface">
            Go To Home
          </Link>
        }
      />
    );
  }

  const addOnTotal = cart.addOns.reduce((sum, addon) => sum + addon.price, 0);
  const subtotal = cart.unitPrice * cart.quantity + addOnTotal;
  const coupon = cart.coupon.trim();
  const discount = coupon.toUpperCase() === 'WELCOME10' ? Math.round(subtotal * 0.1) : 0;
  const fee = Math.round(subtotal * (state.settings.platformFee / 100));
  const taxable = subtotal + fee - discount;
  const tax = Math.round(taxable * (state.settings.taxRate / 100));
  const total = taxable + tax;
  const checkoutFields = CUSTOMER_CHECKOUT_SCHEMA.map((field) => {
    if (field.name !== 'address') {
      return field;
    }
    return {
      ...field,
      options: state.customerAddresses.map((address) => ({
        label: `${address.label.toUpperCase()} - ${address.fullAddress}`,
        value: address.id,
      })),
    };
  });

  const handleSubmit = (values: FormValues) => {
    const bookingId = createBooking({
      address: String(values.address || ''),
      date: String(values.date || ''),
      time: String(values.time || ''),
      contactPerson: String(values.contactPerson || ''),
      coupon: String(values.coupon || cart.coupon || ''),
      paymentMethod: String(values.paymentMethod || 'upi'),
    });
    if (bookingId) {
      navigate(`${ROUTES.CUSTOMER_BOOKING_SUCCESS}?bookingId=${bookingId}`);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.8fr_1fr]">
      <SectionCard title="Checkout" description="Confirm address, slot, and payment method.">
        <div className="mb-3 text-sm">
          <Link to={ROUTES.CUSTOMER_ADDRESSES} className="text-accent hover:underline">
            Add or edit address
          </Link>
        </div>
        <SchemaForm fields={checkoutFields} submitLabel="Confirm Booking" onSubmit={handleSubmit} />
      </SectionCard>

      <SectionCard title="Payable Summary">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Service Total</span>
            <span>Rs. {subtotal}</span>
          </div>
          <div className="flex justify-between">
            <span>Platform Fee</span>
            <span>Rs. {fee}</span>
          </div>
          <div className="flex justify-between">
            <span>Discount</span>
            <span>- Rs. {discount}</span>
          </div>
          <div className="flex justify-between">
            <span>Taxes</span>
            <span>Rs. {tax}</span>
          </div>
          <div className="border-t border-border pt-3 text-base font-semibold text-primary">Total: Rs. {total}</div>
        </div>
      </SectionCard>
    </div>
  );
};
