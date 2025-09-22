import React from 'react';

export type Status = 'pending' | 'assigned' | 'in_transit' | 'delivered' | 'cancelled';

const style: Record<Status, string> = {
  pending: 'bg-yellow-50 text-yellow-700 ring-yellow-200',
  assigned: 'bg-blue-50 text-blue-700 ring-blue-200',
  in_transit: 'bg-indigo-50 text-indigo-700 ring-indigo-200',
  delivered: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  cancelled: 'bg-rose-50 text-rose-700 ring-rose-200',
};

const label: Record<Status, string> = {
  pending: 'Pending',
  assigned: 'Assigned',
  in_transit: 'In Transit',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

export default function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ring-1 ${style[status]}`}>
      {label[status]}
    </span>
  );
}
