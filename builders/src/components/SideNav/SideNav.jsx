import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './SideNav.css';

const SideNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleNav = () => {
    setIsOpen(!isOpen);
  };

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/company', label: 'Company' },
    { path: '/projects', label: 'Projects' },
    { path: '/upcoming-projects', label: 'Upcoming Project' },
    { path: '/contact', label: 'Contact' }
  ];

  return (
    <div className="side-nav-wrapper">
      <button 
        className={`side-nav-btn ${isOpen ? 'active' : ''}`}
        onClick={toggleNav}
        aria-label="Toggle navigation"
      >
        <svg className="btn-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z"
          ></path>
        </svg>
        <div className="txt-wrapper">
          <div className="txt-1">
            {isOpen ? (
              <>
                <span className="btn-letter">C</span>
                <span className="btn-letter">l</span>
                <span className="btn-letter">o</span>
                <span className="btn-letter">s</span>
                <span className="btn-letter">e</span>
              </>
            ) : (
              <>
                <span className="btn-letter">M</span>
                <span className="btn-letter">e</span>
                <span className="btn-letter">n</span>
                <span className="btn-letter">u</span>
              </>
            )}
          </div>
        </div>
      </button>

      <div className={`side-nav-menu ${isOpen ? 'open' : ''}`}>
        <nav className="side-nav-content">
          {navItems.map((item, index) => (
            <Link
              key={item.path}
              to={item.path}
              className={`side-nav-link ${location.pathname === item.path ? 'active' : ''}`}
              onClick={() => setIsOpen(false)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      {isOpen && (
        <div className="side-nav-overlay" onClick={toggleNav}></div>
      )}
    </div>
  );
};

export default SideNav;

