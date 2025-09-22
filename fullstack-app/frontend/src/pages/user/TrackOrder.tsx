import React from 'react';
import Layout from '../../components/layout/Layout';
import StatusBadge from '../../components/StatusBadge';

const MOCK = [
  { time: '08:10', status: 'Pickup scheduled', detail: 'Driver assigned' },
  { time: '10:25', status: 'Picked up', detail: 'Package collected' },
  { time: '14:05', status: 'In transit', detail: 'On the way to Surabaya' },
  { time: '19:45', status: 'Arrived at hub', detail: 'Sorting in progress' },
];

export default function TrackOrder() {
  return (
    <Layout role="user">
      <div className="max-w-3xl space-y-6">
        <div className="rounded-2xl bg-white border p-6">
          <h2 className="font-semibold mb-4">Pelacakan Real-time</h2>
          <div className="aspect-[16/9] rounded-2xl bg-gradient-to-br from-indigo-100 to-violet-100 grid place-items-center text-indigo-700">
            Map Placeholder (integrate Leaflet/Mapbox here)
          </div>
          <div className="mt-6">
            <h3 className="font-medium">Status Timeline</h3>
            <ol className="mt-3 relative border-s pl-4 space-y-3">
              {MOCK.map((i, idx)=> (
                <li key={idx}>
                  <div className="absolute -left-[9px] h-2 w-2 bg-indigo-600 rounded-full mt-2"></div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">{i.status}</p>
                      <p className="text-xs text-gray-500">{i.detail}</p>
                    </div>
                    <span className="text-xs text-gray-500">{i.time}</span>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-4"><StatusBadge status="in_transit" /></div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
