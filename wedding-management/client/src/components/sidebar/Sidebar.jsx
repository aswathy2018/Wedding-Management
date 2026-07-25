import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = ({ links = [] }) => {
  return (
    <aside style={{ width: '240px', backgroundColor: '#1e293b', padding: '1.5rem', minHeight: 'calc(100vh - 64px)', borderRight: '1px solid #334155' }}>
      <ul style={{ listStyle: 'none' }}>
        {links.map((link, idx) => (
          <li key={idx} style={{ marginBottom: '1rem' }}>
            <Link to={link.path} style={{ color: '#cbd5e1', fontWeight: '500' }}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
