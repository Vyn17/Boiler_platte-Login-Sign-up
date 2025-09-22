import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RoleGuard({
  allow,
  children,
}: {
  allow: Array<'admin' | 'vendor' | 'shipper' | 'user'>;
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  if (loading) return <div className="p-8 text-center">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (!allow.includes((user as any).role)) return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
}
