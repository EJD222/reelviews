import { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/images/logo.png';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/blog', label: 'Blog' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact Us' },
];

export default function NavBar({ username }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark">
      <div className="container-fluid">
        <div className="navbar-logo">
          <img className="logo" src={logo} alt="Logo" />
        </div>
        <p className="website-title h3 text-white">REELVIEWS</p>
        <button
          type="button"
          className="navbar-toggler"
          aria-controls="main-navigation"
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div
          id="main-navigation"
          className={`collapse navbar-collapse justify-content-end${isOpen ? ' show' : ''}`}
        >
          <ul className="navbar-nav">
            {LINKS.map(({ to, label }) => (
              <li key={to} className="nav-item">
                <Link to={to} className="nav-link active" onClick={() => setIsOpen(false)}>
                  {label}
                </Link>
              </li>
            ))}
            <li className="nav-item">
              <h4 className="username-nav">{username}</h4>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
