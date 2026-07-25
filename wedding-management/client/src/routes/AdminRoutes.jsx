import React from 'react';
import { Route } from 'react-router-dom';
import AdminLayout from '../layouts/AdminLayout';
import AdminDashboard from '../pages/admin/Dashboard/Dashboard';
import Users from '../pages/admin/Users/Users';
import Artists from '../pages/admin/Artists/Artists';
import Bookings from '../pages/admin/Bookings/Bookings';
import Packages from '../pages/admin/Packages/Packages';
import Services from '../pages/admin/Services/Services';
import Payments from '../pages/admin/Payments/Payments';
import Reviews from '../pages/admin/Reviews/Reviews';
import Gallery from '../pages/admin/Gallery/Gallery';
import Reports from '../pages/admin/Reports/Reports';
import Notifications from '../pages/admin/Notifications/Notifications';
import Settings from '../pages/admin/Settings/Settings';

export const AdminRoutes = (
  <Route path="/admin" element={<AdminLayout />}>
    <Route path="dashboard" element={<AdminDashboard />} />
    <Route path="users" element={<Users />} />
    <Route path="artists" element={<Artists />} />
    <Route path="bookings" element={<Bookings />} />
    <Route path="packages" element={<Packages />} />
    <Route path="services" element={<Services />} />
    <Route path="payments" element={<Payments />} />
    <Route path="reviews" element={<Reviews />} />
    <Route path="gallery" element={<Gallery />} />
    <Route path="reports" element={<Reports />} />
    <Route path="notifications" element={<Notifications />} />
    <Route path="settings" element={<Settings />} />
  </Route>
);
