import React from 'react';
import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-indigo-50">
      <nav className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 text-white grid place-items-center font-bold">B</div>
          <span className="font-semibold">B2B Logistics</span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="px-3 py-2 text-sm rounded-xl hover:bg-gray-100">Login</Link>
          <Link to="/signup" className="px-3 py-2 text-sm rounded-xl bg-gray-900 text-white hover:bg-black">Sign Up</Link>
        </div>
      </nav>

      <header className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Integrator Logistik B2B yang <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">Modern & Real‑time</span>
          </h1>
          <p className="mt-4 text-gray-600">
            Kelola pengiriman dengan multi-vendor, kalkulasi ongkir otomatis, pembayaran digital, dan GPS tracking — semua dalam satu dashboard.
          </p>
          <div className="mt-6 flex gap-3">
            <Link to="/signup" className="px-5 py-3 rounded-xl bg-gray-900 text-white hover:bg-black text-sm">Mulai Gratis</Link>
            <a href="#fitur" className="px-5 py-3 rounded-xl ring-1 ring-gray-300 hover:bg-gray-50 text-sm">Lihat Fitur</a>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-4 text-sm text-gray-500">
            <div>Multi-Role</div><div>Auto-Assign</div><div>Realtime Tracking</div>
          </div>
        </div>
        <div className="rounded-3xl border bg-white shadow-sm p-6">
          <div className="aspect-[16/10] rounded-2xl bg-gradient-to-br from-indigo-100 to-violet-100 grid place-items-center text-indigo-700">
            Demo UI
          </div>
          <p className="text-xs text-gray-500 mt-2">UI Preview — Dashboard interaktif, responsif, dan siap produksi.</p>
        </div>
      </header>

      <section id="fitur" className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-6">
        {[
          { title: 'Registrasi Multi-Role', desc: 'Admin, Vendor, dan Shipper dengan portal masing-masing.' },
          { title: 'Kalkulasi Ongkir Otomatis', desc: 'Estimasi cerdas berdasarkan jarak, berat, dan volume.' },
          { title: 'Auto-Assign Vendor', desc: 'Penentuan vendor berdasarkan biaya & rating.' },
          { title: 'Pembayaran Digital', desc: 'UI untuk e-wallet, VA, kartu, dan QRIS.' },
          { title: 'GPS Tracking', desc: 'Status real-time dan peta perjalanan.' },
          { title: 'Manajemen Portal', desc: 'Set lengkap untuk setiap peran.' },
        ].map((f) => (
          <div key={f.title} className="rounded-2xl bg-white border p-5 hover:shadow-md transition">
            <h3 className="font-semibold">{f.title}</h3>
            <p className="text-sm text-gray-600 mt-1">{f.desc}</p>
          </div>
        ))}
      </section>

      <footer className="py-10 text-center text-sm text-gray-500">© {new Date().getFullYear()} B2B Logistics Integrator</footer>
    </div>
  );
}
