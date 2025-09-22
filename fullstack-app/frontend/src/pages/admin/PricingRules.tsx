import React from 'react';
import Layout from '../../components/layout/Layout';

export default function PricingRules() {
  return (
    <Layout role="admin">
      <div className="rounded-2xl bg-white border p-6">
        <h2 className="font-semibold mb-4">Pricing Rules</h2>
        <div className="overflow-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-gray-500">
              <tr><th className="py-2">Service</th><th>Base</th><th>per Km</th><th>per Kg</th><th>per m³</th><th></th></tr>
            </thead>
            <tbody>
              {['REG','EXP','ONS'].map((s)=> (
                <tr key={s} className="border-t">
                  <td className="py-2">{s}</td>
                  <td><input className="w-24 rounded-md border px-2 py-1" defaultValue={15000} /></td>
                  <td><input className="w-24 rounded-md border px-2 py-1" defaultValue={s==='REG'?2000:s==='EXP'?3000:4500} /></td>
                  <td><input className="w-24 rounded-md border px-2 py-1" defaultValue={3500} /></td>
                  <td><input className="w-24 rounded-md border px-2 py-1" defaultValue={50000} /></td>
                  <td><button className="px-3 py-1 rounded-lg bg-gray-900 text-white">Save</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
