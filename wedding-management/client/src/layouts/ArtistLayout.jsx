import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/navbar/Navbar';
import Sidebar from '../components/sidebar/Sidebar';

const links = [
  { path: '/artist/dashboard', label: 'Dashboard' },
  { path: '/artist/assigned-events', label: 'Assigned Events' },
  { path: '/artist/messages', label: 'Messages' },
  { path: '/artist/availability', label: 'Availability' },
  { path: '/artist/calendar', label: 'Calendar' },
  { path: '/artist/portfolio', label: 'Portfolio' },
  { path: '/artist/profile', label: 'Profile' },
];

const ArtistLayout = () => {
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

export default ArtistLayout;
