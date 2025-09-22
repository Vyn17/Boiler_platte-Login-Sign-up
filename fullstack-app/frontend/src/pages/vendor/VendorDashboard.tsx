import React from 'react';
import Layout from '../../components/layout/Layout';
import StatCard from '../../components/StatCard';
import { MdLocalShipping } from 'react-icons/md';

export default function VendorDashboard() {
  return (
    <Layout role="vendor">
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard title="Orders Today" value="23" icon={MdLocalShipping} subtitle="9 in transit" />
          <StatCard title="On-Time Rate" value="98.4%" />
          <StatCard title="Fleet Utilization" value="76%" />
        </div>
        <div className="rounded-2xl bg-white border p-6">
          <h2 className="font-semibold">Assignments</h2>
          <p className="text-sm text-gray-600">Kelola antrian order dan alokasikan armada otomatis.</p>
        </div>
      </div>
    </Layout>
  );
}
