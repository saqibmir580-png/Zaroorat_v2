import React from 'react';
import { useNavigate, useParams } from 'react-router';
import { ROUTES } from '../../../constants/routes';
import { SectionCard } from '../../components/mvp/SectionCard';
import { StateView } from '../../components/mvp/StateView';
import { toCartAddons, useMockPlatform, useServiceMeta } from '../../state/MockPlatformContext';

const ADD_ONS = [
  { id: 'addon-1', label: 'Priority Slot', price: 99 },
  { id: 'addon-2', label: 'Safety Inspection', price: 149 },
  { id: 'addon-3', label: 'Consumables Kit', price: 199 },
];

export const CustomerServiceDetail: React.FC = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const { setCartItem } = useMockPlatform();
  const serviceMeta = useServiceMeta(serviceId ?? '');
  const service = serviceMeta?.service;
  const [quantity, setQuantity] = React.useState(1);
  const [notes, setNotes] = React.useState('');
  const [selectedAddOns, setSelectedAddOns] = React.useState<string[]>([]);
  const [mediaName, setMediaName] = React.useState('');

  if (!service) {
    return <StateView title="Service Not Found" description="This service package is unavailable." />;
  }

  const addOnTotal = ADD_ONS.filter((addon) => selectedAddOns.includes(addon.id)).reduce((sum, addon) => sum + addon.price, 0);
  const total = service.price * quantity + addOnTotal;

  const toggleAddon = (id: string) => {
    setSelectedAddOns((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleAddToCart = () => {
    if (!service || !serviceMeta) {
      return;
    }
    const addOns = toCartAddons(ADD_ONS.filter((addon) => selectedAddOns.includes(addon.id)));
    setCartItem({
      serviceId: service.id,
      serviceName: service.name,
      category: serviceMeta.categorySlug,
      unitPrice: service.price,
      duration: service.time,
      quantity,
      addOns,
      notes,
      mediaName,
      coupon: '',
    });
    navigate(ROUTES.CUSTOMER_CART);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.8fr_1fr]">
      <SectionCard title={service.name} description={`${service.time} average duration`}>
        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-text">Quantity</label>
            <input
              type="number"
              value={quantity}
              min={1}
              onChange={(event) => setQuantity(Math.max(1, Number(event.target.value)))}
              className="w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-text">Add-ons</label>
            <div className="space-y-2">
              {ADD_ONS.map((addon) => (
                <label key={addon.id} className="flex items-center justify-between rounded-lg border border-border bg-bg px-3 py-2 text-sm">
                  <span className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedAddOns.includes(addon.id)}
                      onChange={() => toggleAddon(addon.id)}
                    />
                    {addon.label}
                  </span>
                  <span className="font-medium text-primary">Rs. {addon.price}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-text">Problem Notes</label>
            <textarea
              rows={4}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Share issue details so the provider comes prepared."
              className="w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-text">Upload Optional Image/Video</label>
            <input
              type="file"
              accept="image/*,video/*"
              onChange={(event) => setMediaName(event.target.files?.[0]?.name ?? '')}
              className="block w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm"
            />
            {mediaName ? <p className="mt-1 text-xs text-muted-foreground">Attached: {mediaName}</p> : null}
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Summary">
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span>Base x {quantity}</span>
            <span>Rs. {service.price * quantity}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Add-ons</span>
            <span>Rs. {addOnTotal}</span>
          </div>
          <div className="mt-3 border-t border-border pt-3 text-base font-semibold text-primary">
            Total: Rs. {total}
          </div>
        </div>
        <button
          type="button"
          onClick={handleAddToCart}
          className="mt-5 w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-surface"
        >
          Add To Cart
        </button>
      </SectionCard>
    </div>
  );
};
