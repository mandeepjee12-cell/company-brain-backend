import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';
import { useApp } from '../lib/AppContext.jsx';

export default function AppLayout() {
  const { user } = useApp();
  if (!user) return <Navigate to="/auth" replace />;

  return (
    <div className="flex min-h-screen bg-ink">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
