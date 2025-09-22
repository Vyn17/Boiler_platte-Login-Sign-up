import React from 'react';
import Layout from '../../components/layout/Layout';
import StatusBadge, { Status } from '../../components/StatusBadge';

const ORDERS = [
  { id: 'ORD-1001', route: 'JKT → SBY', status: 'assigned' as Status, eta: '1d 6h' },
  { id: 'ORD-1002', route: 'BDG → SLO', status: 'pending' as Status, eta: '-' },
  { id: 'ORD-1003', route: 'JKT → DPS', status: 'in_transit' as Status, eta: '8h' },
];

export default function OrdersQueue() {
  return (
    <Layout role="vendor">
      <div className="rounded-2xl bg-white border p-6">
        <h2 className="font-semibold mb-4">Orders Queue</h2>
        <div className="overflow-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-gray-500">
              <tr><th className="py-2">Order</th><th>Route</th><th>Status</th><th>ETA</th><th></th></tr>
            </thead>
            <tbody>
              {ORDERS.map((o)=> (
                <tr key={o.id} className="border-t">
                  <td className="py-2 font-medium">{o.id}</td>
                  <td>{o.route}</td>
                  <td><StatusBadge status={o.status} /></td>
                  <td>{o.eta}</td>
                  <td className="text-right space-x-2">
                    <button className="px-3 py-1 rounded-lg ring-1 ring-gray-300 hover:bg-gray-50">Accept</button>
                    <button className="px-3 py-1 rounded-lg bg-rose-600 text-white">Reject</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
