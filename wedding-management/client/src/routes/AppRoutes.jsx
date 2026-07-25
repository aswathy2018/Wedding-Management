import React from 'react';
import { Routes, Route } from 'react-router-dom';
import PublicLayout from '../layouts/PublicLayout';

import Home from '../pages/public/Home/Home';
import About from '../pages/public/About/About';
import Services from '../pages/public/Services/Services';
import Packages from '../pages/public/Packages/Packages';
import Gallery from '../pages/public/Gallery/Gallery';
import Artists from '../pages/public/Artists/Artists';
import Contact from '../pages/public/Contact/Contact';
import FAQ from '../pages/public/FAQ/FAQ';
import Blogs from '../pages/public/Blogs/Blogs';
import Login from '../pages/public/Login/Login';
import Register from '../pages/public/Register/Register';
import ForgotPassword from '../pages/public/ForgotPassword/ForgotPassword';

import CustomerLayout from '../layouts/CustomerLayout';
import CustomerDashboard from '../pages/customer/Dashboard/Dashboard';
import CustomerBookings from '../pages/customer/Bookings/Bookings';
import CustomerInquiry from '../pages/customer/Inquiry/Inquiry';
import CustomerMessages from '../pages/customer/Messages/Messages';
import CustomerPayments from '../pages/customer/Payments/Payments';
import CustomerReviews from '../pages/customer/Reviews/Reviews';
import CustomerProfile from '../pages/customer/Profile/Profile';
import CustomerSettings from '../pages/customer/Settings/Settings';

import ArtistLayout from '../layouts/ArtistLayout';
import ArtistDashboard from '../pages/artist/Dashboard/Dashboard';
import AssignedEvents from '../pages/artist/AssignedEvents/AssignedEvents';
import ArtistMessages from '../pages/artist/Messages/Messages';
import Availability from '../pages/artist/Availability/Availability';
import Calendar from '../pages/artist/Calendar/Calendar';
import Portfolio from '../pages/artist/Portfolio/Portfolio';
import ArtistProfile from '../pages/artist/Profile/Profile';

import AdminLayout from '../layouts/AdminLayout';
import AdminDashboard from '../pages/admin/Dashboard/Dashboard';
import AdminUsers from '../pages/admin/Users/Users';
import AdminArtists from '../pages/admin/Artists/Artists';
import AdminBookings from '../pages/admin/Bookings/Bookings';
import AdminPackages from '../pages/admin/Packages/Packages';
import AdminServices from '../pages/admin/Services/Services';
import AdminPayments from '../pages/admin/Payments/Payments';
import AdminReviews from '../pages/admin/Reviews/Reviews';
import AdminGallery from '../pages/admin/Gallery/Gallery';
import AdminReports from '../pages/admin/Reports/Reports';
import AdminNotifications from '../pages/admin/Notifications/Notifications';
import AdminSettings from '../pages/admin/Settings/Settings';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Pages with Header/Footer */}
      <Route path="/" element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="packages" element={<Packages />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="artists" element={<Artists />} />
        <Route path="contact" element={<Contact />} />
        <Route path="faq" element={<FAQ />} />
        <Route path="blogs" element={<Blogs />} />
      </Route>

      {/* Auth Pages (Standalone - No Navbar or Footer) */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* Customer Routes */}
      <Route path="/customer" element={<CustomerLayout />}>
        <Route path="dashboard" element={<CustomerDashboard />} />
        <Route path="bookings" element={<CustomerBookings />} />
        <Route path="inquiry" element={<CustomerInquiry />} />
        <Route path="messages" element={<CustomerMessages />} />
        <Route path="payments" element={<CustomerPayments />} />
        <Route path="reviews" element={<CustomerReviews />} />
        <Route path="profile" element={<CustomerProfile />} />
        <Route path="settings" element={<CustomerSettings />} />
      </Route>

      {/* Artist Routes */}
      <Route path="/artist" element={<ArtistLayout />}>
        <Route path="dashboard" element={<ArtistDashboard />} />
        <Route path="assigned-events" element={<AssignedEvents />} />
        <Route path="messages" element={<ArtistMessages />} />
        <Route path="availability" element={<Availability />} />
        <Route path="calendar" element={<Calendar />} />
        <Route path="portfolio" element={<Portfolio />} />
        <Route path="profile" element={<ArtistProfile />} />
      </Route>

      {/* Admin Routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="artists" element={<AdminArtists />} />
        <Route path="bookings" element={<AdminBookings />} />
        <Route path="packages" element={<AdminPackages />} />
        <Route path="services" element={<AdminServices />} />
        <Route path="payments" element={<AdminPayments />} />
        <Route path="reviews" element={<AdminReviews />} />
        <Route path="gallery" element={<AdminGallery />} />
        <Route path="reports" element={<AdminReports />} />
        <Route path="notifications" element={<AdminNotifications />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
