import React from 'react';
import Layout from '../../components/layout/Layout';
import StatCard from '../../components/StatCard';
import { MdPeople, MdLocalShipping, MdPayment } from 'react-icons/md';

export default function AdminDashboard() {
  return (
    <Layout role="admin">
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard title="Users" value="1,284" icon={MdPeople} subtitle="+42 this week" />
          <StatCard title="Active Vendors" value="18" icon={MdLocalShipping} subtitle="3 pending review" />
          <StatCard title="Payments Today" value="Rp 84,2jt" icon={MdPayment} subtitle="12% vs yesterday" />
        </div>
        <div className="rounded-2xl bg-white border p-6">
          <h2 className="font-semibold mb-3">Recent Activity</h2>
          <ul className="text-sm text-gray-600 space-y-2 list-disc pl-5">
            <li>Vendor <b>Garuda Cargo</b> updated pricing rules.</li>
            <li>New shipper registered: <b>PT Sentosa</b>.</li>
            <li>Dispute <b>#INV-2031</b> resolved and refunded.</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
}
