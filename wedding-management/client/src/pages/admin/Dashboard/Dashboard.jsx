import React from 'react';
import Header from '../../../components/common/Header';
import Card from '../../../components/cards/Card';

const AdminDashboard = () => {
  return (
    <div>
      <Header title="Admin Dashboard" subtitle="System overview and platform management." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        <Card title="Total Users">1,240</Card>
        <Card title="Total Artists">85</Card>
        <Card title="Total Bookings">340</Card>
        <Card title="Revenue">$128,000</Card>
      </div>
    </div>
  );
};

export default AdminDashboard;
