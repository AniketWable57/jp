import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
    setDropdownOpen(false);
  };

  const getDashboardLink = () => {
    if (user?.role === 'jobseeker') return '/job-seeker-dashboard';
    if (user?.role === 'company') return '/company-dashboard';
    if (user?.role === 'admin') return '/admin-dashboard';
    return '/dashboard';
  };

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/jobs', label: 'Browse Jobs' },
  ];

  if (isAuthenticated) {
    navLinks.push({ path: getDashboardLink(), label: 'Dashboard' });
  }

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-icon">💼</span>
          <span className="logo-text">JobPortal</span>
        </Link>

        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span className="menu-icon">☰</span>
        </button>

        {/* Desktop Navigation */}
        <div className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          <div className="nav-links-main">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="nav-links-auth">
            {isAuthenticated ? (
              <div className="nav-dropdown" ref={dropdownRef}>
                <button 
                  className="nav-dropdown-btn"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  <div className="user-avatar">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="user-name">{user?.name?.split(' ')[0]}</span>
                  <span className="dropdown-arrow">▼</span>
                </button>
                
                {dropdownOpen && (
                  <div className="nav-dropdown-content show">
                    <div className="dropdown-header">
                      <div className="dropdown-avatar">
                        {user?.name?.charAt(0).toUpperCase()}
                      </div>
                      <div className="dropdown-user-info">
                        <div className="dropdown-name">{user?.name}</div>
                        <div className="dropdown-email">{user?.email}</div>
                        <div className="dropdown-role">{user?.role === 'jobseeker' ? 'Job Seeker' : user?.role === 'company' ? 'Company' : 'Admin'}</div>
                      </div>
                    </div>
                    <div className="dropdown-divider"></div>
                    <Link to="/profile" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                      <span className="dropdown-icon">👤</span>
                      My Profile
                    </Link>
                    <Link to="/settings" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                      <span className="dropdown-icon">⚙️</span>
                      Settings
                    </Link>
                    {user?.role === 'jobseeker' && (
                      <>
                        <Link to="/my-applications" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                          <span className="dropdown-icon">📝</span>
                          My Applications
                        </Link>
                        <Link to="/saved-jobs" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                          <span className="dropdown-icon">⭐</span>
                          Saved Jobs
                        </Link>
                      </>
                    )}
                    {user?.role === 'company' && (
                      <Link to="/company-profile" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                        <span className="dropdown-icon">🏢</span>
                        Company Profile
                      </Link>
                    )}
                    <div className="dropdown-divider"></div>
                    <button onClick={handleLogout} className="dropdown-item logout-item">
                      <span className="dropdown-icon">🚪</span>
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="auth-buttons">
                <Link to="/login" className="nav-link login-btn">Login</Link>
                <Link to="/register" className="nav-link register-btn">Register</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;