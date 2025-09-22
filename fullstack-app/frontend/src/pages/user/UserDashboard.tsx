import React from 'react';
import Layout from '../../components/layout/Layout';
import StatCard from '../../components/StatCard';
import { MdLocalShipping, MdMap, MdPayment } from 'react-icons/md';

export default function ShipperDashboard() {
  return (
    <Layout role="user">
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard title="Active Shipments" value="12" icon={MdLocalShipping} />
          <StatCard title="Awaiting Payment" value="3" icon={MdPayment} />
          <StatCard title="Avg Delivery Time" value="1.8d" icon={MdMap} />
        </div>
        <div className="rounded-2xl bg-white border p-6">
          <h2 className="font-semibold">Quick Actions</h2>
          <ul className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
            <li className="rounded-xl ring-1 ring-gray-200 p-4 hover:bg-gray-50">Create Order</li>
            <li className="rounded-xl ring-1 ring-gray-200 p-4 hover:bg-gray-50">Track Shipment</li>
            <li className="rounded-xl ring-1 ring-gray-200 p-4 hover:bg-gray-50">Pay Invoice</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
}
