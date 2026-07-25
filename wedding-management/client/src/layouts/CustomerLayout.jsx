import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/navbar/Navbar';
import Sidebar from '../components/sidebar/Sidebar';

const links = [
  { path: '/customer/dashboard', label: 'Dashboard' },
  { path: '/customer/bookings', label: 'Bookings' },
  { path: '/customer/inquiry', label: 'Inquiry' },
  { path: '/customer/messages', label: 'Messages' },
  { path: '/customer/payments', label: 'Payments' },
  { path: '/customer/reviews', label: 'Reviews' },
  { path: '/customer/profile', label: 'Profile' },
  { path: '/customer/settings', label: 'Settings' },
];

const CustomerLayout = () => {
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

export default CustomerLayout;
