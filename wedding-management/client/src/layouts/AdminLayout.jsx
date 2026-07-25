import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/navbar/Navbar';
import Sidebar from '../components/sidebar/Sidebar';

const links = [
  { path: '/admin/dashboard', label: 'Dashboard' },
  { path: '/admin/users', label: 'Users' },
  { path: '/admin/artists', label: 'Artists' },
  { path: '/admin/bookings', label: 'Bookings' },
  { path: '/admin/packages', label: 'Packages' },
  { path: '/admin/services', label: 'Services' },
  { path: '/admin/payments', label: 'Payments' },
  { path: '/admin/reviews', label: 'Reviews' },
  { path: '/admin/gallery', label: 'Gallery' },
  { path: '/admin/reports', label: 'Reports' },
  { path: '/admin/notifications', label: 'Notifications' },
  { path: '/admin/settings', label: 'Settings' },
];

const AdminLayout = () => {
  return (
    <div>
      <Navbar />
      <div style={{ display: 'flex' }}>
        <Sidebar links={links} />
        <main style={{ flex: 1, padding: '2rem' }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
