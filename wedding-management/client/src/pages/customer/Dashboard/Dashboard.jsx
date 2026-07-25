import React from 'react';
import Header from '../../../components/common/Header';
import Card from '../../../components/cards/Card';

const CustomerDashboard = () => {
  return (
    <div>
      <Header title="Customer Dashboard" subtitle="Overview of your wedding plans and bookings." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        <Card title="Active Bookings">2 Upcoming</Card>
        <Card title="Inquiries Sent">4 Pending Response</Card>
        <Card title="Payments Made">$1,200 Total</Card>
      </div>
    </div>
  );
};

export default CustomerDashboard;
