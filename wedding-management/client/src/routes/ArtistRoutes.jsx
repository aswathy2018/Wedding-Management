import React from 'react';
import { Route } from 'react-router-dom';
import ArtistLayout from '../layouts/ArtistLayout';
import ArtistDashboard from '../pages/artist/Dashboard/Dashboard';
import AssignedEvents from '../pages/artist/AssignedEvents/AssignedEvents';
import ArtistMessages from '../pages/artist/Messages/Messages';
import Availability from '../pages/artist/Availability/Availability';
import Calendar from '../pages/artist/Calendar/Calendar';
import Portfolio from '../pages/artist/Portfolio/Portfolio';
import ArtistProfile from '../pages/artist/Profile/Profile';

export const ArtistRoutes = (
  <Route path="/artist" element={<ArtistLayout />}>
    <Route path="dashboard" element={<ArtistDashboard />} />
    <Route path="assigned-events" element={<AssignedEvents />} />
    <Route path="messages" element={<ArtistMessages />} />
    <Route path="availability" element={<Availability />} />
    <Route path="calendar" element={<Calendar />} />
    <Route path="portfolio" element={<Portfolio />} />
    <Route path="profile" element={<ArtistProfile />} />
  </Route>
);
