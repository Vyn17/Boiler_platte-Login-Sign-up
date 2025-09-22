import React from 'react';
import { NavLink } from 'react-router-dom';
import { MdDashboard, MdLocalShipping, MdPayment, MdPeople, MdMap } from 'react-icons/md';

type Item = { to: string; label: string; icon: React.ComponentType<any> };

export default function Sidebar({ items }: { items: Item[] }) {
  return (
    <aside className="w-64 shrink-0 border-r bg-white/60 backdrop-blur supports-[backdrop-filter]:bg-white/50 h-[calc(100vh-4rem)] sticky top-16">
      <nav className="p-4 space-y-1">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-xl transition ${
                isActive ? 'bg-gray-900 text-white' : 'hover:bg-gray-100'
              }`
            }
          >
            <Icon size={18} />
            <span className="text-sm">{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="px-4 pt-2 text-xs text-gray-400">
        <p>Quick Links</p>
        <ul className="mt-2 space-y-1">
          <li className="flex items-center gap-2 text-gray-600"><MdMap /> Live Tracking</li>
          <li className="flex items-center gap-2 text-gray-600"><MdLocalShipping /> New Order</li>
          <li className="flex items-center gap-2 text-gray-600"><MdPayment /> Payments</li>
          <li className="flex items-center gap-2 text-gray-600"><MdPeople /> Users</li>
        </ul>
      </div>
    </aside>
  );
}
