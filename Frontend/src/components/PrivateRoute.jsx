// src/components/PrivateRoute.jsx

import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRoute = ({ allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    // Tampilkan layar loading saat status autentikasi sedang diperiksa
    return <div>Loading...</div>;
  }

  if (!user) {
    // Jika tidak ada user (belum login), arahkan ke halaman login
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Jika role tidak diizinkan, arahkan ke halaman lain (misal, halaman utama atau not found)
    // Untuk saat ini kita arahkan ke halaman utama user
    return <Navigate to="/dashboard" replace />;
  }
  
  // Jika user sudah login dan rolenya diizinkan, tampilkan konten halaman
  return <Outlet />;
};

export default PrivateRoute;