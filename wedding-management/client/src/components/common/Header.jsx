import React from 'react';

const Header = ({ title, subtitle }) => {
  return (
    <header className="py-6 mb-4">
      <h1 className="text-3xl font-bold text-rose-500">{title}</h1>
      {subtitle && <p className="text-gray-400 mt-1">{subtitle}</p>}
    </header>
  );
};

export default Header;
