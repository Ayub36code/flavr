// src/utils/index.ts

export const formatPrice = (amount: number): string => {
  return `UGX ${amount.toLocaleString('en-UG')}`;
};

export const formatDate = (iso: string): string => {
  const d = new Date(iso);
  return d.toLocaleDateString('en-UG', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

export const formatTime = (iso: string): string => {
  const d = new Date(iso);
  return d.toLocaleTimeString('en-UG', { hour: '2-digit', minute: '2-digit' });
};

export const getStatusLabel = (status: string): string => {
  const map: Record<string, string> = {
    pending: 'Order Placed',
    confirmed: 'Order Confirmed',
    preparing: 'Preparing Your Food',
    out_for_delivery: 'Out for Delivery',
    delivered: 'Delivered',
    cancelled: 'Cancelled',
  };
  return map[status] ?? status;
};

export const getStatusStep = (status: string): number => {
  const steps = ['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered'];
  return steps.indexOf(status);
};

export const truncate = (text: string, max = 80): string => {
  return text.length > max ? text.slice(0, max) + '…' : text;
};
