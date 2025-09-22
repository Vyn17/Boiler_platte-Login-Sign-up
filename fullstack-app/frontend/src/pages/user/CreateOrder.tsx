import React, { useMemo, useState } from 'react';
import Layout from '../../components/layout/Layout';
import { estimateOngkir, autoAssignVendor, ServiceLevel } from '../../lib/ongkir';
import StatusBadge from '../../components/StatusBadge';

export default function CreateOrder() {
  const [form, setForm] = useState({
    origin: '',
    destination: '',
    distanceKm: 10,
    weightKg: 1,
    lengthCm: 20,
    widthCm: 20,
    heightCm: 20,
    service: 'REG' as ServiceLevel,
  });

  const volumeM3 = useMemo(() => (form.lengthCm * form.widthCm * form.heightCm) / 1_000_000, [form]);
  const baseCost = useMemo(() => estimateOngkir({ distanceKm: form.distanceKm, weightKg: form.weightKg, volumeM3, service: form.service }), [form, volumeM3]);
  const assigned = autoAssignVendor(baseCost);

  return (
    <Layout role="user">
      <div className="max-w-3xl space-y-6">
        <div className="rounded-2xl bg-white border p-6">
          <h2 className="font-semibold mb-4">Buat Order</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-600">Origin</label>
              <input className="mt-1 w-full rounded-xl border px-3 py-2" placeholder="Jakarta" value={form.origin} onChange={(e)=>setForm({...form, origin: e.target.value})} />
            </div>
            <div>
              <label className="text-sm text-gray-600">Destination</label>
              <input className="mt-1 w-full rounded-xl border px-3 py-2" placeholder="Surabaya" value={form.destination} onChange={(e)=>setForm({...form, destination: e.target.value})} />
            </div>
            <div>
              <label className="text-sm text-gray-600">Distance (km)</label>
              <input type="number" className="mt-1 w-full rounded-xl border px-3 py-2" value={form.distanceKm} onChange={(e)=>setForm({...form, distanceKm: Number(e.target.value)})} />
            </div>
            <div>
              <label className="text-sm text-gray-600">Weight (kg)</label>
              <input type="number" className="mt-1 w-full rounded-xl border px-3 py-2" value={form.weightKg} onChange={(e)=>setForm({...form, weightKg: Number(e.target.value)})} />
            </div>
            <div className="md:col-span-2 grid grid-cols-3 gap-4">
              {(['lengthCm','widthCm','heightCm'] as const).map((k, i)=> (
                <div key={k}>
                  <label className="text-sm text-gray-600">{k.replace('Cm',' (cm)').replace('length','Length').replace('width','Width').replace('height','Height')}</label>
                  <input type="number" className="mt-1 w-full rounded-xl border px-3 py-2" value={form[k]} onChange={(e)=>setForm({...form, [k]: Number(e.target.value)})} />
                </div>
              ))}
            </div>
            <div className="md:col-span-2">
              <label className="text-sm text-gray-600">Service</label>
              <select className="mt-1 w-full rounded-xl border px-3 py-2" value={form.service} onChange={(e)=>setForm({...form, service: e.target.value as ServiceLevel})}>
                <option value="REG">REG (Regular)</option>
                <option value="EXP">EXP (Express)</option>
                <option value="ONS">ONS (One Night Service)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white border p-6">
          <h3 className="font-semibold mb-2">Estimasi Ongkir</h3>
          <div className="flex items-center gap-6">
            <div className="text-3xl font-semibold">Rp {baseCost.toLocaleString('id-ID')}</div>
            <StatusBadge status="pending" />
          </div>
          <p className="text-sm text-gray-600 mt-2">Volume: {volumeM3.toFixed(3)} m³</p>

          <div className="mt-6 rounded-xl border p-4">
            <p className="text-sm text-gray-500 mb-2">Auto-Assign Vendor</p>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">{assigned.vendor.name}</p>
                <p className="text-xs text-gray-500">Rating {assigned.vendor.rating} • {assigned.vendor.capacity}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Perkiraan total</p>
                <p className="text-lg font-semibold">Rp {assigned.total.toLocaleString('id-ID')}</p>
              </div>
            </div>

            <div className="mt-4 flex gap-3">
              <button className="px-4 py-2 rounded-xl bg-gray-900 text-white hover:bg-black">Buat Order</button>
              <button className="px-4 py-2 rounded-xl ring-1 ring-gray-300 hover:bg-gray-50">Pilih Vendor Lain</button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
