import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { MdLogout } from 'react-icons/md';
import api from '../../lib/axios';
import { useNavigate } from 'react-router-dom';

export default function Topbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try { await api.post('/logout'); } catch {}
    logout(); navigate('/login');
  };

  return (
    <header className="h-16 border-b bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto h-full px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white grid place-items-center font-bold">B</div>
          <h1 className="text-lg font-semibold">B2B Logistics</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm font-medium">{user?.name}</p>
            <p className="text-xs text-gray-500 capitalize">{(user as any)?.role ?? 'user'}</p>
          </div>
          <button onClick={handleLogout} className="inline-flex items-center gap-2 px-3 py-2 text-sm rounded-xl bg-gray-900 text-white hover:bg-black">
            <MdLogout /> Logout
          </button>
        </div>
      </div>
    </header>
  );
}
