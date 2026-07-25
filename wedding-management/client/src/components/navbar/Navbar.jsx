import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = location.pathname === '/';

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${!isHome ? 'solid' : ''}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">Ethereal</Link>
        <div className="navbar-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/packages">Packages</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/artists">Artists</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/login" className="btn-outline" style={{ padding: '0.5rem 1rem', marginLeft: '1rem' }}>Login</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
