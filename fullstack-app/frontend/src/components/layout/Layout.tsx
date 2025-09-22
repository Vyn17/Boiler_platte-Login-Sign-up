import React from 'react';
import Topbar from './Topbar';
import Sidebar from './Sidebar';
import { MdDashboard, MdLocalShipping, MdPayment, MdPeople, MdMap } from 'react-icons/md';

type Props = {
  role: 'admin' | 'vendor' | 'shipper' | 'user';
  children: React.ReactNode;
};

const itemsByRole: Record<Props['role'], Array<{to:string,label:string,icon:any}>> = {
  admin: [
    { to: '/admin', label: 'Overview', icon: MdDashboard },
    { to: '/admin/users', label: 'Users', icon: MdPeople },
    { to: '/admin/vendors', label: 'Vendors', icon: MdLocalShipping },
    { to: '/admin/pricing', label: 'Pricing Rules', icon: MdPayment },
  ],
  vendor: [
    { to: '/vendor', label: 'Overview', icon: MdDashboard },
    { to: '/vendor/orders', label: 'Orders Queue', icon: MdLocalShipping },
    { to: '/vendor/fleet', label: 'Fleet', icon: MdLocalShipping },
    { to: '/vendor/payments', label: 'Payments', icon: MdPayment },
  ],
  shipper: [
    { to: '/shipper', label: 'Overview', icon: MdDashboard },
    { to: '/shipper/create-order', label: 'Create Order', icon: MdLocalShipping },
    { to: '/shipper/track', label: 'Track Shipment', icon: MdMap },
    { to: '/shipper/payments', label: 'Payments', icon: MdPayment },
  ],
  user: [
    { to: '/dashboard', label: 'Overview', icon: MdDashboard },
  ]
};

export default function Layout({ role, children }: Props) {
  const items = itemsByRole[role] ?? itemsByRole.user;
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50">
      <Topbar />
      <div className="max-w-7xl mx-auto px-4 flex gap-6 py-6">
        <Sidebar items={items} />
        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}
