import React from 'react';
import { Route } from 'react-router-dom';
import CustomerLayout from '../layouts/CustomerLayout';
import CustomerDashboard from '../pages/customer/Dashboard/Dashboard';
import Bookings from '../pages/customer/Bookings/Bookings';
import Inquiry from '../pages/customer/Inquiry/Inquiry';
import Messages from '../pages/customer/Messages/Messages';
import Payments from '../pages/customer/Payments/Payments';
import Reviews from '../pages/customer/Reviews/Reviews';
import Profile from '../pages/customer/Profile/Profile';
import Settings from '../pages/customer/Settings/Settings';

export const CustomerRoutes = (
  <Route path="/customer" element={<CustomerLayout />}>
    <Route path="dashboard" element={<CustomerDashboard />} />
    <Route path="bookings" element={<Bookings />} />
    <Route path="inquiry" element={<Inquiry />} />
    <Route path="messages" element={<Messages />} />
    <Route path="payments" element={<Payments />} />
    <Route path="reviews" element={<Reviews />} />
    <Route path="profile" element={<Profile />} />
    <Route path="settings" element={<Settings />} />
  </Route>
);
