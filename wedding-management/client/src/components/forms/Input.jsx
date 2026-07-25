import React from 'react';

const Input = ({ label, type = 'text', value, onChange, placeholder, name, error }) => {
  return (
    <div style={{ marginBottom: '1rem' }}>
      {label && <label style={{ display: 'block', marginBottom: '0.5rem', color: '#cbd5e1' }}>{label}</label>}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{
          width: '100%',
          padding: '0.75rem',
          borderRadius: '0.375rem',
          backgroundColor: '#1e293b',
          border: error ? '1px solid #ef4444' : '1px solid #334155',
          color: '#ffffff',
        }}
      />
      {error && <span style={{ color: '#ef4444', fontSize: '0.875rem' }}>{error}</span>}
    </div>
  );
};

export default Input;
