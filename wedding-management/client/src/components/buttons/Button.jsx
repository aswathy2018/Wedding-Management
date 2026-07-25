import React from 'react';

const Button = ({ children, onClick, type = 'button', variant = 'primary', disabled = false }) => {
  const bg = variant === 'primary' ? 'var(--primary)' : '#334155';
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        backgroundColor: bg,
        color: '#ffffff',
        padding: '0.75rem 1.5rem',
        borderRadius: '0.375rem',
        fontWeight: '600',
        transition: 'all 0.2s',
        opacity: disabled ? 0.6 : 1,
      }}
    >
      {children}
    </button>
  );
};

export default Button;
