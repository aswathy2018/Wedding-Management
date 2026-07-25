import React from 'react';

const Card = ({ children, title }) => {
  return (
    <div
      style={{
        backgroundColor: 'var(--bg-card)',
        padding: '1.5rem',
        borderRadius: '0.5rem',
        border: '1px solid var(--border)',
        marginBottom: '1rem',
      }}
    >
      {title && <h3 style={{ marginBottom: '1rem', color: '#f43f5e' }}>{title}</h3>}
      {children}
    </div>
  );
};

export default Card;
