import React from 'react';
import Header from '../../../components/common/Header';
import Card from '../../../components/cards/Card';

const ArtistDashboard = () => {
  return (
    <div>
      <Header title="Artist Dashboard" subtitle="Track your assigned events, availability, and client messages." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        <Card title="Assigned Events">5 Upcoming</Card>
        <Card title="Rating">4.9 / 5.0 ⭐</Card>
        <Card title="Earnings">$3,400</Card>
      </div>
    </div>
  );
};

export default ArtistDashboard;
